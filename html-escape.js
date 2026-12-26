/* html-escape.js: the app's one HTML escaper. Safe for element text and for single- or double-quoted attributes. */
(function (root) {
  'use strict';
  const ENTITY = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  /** null and undefined become the empty string. */
  const esc = (value) => String(value == null ? '' : value).replace(/[&<>"']/g, (c) => ENTITY[c]);
  root.HtmlEscape = { esc };
  if (typeof module === 'object' && module.exports) module.exports = root.HtmlEscape;
})(typeof self !== 'undefined' ? self : this);
