import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { createRequire } from 'node:module';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const require = createRequire(import.meta.url);
const { prepareConfig } = require('../src/main/config-recovery');

let dir;
let file;

beforeEach(() => {
  dir = fs.mkdtempSync(path.join(os.tmpdir(), 'widget-config-'));
  file = path.join(dir, 'config.json');
});

afterEach(() => fs.rmSync(dir, { recursive: true, force: true }));

describe('desktop config recovery', () => {
  it('leaves missing and valid files alone', () => {
    prepareConfig(file);
    expect(fs.readdirSync(dir)).toEqual([]);
    const valid = '{"settings":{"label":"0\u00e1\u00d8#"}}\n';
    fs.writeFileSync(file, valid);
    prepareConfig(file);
    expect(fs.readFileSync(file, 'utf8')).toBe(valid);
    expect(fs.readFileSync(file + '.recovery', 'utf8')).toBe(valid);
  });

  it.each([
    ['sonnet', 0, '\u00e1\u00d8#'],
    ['weekly', 4, '/\u0085\u00a1'],
  ])('backs up and repairs a damaged %s value without losing other data', (key, value, suffix) => {
    const valid = JSON.stringify({
      accounts: [{ id: 'one' }, { id: 'two' }],
      usageHistory: [{ timestamp: 1, [key]: value, opus: 0 }, { timestamp: 2, weekly: 35 }],
      settings: { activeProfile: 'two' },
      accountSecrets: { one: { encrypted: 'fixture' } },
    }, null, '\t');
    const token = '"' + key + '": ' + value;
    const damaged = valid.replace(token, token + suffix);
    fs.writeFileSync(file, damaged);
    const backup = prepareConfig(file);
    expect(fs.readFileSync(backup, 'utf8')).toBe(damaged);
    expect(fs.readFileSync(file, 'utf8')).toBe(valid);
    prepareConfig(file);
    expect(fs.readdirSync(dir)).toHaveLength(3);
  });

  it.each([
    '{"usageHistory":[{"weekly":4',
    '{"settings":{"weekly":4/\u0085\u00a1},"usageHistory":[{"weekly":4}]}',
    '{"usageHistory":[{"sonnet":0\u00e1\u00d8#}],"settings":}',
  ])('keeps the original file if the damage cannot be isolated (%#)', (raw) => {
    fs.writeFileSync(file, raw);
    expect(() => prepareConfig(file)).toThrow(SyntaxError);
    expect(fs.readFileSync(file, 'utf8')).toBe(raw);
  });

  it('does not overwrite the original when the backup fails', () => {
    const raw = '{"usageHistory":[{"sonnet":0\u00e1\u00d8#}]}';
    fs.writeFileSync(file, raw);
    const write = vi.spyOn(fs, 'writeFileSync').mockImplementationOnce(() => {
      throw new Error('Disk full');
    });
    try {
      expect(() => prepareConfig(file)).toThrow('Disk full');
      expect(fs.readFileSync(file, 'utf8')).toBe(raw);
    } finally {
      write.mockRestore();
    }
  });

  it.each(['', '{"accounts":[', 'null', '[]', '{"usageHistory":{}}', '{"x":"\0"}'])(
    'restores an interrupted or malformed config and archives the original (%#)', (damaged) => {
      const valid = '{"accounts":[{"id":"first"}],"usageHistory":[{"weekly":4}]}';
      fs.writeFileSync(file, valid);
      prepareConfig(file);
      fs.writeFileSync(file, damaged);
      const archive = prepareConfig(file);
      expect(fs.readFileSync(file, 'utf8')).toBe(valid);
      expect(fs.readFileSync(archive, 'utf8')).toBe(damaged);
    });

  it('restores a missing primary from its recovery file', () => {
    fs.writeFileSync(file + '.recovery', '{"accounts":[]}');
    prepareConfig(file);
    expect(fs.readFileSync(file, 'utf8')).toBe('{"accounts":[]}');
  });

  it('leaves both copies intact when neither is recoverable', () => {
    fs.writeFileSync(file, '{"accounts":');
    fs.writeFileSync(file + '.recovery', '{"accounts":false}');
    expect(() => prepareConfig(file)).toThrow(SyntaxError);
    expect(fs.readFileSync(file, 'utf8')).toBe('{"accounts":');
    expect(fs.readFileSync(file + '.recovery', 'utf8')).toBe('{"accounts":false}');
  });

  it.each([Buffer.from([0, 1]), Buffer.from([255, 10, 1]), Buffer.alloc(0)])('archives binary or empty configs (%#)', (bytes) => {
    fs.writeFileSync(file, bytes);
    const backup = prepareConfig(file);
    expect(fs.readFileSync(backup)).toEqual(bytes);
    expect(fs.existsSync(file)).toBe(false);
  });
});
