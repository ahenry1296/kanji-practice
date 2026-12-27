/*
 * continuous-path.js — v20 "Continue from here" continuous learning path (Alexander, Dec 26 2026).
 *
 * One button that, clicked every day, eventually teaches every kana and kanji:
 *   1. due reviews first (the normal review queue),
 *   2. then the earliest character not yet learned on the path Hiragana → Katakana → N5 → N4 → N3 → N2 → N1,
 *   3. after each finished character (or the finished review), straight on to the next earliest one,
 *   4. when everything is learned and nothing is due, a short "all mastered" card.
 * The other Menu tiles and the lesson drawer stay selective: opening any lesson yourself leaves the path.
 *
 * Pure logic only (no DOM, no storage, no clock). Loads as window.ContinuousPath or a CommonJS module.
 * The browser glue that drives lessons lives at the end of index.html (it needs the lesson functions there).
 */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.ContinuousPath = api;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  /** Path order. Level ids are the app's own ('あ' = Hiragana, 'ア' = Katakana). Radicals are not on the path. */
  const PATH_LEVELS = ['あ', 'ア', 'N5', 'N4', 'N3', 'N2', 'N1'];
  const LEVEL_NAMES = { 'あ': 'Hiragana', 'ア': 'Katakana', N5: 'N5', N4: 'N4', N3: 'N3', N2: 'N2', N1: 'N1' };
  const isKanaLevel = (level) => level === 'あ' || level === 'ア';
  const isKanjiChar = (c) => /\p{Script=Han}/u.test(c);

  /**
   * The characters of one level in lesson order.
   * Kana: every kana of the level's lessons. Kanji: every writable kanji at its first appearance in the level's
   * lesson words, then any writable kanji of the level that no lesson word uses.
   * @param {string} level
   * @param {Array<{id: string, title: string, words: Array<{w: string}>}>} sets lessons of that level, in order
   * @param {Set<string>|null} writable kanji with stroke data (ignored for kana)
   * @param {string[]} extra kanji listed in the level's data
   * @param {Set<string>} seen characters already placed earlier on the path (updated)
   */
  function levelItems(level, sets, writable, extra, seen) {
    const out = [];
    const kana = isKanaLevel(level);
    const add = (ch, set, wi) => {
      if (seen.has(ch)) return;
      seen.add(ch);
      out.push({ ch, level, setId: set ? set.id : null, wi, title: set ? set.title : '', kana });
    };
    (sets || []).forEach((set) => (set.words || []).forEach((word, wi) => {
      if (kana) { add(word.w, set, wi); return; }
      for (const c of word.w) if (isKanjiChar(c) && writable.has(c)) add(c, set, wi);
    }));
    if (!kana) (extra || []).forEach((c) => { if (writable.has(c)) add(c, null, 0); });
    return out;
  }

  /**
   * True when the path skips a character because it is learned or known:
   *   - it was completed at least once (its own record, or its one-character word record 'w:<ch>', has lastPracticed), or
   *   - it is a kanji marked known by Known kanji or Placement (rank Bronze or higher).
   * One completion moves the path on; keeping it remembered later is the review queue's job.
   * @param {string} ch
   * @param {{rec: (key: string) => object|null, rank: (ch: string) => number}} progress
   */
  function isLearned(ch, progress) {
    const done = (rec) => Boolean(rec && (rec.lastPracticed || Number(rec.done) > 0));
    if (done(progress.rec(ch)) || done(progress.rec('w:' + ch))) return true;
    return (Number(progress.rank(ch)) || 0) >= 1;
  }

  /**
   * Earliest character on the path that is not learned and not in `skip`.
   * @param {Array<{ch: string}>} path
   * @param {(ch: string) => boolean} learned
   * @param {Set<string>} [skip] characters finished during this path run (never repeat one straight away)
   */
  function earliestUnlearned(path, learned, skip) {
    return path.find((item) => !(skip && skip.has(item.ch)) && !learned(item.ch)) || null;
  }

  /**
   * English subtitle for the Menu's primary button.
   * @param {{fresh: boolean, due: number, next: object|null}} info
   */
  function subtitle({ fresh, due, next }) {
    if (fresh) return 'Hiragana → Katakana → N5–N1';
    if (!next && !due) return 'All kana and kanji mastered';
    if (due > 0) {
      return due + (due === 1 ? ' review due' : ' reviews due') + (next ? ' · then ' + LEVEL_NAMES[next.level] + ' ' + next.ch : '');
    }
    return LEVEL_NAMES[next.level] + ' · ' + (next.title && !next.kana ? next.title + ' · ' : '') + next.ch;
  }

  return { PATH_LEVELS, LEVEL_NAMES, isKanaLevel, levelItems, isLearned, earliestUnlearned, subtitle };
});
