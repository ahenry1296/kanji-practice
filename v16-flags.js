/* v16-flags.js: on/off settings stored as {"on":true}; absent or malformed = `def` (off unless given).
 * The one flag helper app-wide: features and the V15 settings (R29/R33/R35/R36) read and write through it. */
(function (root) {
  'use strict';
  /** Only an explicit `on` equal to the opposite of `def` changes the default; absent, malformed or any other value gives `def`. */
  const on = (store, key, def = false) => {
    try {
      return JSON.parse(store.getItem(key)).on === !def ? !def : def;
    } catch (e) {
      return def;
    }
  };
  const set = (store, key, v) => { const s = JSON.stringify({ on: !!v }); return root.DataSafety ? root.DataSafety.safeSet(store, key, s) : store.setItem(key, s); };
  /** On for new installs only (V15.newInstallDefaults; evidence: kanji-team/BOTTY-defaults.md). Loads before v15-integration.js. */
  const NEW_INSTALL_ON = ['v16:sound', 'v16:mixed-review', 'v16:novelty-size'];
  root.V16Flags = { on, set, NEW_INSTALL_ON };
  if (typeof module === 'object' && module.exports) module.exports = root.V16Flags;
})(typeof self !== 'undefined' ? self : this);
