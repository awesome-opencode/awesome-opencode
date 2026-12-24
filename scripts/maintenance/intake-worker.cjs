'use strict';

// Child process with bounded input, timeout and JS heap configured by parent.
// Required modules are the reviewed base tree's pinned dependencies, never the
// candidate directory or its package manifests. Only simple YAML data loads.
const fs = require('node:fs');
const yaml = require('js-yaml');
const { getValidator } = require('../utils/validation');
const schema = require('../../data/schema.json');
const { LIMITS, isEntryPath, utf8 } = require('./intake.cjs');

const keys = new Set(Object.keys(schema.properties));
const arrays = new Set(['scope', 'tags']);
function simpleString(value) {
  return typeof value === 'string' && value.length <= LIMITS.stringChars && !/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(value);
}
function parseEntry(text) {
  const decoded = yaml.load(text, {
    schema: yaml.FAILSAFE_SCHEMA, maxDepth: LIMITS.depth, maxTotalMergeKeys: 0,
    onWarning() { throw new Error('YAML warning'); },
    listener(event, state) {
      // No anchors; an alias can only refer to an anchor. Any anchored node
      // aborts, even an otherwise benign anchor/alias or self-reference.
      if (event === 'close' && state.anchor !== null) throw new Error('YAML anchor unsupported');
    }
  });
  if (!decoded || typeof decoded !== 'object' || Array.isArray(decoded) || Object.getPrototypeOf(decoded) !== Object.prototype) throw new Error('Expected entry mapping');
  const visited = new Set([decoded]);
  for (const [key, value] of Object.entries(decoded)) {
    if (!keys.has(key)) throw new Error('Unexpected entry field');
    if (arrays.has(key)) {
      if (!Array.isArray(value) || value.length > LIMITS.arrayItems || visited.has(value) || !value.every(simpleString)) throw new Error('Expected flat bounded string array');
      visited.add(value);
    } else if (!simpleString(value)) throw new Error('Expected bounded string field');
  }
  if (!getValidator()(decoded)) throw new Error('Schema validation failed');
  return decoded;
}
function readInput() {
  const buf = Buffer.alloc(LIMITS.workerInputBytes + 1);
  let offset = 0;
  while (offset < buf.length) {
    const n = fs.readSync(0, buf, offset, buf.length - offset, null);
    if (!n) break;
    offset += n;
  }
  if (offset > LIMITS.workerInputBytes) throw new Error('Worker input too large');
  return JSON.parse(utf8(buf.subarray(0, offset)));
}
function worker() {
  let files;
  try {
    files = readInput();
    if (!Array.isArray(files) || !files.length || files.length > LIMITS.files) throw new Error('Invalid worker input');
  } catch { return { ok: false }; }
  let bytes = 0;
  const paths = new Set();
  for (const [i, file] of files.entries()) {
    try {
      if (!file || Object.keys(file).length !== 2 || !isEntryPath(file.path, true) || paths.has(file.path) || typeof file.text !== 'string') throw new Error('Invalid worker file');
      paths.add(file.path);
      const size = Buffer.byteLength(file.text);
      bytes += size;
      if (size > LIMITS.fileBytes || bytes > LIMITS.totalBytes) throw new Error('Worker byte budget exceeded');
      parseEntry(file.text);
    } catch { return { ok: false, failed: i }; }
  }
  return { ok: true, validated: files.length };
}
if (require.main === module) {
  const result = worker();
  process.stdout.write(JSON.stringify(result) + '\n');
  if (!result.ok) process.exitCode = 1;
}
module.exports = { parseEntry };
