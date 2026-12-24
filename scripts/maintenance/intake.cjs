#!/usr/bin/env node
'use strict';

// This is a read-only data boundary, not a security sandbox or a workflow.
// Launch this trusted script from the reviewed base tree. Candidate input is a
// separate immutable directory of regular files; never load modules from it.
const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const { TextDecoder } = require('node:util');

const LIMITS = Object.freeze({
  files: 300, fileBytes: 32768, totalBytes: 2 * 1024 * 1024,
  manifestBytes: 65536, pathBytes: 200, parseTimeoutMs: 10000,
  heapMiB: 64, resultBytes: 65536, depth: 8, arrayItems: 32, stringChars: 16384,
  workerInputBytes: 13 * 1024 * 1024
});
const CATEGORIES = new Set(['plugins', 'themes', 'agents', 'projects', 'resources']);
const entries = /^data\/([a-z]+)\/[a-z0-9]+(?:[.-][a-z0-9]+)*\.yaml$/;

function error(reason) { throw new Error(reason); }
function isEntryPath(value, examples = false) {
  if (typeof value !== 'string' || Buffer.byteLength(value, 'utf8') > LIMITS.pathBytes) return false;
  const m = entries.exec(value);
  return !!m && m[0] === value && (CATEGORIES.has(m[1]) || (examples && m[1] === 'examples'));
}
function validatePaths(values, examples = false) {
  if (!Array.isArray(values) || values.length === 0 || values.length > LIMITS.files) error('Expected a nonempty structured path array within file limit');
  const paths = new Set();
  for (let i = 0; i < values.length; i++) {
    const value = values[i];
    if (!isEntryPath(value, examples)) error('Invalid candidate entry path at index ' + i);
    if (paths.has(value)) error('Duplicate candidate entry path at index ' + i);
    paths.add(value);
  }
  return [...paths].sort();
}
function realPath(p) {
  const resolved = path.resolve(p);
  // A separately staged immutable directory is a precondition. Reject
  // symlink components instead of following them and treating them as trusted.
  let actual;
  try { actual = fs.realpathSync(resolved); } catch { error('Input path unavailable'); }
  if (actual !== resolved) error('Symlink path component not permitted');
  return resolved;
}
function directory(p) {
  const resolved = realPath(p);
  let stat;
  try { stat = fs.lstatSync(resolved); } catch { error('Input directory unavailable'); }
  if (stat.isSymbolicLink() || !stat.isDirectory()) error('Expected regular directory');
  return resolved;
}
function sameFile(a, b) {
  return a.dev === b.dev && a.ino === b.ino && a.size === b.size &&
    a.mtimeMs === b.mtimeMs && a.ctimeMs === b.ctimeMs;
}
function boundedFile(p, maxBytes) {
  const resolved = realPath(p);
  let before;
  try { before = fs.lstatSync(resolved); } catch { error('Input file unavailable'); }
  if (!before.isFile() || before.isSymbolicLink() || before.nlink !== 1) error('Expected regular single-link file');
  if (before.size > maxBytes) error('Input file exceeds byte budget');
  if (fs.constants.O_NOFOLLOW === undefined || fs.constants.O_NONBLOCK === undefined) error('Platform lacks required file-open safety flags');
  let fd;
  try {
    fd = fs.openSync(resolved, fs.constants.O_RDONLY | fs.constants.O_NOFOLLOW | fs.constants.O_NONBLOCK);
    const opened = fs.fstatSync(fd);
    if (!opened.isFile() || opened.nlink !== 1 || !sameFile(before, opened)) error('Input file changed before read');
    const bytes = Buffer.alloc(Math.min(maxBytes, opened.size) + 1);
    let offset = 0;
    while (offset < bytes.length) {
      const count = fs.readSync(fd, bytes, offset, bytes.length - offset, null);
      if (!count) break;
      offset += count;
    }
    if (offset > maxBytes || offset !== opened.size || !sameFile(opened, fs.fstatSync(fd))) error('Input file changed or exceeds byte budget');
    return bytes.subarray(0, offset);
  } finally {
    if (fd !== undefined) fs.closeSync(fd);
  }
}
function utf8(bytes) {
  try { return new TextDecoder('utf-8', { fatal: true }).decode(bytes); }
  catch { error('Input is not valid UTF-8'); }
}
function manifestPaths(file) {
  let value;
  try { value = JSON.parse(utf8(boundedFile(file, LIMITS.manifestBytes))); }
  catch { error('Manifest must be a bounded regular UTF-8 JSON file containing a path array'); }
  return validatePaths(value);
}
function allPaths(root) {
  const data = directory(path.join(root, 'data'));
  const paths = [];
  // Baseline-only mode includes the six maintainer examples. It is not a
  // permissive PR manifest mode. Do not accept candidate schema/scripts.
  for (const dir of fs.readdirSync(data, { withFileTypes: true })) {
    if (dir.name === 'schema.json' && dir.isFile()) continue;
    if ((!CATEGORIES.has(dir.name) && dir.name !== 'examples') || !dir.isDirectory()) error('Unexpected data directory entry');
    const category = directory(path.join(data, dir.name));
    for (const entry of fs.readdirSync(category, { withFileTypes: true })) {
      if (dir.name === 'examples' && entry.name === 'README.md' && entry.isFile()) continue;
      if (!entry.isFile()) error('Unexpected non-regular category entry');
      const relative = 'data/' + dir.name + '/' + entry.name;
      if (!isEntryPath(relative, true)) error('Unexpected category filename');
      paths.push(relative);
      if (paths.length > LIMITS.files) error('File count budget exceeded');
    }
  }
  return validatePaths(paths, true);
}
function collect(root, values, examples = false) {
  const base = directory(root);
  const paths = validatePaths(values, examples);
  const data = directory(path.join(base, 'data'));
  let bytes = 0;
  const files = [];
  for (const relative of paths) {
    const [, category, filename] = relative.split('/');
    const folder = directory(path.join(data, category));
    const file = boundedFile(path.join(folder, filename), Math.min(LIMITS.fileBytes, LIMITS.totalBytes - bytes));
    bytes += file.length;
    files.push({ path: relative, text: utf8(file) });
  }
  return { files, bytes };
}
function runWorker(files, timeoutMs = LIMITS.parseTimeoutMs) {
  // timeoutMs is a trusted test hook, not an option accepted from a manifest
  // or from the entrypoint. Worker gets neither caller NODE_OPTIONS nor keys.
  const input = JSON.stringify(files);
  if (Buffer.byteLength(input) > LIMITS.workerInputBytes) error('Worker input exceeds bound');
  const result = spawnSync(process.execPath,
    ['--max-old-space-size=' + LIMITS.heapMiB, path.join(__dirname, 'intake-worker.cjs')], {
      cwd: __dirname, env: { LANG: 'C', PATH: path.dirname(process.execPath) },
      input, encoding: 'utf8', timeout: timeoutMs, maxBuffer: LIMITS.resultBytes, killSignal: 'SIGKILL'
    });
  if (result.error || result.signal) error('Parser worker failed, timed out or exceeded output budget');
  let output;
  try { output = JSON.parse(result.stdout); } catch { error('Parser worker returned no valid result'); }
  if (result.status !== 0 || output.ok !== true || output.validated !== files.length) {
    // Never echo parser messages, YAML snippets or untrusted log text.
    const failed = Number.isSafeInteger(output.failed) && output.failed >= 0 && output.failed < files.length ? output.failed : null;
    error('Parser rejected candidate data or failed validation' + (failed === null ? '' : ' at entry ' + (failed + 1)));
  }
  return output.validated;
}
function options(argv) {
  const opt = {};
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--all' && !opt.all) opt.all = true;
    else if (['--root', '--manifest'].includes(arg) && !Object.hasOwn(opt, arg.slice(2)) &&
      argv[i + 1] && !argv[i + 1].startsWith('--')) opt[arg.slice(2)] = argv[++i];
    else error('Invalid or duplicate option');
  }
  if (!opt.root || (!!opt.all === !!opt.manifest)) error('Usage: --root DIRECTORY and exactly one of --manifest PATHS.json or --all');
  return opt;
}
function run(argv) {
  const opt = options(argv);
  const root = directory(opt.root);
  const paths = opt.all ? allPaths(root) : manifestPaths(opt.manifest);
  const { files, bytes } = collect(root, paths, !!opt.all);
  const validated = runWorker(files);
  return { mode: 'trusted-data-intake-dry-run', selection: opt.all ? 'baseline-including-examples' : 'manifest', validated, bytes, limits: LIMITS };
}
if (require.main === module) {
  try { process.stdout.write(JSON.stringify(run(process.argv.slice(2)), null, 2) + '\n'); }
  catch (e) {
    // Disclose fixed own errors only; OS errors can contain caller filenames.
    const safe = typeof e.message === 'string' && /^[A-Za-z0-9 /:.,_-]+$/.test(e.message) && !e.code;
    process.stderr.write('Trusted intake rejected: ' + (safe ? e.message : 'input or worker operation failed') + '\n');
    process.exitCode = 1;
  }
}
module.exports = { LIMITS, isEntryPath, validatePaths, collect, runWorker, run, utf8, boundedFile, allPaths };
