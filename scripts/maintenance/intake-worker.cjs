'use strict';

// Child process with bounded input, timeout and JS heap configured by parent.
// Required modules are the reviewed base tree's pinned dependencies, never the
// candidate directory or its package manifests. Only simple YAML data loads.
const fs = require('node:fs');
const yaml = require('js-yaml');
const { validateRecord } = require('./intake-record.cjs');
const { LIMITS, isEntryPath, utf8 } = require('./intake.cjs');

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
  return validateRecord(decoded,LIMITS);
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
function worker(records) {
  let files;
  try {
    files = readInput();
    if (!Array.isArray(files) || !files.length || files.length > LIMITS.files) throw new Error('Invalid worker input');
  } catch { return { ok: false }; }
  let bytes = 0;
  const paths = new Set(), parsed = [];
  for (const [i, file] of files.entries()) {
    try {
      if (!file || Object.keys(file).length !== 2 || !isEntryPath(file.path, true) || paths.has(file.path) || typeof file.text !== 'string') throw new Error('Invalid worker file');
      paths.add(file.path);
      const size = Buffer.byteLength(file.text);
      bytes += size;
      if (size > LIMITS.fileBytes || bytes > LIMITS.totalBytes) throw new Error('Worker byte budget exceeded');
      const record = parseEntry(file.text);
      if (records) parsed.push({path:file.path,record});
    } catch { return { ok: false, failed: i }; }
  }
  return { ok: true, validated: files.length, ...(records ? {records:parsed} : {}) };
}
if (require.main === module) {
  const args=process.argv.slice(2), records=args.length===1&&args[0]==='--records';
  const result=args.length===0||records ? worker(records) : {ok:false};
  const serialized=JSON.stringify(result)+'\n';
  const cap=records?LIMITS.workerRecordResultBytes:LIMITS.resultBytes;
  if (Buffer.byteLength(serialized)>cap) {
    process.stdout.write('{"ok":false}\n');process.exitCode=1;
  } else {
    process.stdout.write(serialized);if (!result.ok) process.exitCode=1;
  }
}
module.exports = { parseEntry };
