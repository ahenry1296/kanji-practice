/* sound-family.js (ACQUISITION_RESEARCH V17 #1): on'yomi hints from phonetic-families.js. Off by default
 * (v16:sound). A hint shows only for kanji the family's reading holds for, and for N5 kanji only once the learner
 * knows another member (semantic parts first, sound later). Display only: no grading, scheduling or stroke code. */
(function (root) {
  'use strict';
  const KEY = 'v16:sound';
  let index = null;   // kanji -> phonetic, built on first use
  function familyOf(k) {
    if (!index) {
      index = new Map();
      const f = (root.PHONETIC_FAMILIES || {}).f || {};
      for (const p in f) for (const m of f[p][1]) index.set(m, p);
    }
    return index.get(k);
  }
  function known(store, k) {
    const c = root.V15.cardOf(store, k), r = root.V15.readRec(store, k);
    return !!((c && c.phase !== 'new') || (r && (r.lastPracticed || r.nextReview)));
  }
  /** {phonetic, sound, members (other kanji it holds for), known (those the learner studies)} or null. */
  function hint(store, k) {
    const p = root.V16Flags.on(store, KEY) && root.V15 && familyOf(k);
    if (!p) return null;
    const [sound, ms] = root.PHONETIC_FAMILIES.f[p];
    const members = [...ms].filter((m) => m !== k);
    const kn = members.filter((m) => known(store, m));
    const d = root.KANJI_DATA && root.KANJI_DATA.kanji[k];
    return d && d.jlpt === 'N5' && !kn.length ? null : { phonetic: p, sound, members, known: kn };
  }
  /** "Sound: 青 → セイ, as in 晴 清 精 (you know 晴)" as a <p class="v16-snd">, or null. */
  function line(doc, store, k) {
    const h = hint(store, k);
    if (!h) return null;
    const p = doc.createElement('p');
    p.className = 'v16-snd';
    p.textContent = `Sound: ${h.phonetic} → ${h.sound}, as in ${h.members.slice(0, 4).join(' ')}${h.known.length ? ` (you know ${h.known.slice(0, 3).join(' ')})` : ''}`;
    return p;
  }
  root.SoundFamily = { KEY, hint, line };
})(typeof self !== 'undefined' ? self : this);
