const sanitizeHtml = require('sanitize-html');

// Which content fields are rich text (HTML) and must be sanitized before saving.
const RICH_TEXT_PATHS = ['hero.description', 'about.body', 'mission.quote', 'donate.intlText'];

const RICH_OPTIONS = {
  allowedTags: ['p', 'br', 'b', 'strong', 'i', 'em', 'u', 'a', 'ul', 'ol', 'li', 'blockquote', 'h3', 'h4'],
  allowedAttributes: {
    a: ['href', 'target', 'rel'],
  },
  allowedSchemes: ['http', 'https', 'mailto'],
  transformTags: {
    // Force safe rel on links that open in a new tab.
    a: (tagName, attribs) => {
      const out = { ...attribs };
      if (out.target === '_blank') out.rel = 'noopener noreferrer';
      return { tagName: 'a', attribs: out };
    },
  },
};

function cleanRichHtml(html) {
  if (typeof html !== 'string') return html;
  return sanitizeHtml(html, RICH_OPTIONS);
}

function getPath(obj, parts) {
  return parts.reduce((acc, p) => (acc && typeof acc === 'object' ? acc[p] : undefined), obj);
}

function setPath(obj, parts, value) {
  let node = obj;
  for (let i = 0; i < parts.length - 1; i += 1) {
    const p = parts[i];
    if (!node[p] || typeof node[p] !== 'object') return; // patch doesn't include this branch
    node = node[p];
  }
  node[parts[parts.length - 1]] = value;
}

/**
 * Sanitize the rich-text fields present in a patch object (mutates & returns it).
 * Only known rich paths are touched; plain-text fields are left untouched
 * (React escapes them at render time, so they can't inject HTML).
 */
function sanitizePatch(patch) {
  if (!patch || typeof patch !== 'object') return patch;
  for (const path of RICH_TEXT_PATHS) {
    const parts = path.split('.');
    const current = getPath(patch, parts);
    if (typeof current === 'string') {
      setPath(patch, parts, cleanRichHtml(current));
    }
  }
  return patch;
}

module.exports = { cleanRichHtml, sanitizePatch, RICH_TEXT_PATHS };
