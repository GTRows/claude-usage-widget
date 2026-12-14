const fs = require('fs');
const path = require('path');
const { randomUUID } = require('crypto');

function parseConfig(raw) {
  const data = JSON.parse(raw);
  const record = value => value !== null && typeof value === 'object' && !Array.isArray(value);
  if (!record(data) || ['usageHistory', 'accounts'].some(key => key in data && !Array.isArray(data[key]))
    || ['accountSecrets', 'settings'].some(key => key in data && !record(data[key]))) {
    throw new SyntaxError('Invalid widget configuration');
  }
  return data;
}

function readBytes(file) {
  try {
    return fs.readFileSync(file);
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
  }
}

function writeVerified(file, bytes) {
  const fd = fs.openSync(file, 'wx', 0o600);
  try {
    fs.writeFileSync(fd, bytes);
    fs.fsyncSync(fd);
  } finally {
    fs.closeSync(fd);
  }
  if (!fs.readFileSync(file).equals(bytes)) throw new Error('Configuration write verification failed');
}

function replaceFile(file, bytes) {
  const pending = file + '.pending';
  try {
    writeVerified(pending, bytes);
    fs.renameSync(pending, file);
  } finally {
    fs.rmSync(pending, { force: true });
  }
  if (process.platform !== 'win32') {
    const fd = fs.openSync(path.dirname(file), 'r');
    try {
      fs.fsyncSync(fd);
    } finally {
      fs.closeSync(fd);
    }
  }
}

function commitConfig(file, raw) {
  parseConfig(raw);
  const bytes = Buffer.from(raw);
  // The primary rename is the commit point. A valid primary always wins on restart.
  replaceFile(file + '.recovery', bytes);
  replaceFile(file, bytes);
}

function repairHistory(raw, parseError) {
  const match = /"(session|weekly|sonnet|opus|extraUsage)"\s*:\s*(\d+(?:\.\d+)?)([^\s\w.,}\]"+-]+)(?=\s*[,}])/.exec(raw);
  if (!match || !/[^\x00-\x7f]/.test(match[3])) throw parseError;

  // Verify the damaged field belongs to a history sample, even if other keys share its name.
  const [, key, number, suffix] = match;
  const end = match.index + match[0].length;
  const before = raw.slice(0, end - suffix.length - number.length);
  const after = raw.slice(end);
  const marker = randomUUID();
  const tagged = JSON.parse(before + JSON.stringify(marker) + after);
  if (!Array.isArray(tagged.usageHistory) || !tagged.usageHistory.some(row => row?.[key] === marker)) {
    throw parseError;
  }

  const repaired = before + number + after;
  parseConfig(repaired);
  return repaired;
}

function prepareConfig(file) {
  const recovery = file + '.recovery';
  // Only the single-instance lock owner can prepare the store.
  for (const target of [file, recovery]) fs.rmSync(target + '.pending', { force: true });
  const bytes = readBytes(file);
  const saved = readBytes(recovery);
  if (!bytes && !saved) return;
  const raw = bytes?.toString('utf8');
  const validUtf8 = bytes && bytes.equals(Buffer.from(raw));
  try {
    if (!validUtf8) throw new SyntaxError('Missing or invalid UTF-8 configuration');
    parseConfig(raw);
  } catch (error) {
    if (!(error instanceof SyntaxError)) throw error;
    const backup = file + '.corrupt-' + randomUUID() + '.bak';
    if (saved) {
      const fallback = saved.toString('utf8');
      if (!saved.equals(Buffer.from(fallback))) throw error;
      parseConfig(fallback);
      if (bytes) writeVerified(backup, bytes);
      replaceFile(file, saved);
      return bytes ? backup : undefined;
    }
    // Pre-1.8 encrypted configs cannot be read by the current store.
    if (!raw.trimStart().startsWith('{') && (!validUtf8 || raw.includes('\0') || !raw.trim())) {
      fs.renameSync(file, backup);
      return backup;
    }
    if (!validUtf8) throw error;
    const repaired = repairHistory(raw, error);
    writeVerified(backup, bytes);
    commitConfig(file, repaired);
    return backup;
  }
  if (!saved?.equals(bytes)) replaceFile(recovery, bytes);
}

module.exports = { prepareConfig, commitConfig, parseConfig };
