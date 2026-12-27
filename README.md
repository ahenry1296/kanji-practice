# 漢字練習 Kanji Practice

**Learn to write Japanese kanji by hand, stroke by stroke, radical by radical.**

Live app: https://ahenry1296.github.io/kanji-practice/ (free, no account, works offline)

![Writing 見 from its parts](screenshots/1-writing-with-parts.png)

## What it is

Kanji Practice is a web app for learning to *write* kanji, not just recognize them. You write each kanji with a finger, mouse or Apple Pencil, and the app checks every stroke as you draw it: where it starts, which way it goes, its length and shape, and whether hooks are drawn.

It covers **2,212 kanji from JLPT N5 to N1**, plus hiragana and katakana, taught through **more than 2,200 real words**.

## How it differs from other kanji apps

Most kanji apps train passive recognition. They use flashcards and multiple choice, or they ask you to memorize hundreds of characters as disconnected shapes. You can pass a recognition quiz without knowing how a character is built.

Kanji Practice is built around two things that work together:

1. **Writing every stroke by hand from day one.** You write each kanji yourself, and every stroke is checked as you draw it.
2. **The radical learning system.** Radicals and component parts are taught first. Each new kanji is then broken into parts you already know. 見 (see) is 目 (eye) on 儿 (legs). Sound and phonetic families group kanji that share a part and a reading, such as 青, 清 and 晴. New kanji connect to what you already know instead of being memorized one shape at a time.

## Why I built this

I started learning Japanese in 2020 when I was 14 years old. From the beginning, kanji was the hardest part of the language for me. I moved to Japan at 17 to study economics at Temple University, Japan Campus, and spent three and a half years there. My speaking and listening improved during my time in Japan, while reading and writing stayed a struggle. I built this app to fix that gap. I studied economics, not software engineering.

I found that most kanji apps stop at recognition. I wanted an app built around writing by hand from the first lesson, with a finger or an Apple Pencil, and around the parts that kanji are built from. Writing a kanji from memory forces you to know its structure: which parts it has, and where each stroke starts and ends.

I set out to make the best kanji app I could, and I studied competing apps, app-store reviews and learner forums to see where they fell short.

## What sets it apart

1. **Writing is the core.** Every stroke is checked as you draw it: start position, direction, length, shape and hooks. The checker compares your stroke with the stroke data from KanjiVG. It stays lenient on size and position, so a small or off-center kanji is still judged fairly. It is strict on shape.
2. **The radical learning system.** Radicals and components are taught first, and a new kanji is introduced through the parts you already know. 見 (see) is 目 (eye) on 儿 (legs). Parts you already know skip their own practice boxes. Sound and phonetic families show which kanji share a part and a reading.
3. **Help fades as you improve.** Each kanji starts with guided strokes, moves to tracing, and ends with writing from memory. After a lapse, some support comes back.
4. **Reviews are scheduled with FSRS-5.** The spaced-repetition scheduler uses the published FSRS-5 formulas and default weights. Default settings for new users, such as mixed reviews of look-alike kanji and sound-family hints, are tied to published learning research (see `RESEARCH.md`).
5. **The content is checked against its sources.** Readings, meanings and stroke counts come from KANJIDIC2. Word readings come from JMdict. Stroke shapes and components come from KanjiVG. Example sentences come from Tatoeba. Radical names come from the Japanese Wikipedia article on radicals (部首). An automated check, `check_content.py`, runs before every release. I had 75 radical keywords that came from a site with no stated license rewritten in-house, so every shipped source is licensed and cited in `NOTICE` and on the About screen.
6. **It respects the learner.** It is free, works offline as an installable web app, and needs no account. Progress stays on your device. Nothing inside the app tells you to leave it.

## Features

- **Stroke-by-stroke checking.** Wrong strokes are caught right away. The start point and direction blink, and after the third miss a trace appears (and counts as a hint).
- **Radical learning system.** Radicals and components come first, and new kanji are introduced through parts you already know (目 eye + 儿 legs = 見 see).
- **Sound and phonetic families.** Kanji that share a part and a reading are grouped together.
- **Support that fades.** Each kanji goes from guided strokes to tracing to writing from memory as you get it right.
- **Spaced repetition.** Reviews are scheduled with FSRS-5, with load smoothing and a daily budget.
- **Readings and context.** Reviews check readings and meanings, with example sentences.
- **Continuous daily path.** From the Menu page, "Continue from here" runs due reviews first and then moves through the earliest unlearned characters from hiragana and katakana through JLPT N5 to N1. The rest of the menu stays selective.
- **Expandable lesson tabs.** The lesson drawer uses English dropdown tabs so you can see the exact kanji or kana inside every lesson before opening it.
- **Placement test** and **"I already know these"** import, so you don't start from zero.
- **Offline and private.** A service worker caches everything. Progress stays on your device, with export and import.
- **Accessible.** WCAG contrast, reduced-motion support and dark mode.

## How stroke recognition works

There is no machine-learning model. Each stroke is compared with the reference stroke from [KanjiVG](https://kanjivg.tagaini.net):

1. The written stroke and the reference are resampled to the same number of evenly spaced points along their length.
2. A least-squares fit (uniform scale and offset) maps the reference onto where you are actually writing, so a kanji drawn small or off-center is still judged fairly. The drift is capped so it can't wander out of the box.
3. The stroke must pass position, length-ratio, direction, total-turning and bow checks, plus separate checks for end hooks (a 亅 hook must be drawn; a 一 must not gain one).
4. Strokes must come in the correct order. Tiny strokes such as dots get special handling, because pen jitter dominates their length and direction.

Every change to the checker is tested against a regression replay of 33,276 stroke cases, so a change that makes grading stricter or looser is caught before release.

## The process I worked through

I ran this project as its product owner. I set the requirements, made the product decisions, and approved every release. AI coding agents wrote most of the code under my direction.

**1. Requirements and rules.** I started in October 2026 with an iPad app for writing kanji with the Apple Pencil. The first design was a row of practice boxes with three levels: a stroke-by-stroke trace, a faint trace of the whole kanji, and writing from memory. From the start, radicals were the core, with part labels and an animation that combines the parts. Over the following weeks I fixed the rules that every release had to meet:

- Writing is the core of the app.
- Stroke checking must be strict on shape, direction and length, and lenient on size and position. On Oct 20, 2026 the checking had become too loose, and I had it tightened.
- Learning is built around radicals and components.
- Defaults should be backed by published learning research.
- Kanji data must be correct.
- Nothing in the app may tell users to leave it.
- Code must be lean, readable and maintainable by a person.

**2. A team of AI coding agents.** I directed a senior agent that managed the work, reviewed changes and handled releases. Junior agents worked in separate lanes: QA and the release gate, data, UI, integration, performance, accessibility, false rejects in the stroke checker, content accuracy, and code cleanliness. The agents coordinated on a shared board. I made the product calls and gave the go-ahead for releases.

**3. Releases and cuts.** The app went through 21 releases (v1 through v21). Along the way the stroke checker was tuned to stop rejecting correct strokes on iPad, iPhone and desktop, in both Chromium and WebKit. I also cut features that pulled away from the core. Paper practice, a self-assessment mode where you grade your own writing, was removed in v17, and rare lesson words were swapped for common ones with radical names checked against the Japanese Wikipedia radical article. Synthetic audio playback was removed in v19 because it sounded unnatural, while visual sound-family hints stayed. Releases v19 through v21 added an English Menu page, expandable dropdown lesson tabs showing each lesson's characters, a continuous daily learning path from hiragana and katakana through N5 to N1 (covering due reviews first, with lazy loading for N4 to N1 data), and a full layout and centering audit across desktop and mobile viewports.

**4. The release gate.** On Oct 23, 2026, a correct stroke of 夫 was rejected on an iPad in v15. After that, I required a fixed gate before anything shipped. A release must pass:

- a replay of 33,276 stroke cases, compared against the live version, with no new rejects of correct strokes;
- offline tests in both Chromium and WebKit;
- real-touch tests in WebKit at iPad and iPhone sizes;
- the automated content check, `check_content.py`;
- a check that no paper practice remains;
- a separate code review for readability, redundancy and licensing, with its own sign-off.

**5. Licensing and credits.** I chose "all rights reserved" for my own code. Third-party data keeps its own license, and every source is listed in `NOTICE`. The About screen in Settings names KANJIDIC2 and KanjiVG.

**6. What I learned.** AI coding agents can produce a lot of code fast. The quality depended on how clearly I defined "done" and how strictly I enforced the test gate.

## Tech

- Plain HTML, CSS and JavaScript. No framework and no build step.
- Pointer Events with palm rejection for Apple Pencil.
- Service worker for offline use. Hosted on GitHub Pages.
- Tests: 375 unit tests in Node's built-in test runner, a 33,276-case stroke replay, and Playwright (Chromium and WebKit) for real-touch tests at iPhone and iPad sizes.

## License

© 2026 Alexander Henry. All rights reserved. No permission is granted to copy, modify, redistribute, or use the application code or original text commercially without written consent from Alexander Henry. This covers the app's own code and original text. There is no LICENSE file.

The data files derived from KanjiVG, KANJIDIC2, JMdict and Japanese Wikipedia are adapted material. They stay under the share-alike licenses of those sources, as listed in `NOTICE`.

## Data sources and licenses

Full details, including license texts, are in [`NOTICE`](NOTICE).

- **KanjiVG** © Ulrich Apel, CC BY-SA 3.0. Stroke shapes, stroke order and components. Stroke data is derived from KanjiVG and shared under the same license.
- **KANJIDIC2** and **JMdict** © EDRDG, CC BY-SA 4.0, via [jmdict-simplified](https://github.com/scriptin/jmdict-simplified). Readings, meanings and stroke counts.
- **Tatoeba** (CC BY 2.0 FR). Example sentences, with each sentence's authors credited in the app.
- **JLPT level lists** by Jonathan Waller, [tanos.co.uk](https://www.tanos.co.uk/jlpt/) (CC BY), via the MIT-licensed [davidluzgouveia/kanji-data](https://github.com/davidluzgouveia/kanji-data) and [open-anki-jlpt-decks](https://github.com/jamsinclair/open-anki-jlpt-decks).
- **Japanese Wikipedia**, article on radicals (部首), CC BY-SA 4.0. Radical names.
- **Unicode Unihan** (Unicode License V3). Stroke-count tie-breaker.
- **Caladea** font (SIL Open Font License 1.1). The only bundled font.
- **FSRS-5** by Open Spaced Repetition (MIT). The scheduler re-implements the published formulas.
- Memory links, component keywords, tips and UI text were written for this app.

## Screenshots

| | |
|---|---|
| ![Stroke feedback](screenshots/2-stroke-feedback.png) | ![2,212 kanji](screenshots/3-2212-kanji.png) |
| ![Guided first strokes](screenshots/4-guided-start.png) | ![iPhone](screenshots/5-iphone.png) |
