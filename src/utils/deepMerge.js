function isPlainObject(v) {
  return v !== null && typeof v === 'object' && !Array.isArray(v);
}

/**
 * Deep-merge `patch` into `target`, returning a NEW object.
 * - Nested plain objects are merged recursively.
 * - Arrays are REPLACED wholesale (never index-merged). This is important:
 *   the admin UI always sends the complete array for a repeatable list
 *   (after add / delete / reorder), so replacement is the correct semantic.
 * - Primitives overwrite.
 */
function deepMerge(target, patch) {
  if (!isPlainObject(patch)) return patch;
  const out = isPlainObject(target) ? { ...target } : {};
  for (const key of Object.keys(patch)) {
    const pv = patch[key];
    if (Array.isArray(pv)) {
      out[key] = pv;
    } else if (isPlainObject(pv)) {
      out[key] = deepMerge(out[key], pv);
    } else {
      out[key] = pv;
    }
  }
  return out;
}

// Structured deep clone (available in Node 18+).
function clone(value) {
  return structuredClone(value);
}

module.exports = { deepMerge, clone, isPlainObject };
