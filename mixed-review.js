/* mixed-review.js (ACQUISITION_RESEARCH F11): interleave the due-review session. Off by default
 * (v16:mixed-review). Given the due cards most overdue first, each next card is the most overdue one not related to
 * the card before it (related = they share a kanji or part, a look-alike pair or a phonetic family), else the most
 * overdue left. Similar kanji alternate with others instead of coming in a block. Same cards; order only. */
(function (root) {
  'use strict';
  const KEY = 'v16:mixed-review';
  const isKanji = (c) => /[\u3400-\u9fff々]/.test(c);
  let fam = null;   // kanji -> phonetic component (members and exceptions share it)
  function tags(word) {
    if (!fam) {
      fam = new Map();
      const f = (root.PHONETIC_FAMILIES || {}).f || {};
      for (const p in f) for (const k of f[p][1] + f[p][2]) fam.set(k, p);
    }
    const kmap = (root.KANJI_DATA || {}).kanji || {}, ks = [...word.w].filter(isKanji), t = new Set();
    for (const c of ks) {
      t.add(c);
      for (const p of (kmap[c] || {}).parts || []) t.add(p.g);
      if (fam.has(c)) t.add('f' + fam.get(c));
    }
    for (const p of (root.CONFUSABLES || {}).pairs || []) if (p.chars.some((c) => ks.includes(c))) t.add('l' + p.chars.join(''));
    return t;
  }
  /** words ({w}) most overdue first → the same words, interleaved. */
  function order(words) {
    const rest = words.map((w) => ({ w, t: tags(w) })), out = [];
    while (rest.length) {
      const prev = out.length && out[out.length - 1].t;
      const i = prev ? rest.findIndex((x) => ![...x.t].some((g) => prev.has(g))) : 0;
      out.push(rest.splice(Math.max(i, 0), 1)[0]);
    }
    return out.map((x) => x.w);
  }
  root.MixedReview = { KEY, on: (store) => root.V16Flags.on(store, KEY), order };
})(typeof self !== 'undefined' ? self : this);
