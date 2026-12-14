import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { createRequire } from 'node:module';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const require = createRequire(import.meta.url);
const { prepareConfig, commitConfig } = require('../src/main/config-recovery');
let dir;
let file;
const original = '{"accounts":[{"id":"a"}],"accountSecrets":{"a":{"encrypted":"fixture"}}}';
const next = '{"accounts":[],"accountSecrets":{}}';

beforeEach(() => {
  dir = fs.mkdtempSync(path.join(os.tmpdir(), 'widget-write-'));
  file = path.join(dir, 'config.json');
  fs.writeFileSync(file, original);
  prepareConfig(file);
});

afterEach(() => {
  vi.restoreAllMocks();
  fs.rmSync(dir, { recursive: true, force: true });
});

describe('durable config writes', () => {
  it('updates both copies on logout so recovery cannot restore a removed account', () => {
    commitConfig(file, next);
    expect(fs.readFileSync(file, 'utf8')).toBe(next);
    fs.writeFileSync(file, '{');
    prepareConfig(file);
    expect(fs.readFileSync(file, 'utf8')).toBe(next);
  });

  it('rejects malformed serialized output before replacing either copy', () => {
    expect(() => commitConfig(file, '{"usageHistory":[{"weekly":4/\u0085\u00a1}]}')).toThrow(SyntaxError);
    expect(fs.readFileSync(file, 'utf8')).toBe(original);
    expect(fs.readFileSync(file + '.recovery', 'utf8')).toBe(original);
  });

  it('keeps the previous file when flushing fails', () => {
    vi.spyOn(fs, 'fsyncSync').mockImplementationOnce(() => { throw new Error('Flush failed'); });
    expect(() => commitConfig(file, next)).toThrow('Flush failed');
    expect(fs.readFileSync(file, 'utf8')).toBe(original);
    expect(fs.readFileSync(file + '.recovery', 'utf8')).toBe(original);
  });

  it.each([1, 2])('survives a process exit before rename %i', (step) => {
    const result = spawnSync(process.execPath, ['-e', [
      "const fs = require('fs');",
      'const rename = fs.renameSync;',
      'let count = 0;',
      'fs.renameSync = (...args) => { if (++count === ' + step + ') process.exit(72); rename(...args); };',
      "require('./src/main/config-recovery').commitConfig(process.argv[1], process.argv[2]);",
    ].join('\n'), file, next]);
    expect(result.status, result.stderr.toString()).toBe(72);
    prepareConfig(file);
    expect(fs.readFileSync(file, 'utf8')).toBe(original);
    expect(fs.readFileSync(file + '.recovery', 'utf8')).toBe(original);
  });
});
