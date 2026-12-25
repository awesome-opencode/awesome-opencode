'use strict';

// Pure structural guard for already-decoded entry records. No YAML parser.
const schema = require('../../data/schema.json');
const { getValidator } = require('../utils/validation');
const fields = new Set(Object.keys(schema.properties));
const arrays = new Set(['scope', 'tags']);
function simpleString(value, limits) {
  return typeof value === 'string' && value.length <= limits.stringChars &&
    !/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(value);
}
function validateRecord(decoded, limits) {
  if (!decoded || typeof decoded !== 'object' || Array.isArray(decoded) ||
      Object.getPrototypeOf(decoded) !== Object.prototype) throw new Error('Expected entry mapping');
  const visited = new Set([decoded]);
  for (const [key, value] of Object.entries(decoded)) {
    if (!fields.has(key)) throw new Error('Unexpected entry field');
    if (arrays.has(key)) {
      if (!Array.isArray(value) || value.length > limits.arrayItems ||
          visited.has(value) || !value.every(v => simpleString(v, limits))) throw new Error('Expected flat bounded string array');
      visited.add(value);
    } else if (!simpleString(value, limits)) throw new Error('Expected bounded string field');
  }
  if (!getValidator()(decoded)) throw new Error('Schema validation failed');
  return decoded;
}
module.exports = { validateRecord };
