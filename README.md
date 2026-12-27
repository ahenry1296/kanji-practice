# 漢字練習 Radical Kanji

**Learn to write kanji by hand, stroke by stroke, radical by radical.**

Live app: https://ahenry1296.github.io/kanji-practice/ (free, no account, works offline)

![Writing 見 from its parts](screenshots/1-writing-with-parts.png)

## What it is

Radical Kanji is a free web app I built for learning how to write kanji by hand, not just recognize them on a screen. You write every character with a finger, mouse, or Apple Pencil, and the app checks each stroke as you draw it: start point, direction, length, shape, and hooks.

It covers **2,212 kanji across JLPT N5 through N1**, plus hiragana and katakana, taught through **more than 2,200 real words**.

## Why I built this

I started learning Japanese in 2020 when I was 14 years old. From the beginning, kanji was always the hardest part of the language for me. I moved to Japan at 17 for university, where I studied economics and computer science at Temple University, Japan Campus, and spent three and a half years there. My speaking and listening improved a lot during my time in Japan, while reading and writing stayed a struggle.

I tried a handful of different kanji apps and studying methods over the years, and none of them really fixed the writing side for me. Most apps stop at passive recognition with flashcards and multiple choice, or ask you to memorize hundreds of characters as random shapes. You can pass a quiz without actually knowing how a character is built.

I wanted an app built around two things working together: writing every stroke by hand from day one, and learning through radicals and component parts first. When you know 目 (eye) and 儿 (legs), 見 (see) stops being a new shape to memorize from scratch. Writing it from memory forces you to actually know the structure.

## What sets it apart

1. **Writing is the core.** Every stroke is checked against KanjiVG reference data as you draw it. The checker stays lenient on size and position so a small or off-center character still gets judged fairly, while staying strict on stroke shape, direction, order, and hooks.
2. **Radical-first learning.** Radicals and component parts come first, and new kanji are introduced through parts you already know. Parts you have already mastered skip their own practice boxes. Sound and phonetic families group kanji that share a part and a reading, like 青, 清, and 晴.
3. **One continuous daily path.** From the Menu page, "Continue from here" runs your due reviews first and then moves through the earliest unlearned character from hiragana and katakana all the way through JLPT N5 to N1. The rest of the menu lets you jump selectively into specific lessons, radicals, reviews, or known kanji.
4. **Support that fades as you improve.** Each character starts with guided strokes, moves to tracing, and ends with writing from memory. If you forget it later, support comes back.
5. **Research-backed scheduling.** Reviews use the published FSRS-5 spaced-repetition formulas with load smoothing and a daily budget. Default settings for new users, like mixing look-alike kanji and showing sound-family hints, are tied to published learning research (see `RESEARCH.md`).
6. **Verified data and clean licensing.** Readings, meanings, and stroke counts come from KANJIDIC2. Word readings come from JMdict. Stroke paths and components come from KanjiVG. Example sentences come from Tatoeba. Radical names come from the Japanese Wikipedia article on radicals (部首). An automated script, `check_content.py`, verifies the dataset before every release. I had 75 radical keywords from an unlicensed source rewritten from scratch so every shipped source is properly licensed and cited in `NOTICE`.
7. **Built for the learner.** It is free, needs no account, works offline as an installable web app, and keeps progress on your device. Nothing in the app tells you to leave it.

## How I built and shipped it

I ran this project from idea to 22 shipped releases as its product owner. My background in economics and computer science helped me scope the system, understand the technical trade-offs, and keep the engineering disciplined while directing a team of AI coding agents to write most of the code.

**1. Setting clear product rules.** I started in October 2026 with a simple iPad layout: three writing boxes that step down from stroke-by-stroke guidance to faint tracing to writing from memory, built around radicals from day one. Over the next two months I locked in non-negotiable standards for every release: writing stays the core, stroke checking stays strict on shape and fair on size/position, kanji data must be verified against primary sources, and code has to stay lean and readable by a human.

**2. Directing a multi-agent team.** Instead of prompting one agent for everything, I organized a team of AI coding agents into dedicated lanes: a senior agent for management, code review, and releases, plus specialized junior agents for QA, data, UI, integration, performance, accessibility, stroke accuracy, content verification, and code cleanliness. They coordinated on a shared board while I made the product calls, reviewed builds, and approved releases.

**3. Enforcing a real release gate.** On Oct 23, 2026, a correct stroke of 夫 got rejected on an iPad in v15. After that, I stopped shipping on trust and required a fixed gate before anything could go live:

- a 33,276-case stroke regression replay compared against the live version, with zero new rejects of correct strokes;
- 375 unit tests in Node's built-in test runner;
- real-touch Playwright tests in Chromium and WebKit at iPad and iPhone sizes;
- offline cache tests in both engines;
- the automated content check (`check_content.py`) verifying every kanji, reading, and stroke against primary sources;
- a separate code cleanliness, optimization, and licensing sign-off before release.

**4. Cutting what did not work and polishing the details.** Shipping something good meant cutting features that pulled away from writing. I cut a self-graded "paper practice" mode in v17, and I cut synthetic audio playback in v19 because it sounded unnatural while keeping visual sound-family hints. In v19 through v21, I added the English Menu page, expandable dropdown lesson tabs, and the continuous daily path from hiragana through N1 with lazy loading for N4 through N1. I also ran a full layout and centering audit across desktop and mobile viewports.

**5. What I took away from building it.** AI coding agents can ship a lot of code very quickly, and they will also quietly introduce regressions, bloat, or sloppy shortcuts if you let them. Getting a real, reliable product out the door came down to owning the standards, making clear product cuts, and refusing to ship anything that failed the gate.

## How stroke recognition works

There is no machine-learning model. Each stroke is compared directly against reference stroke paths from [KanjiVG](https://kanjivg.tagaini.net):

1. Both the written stroke and the reference stroke are resampled to evenly spaced points along their length.
2. A least-squares fit (uniform scale and offset) maps the reference onto where you are writing, with drift capped so it cannot wander out of the box.
3. Each stroke has to pass position, length-ratio, direction, total-turning, and curvature checks, plus dedicated checks for end hooks (a 亅 hook has to be drawn; a 一 cannot gain one).
4. Strokes must be written in the right order, with special handling for short strokes like dots where pen jitter dominates.

## Tech

- Plain HTML, CSS, and JavaScript. No framework and no build step (~19k lines of hand-written app code, plus structured kanji/stroke data modules).
- Pointer Events with palm rejection for Apple Pencil.
- Service worker for full offline use, hosted on GitHub Pages.
- 375 unit tests, a 33,276-case stroke replay, and cross-engine Playwright real-touch tests (Chromium and WebKit).

## License

© 2026 Alexander Henry. All rights reserved. No permission is granted to copy, modify, redistribute, or use the application code or original text commercially without written consent from Alexander Henry. This covers the app's own code and original text. There is no LICENSE file.

The data files derived from KanjiVG, KANJIDIC2, JMdict and Japanese Wikipedia are adapted material. They stay under the share-alike licenses of those sources, as listed in `NOTICE`.

## Data sources and licenses

Full details, including license texts, are in [`NOTICE`](NOTICE).

- **KanjiVG** © Ulrich Apel, CC BY-SA 3.0. Stroke shapes, stroke order and components. Stroke data is derived from KanjiVG and shared under the same license.
- **KANJIDIC2** and **JMdict** © EDRDG, CC BY-SA 4.0, via [jmdict-simplified](https://github.com/scriptin/jmdict-simplified). Readings, meanings and stroke counts.
- **Tatoeba** (CC BY 2.0 FR). Example sentences, with each sentence's authors credited in the app.
- **JLPT level lists** by Jonathan Waller, tanos.co.uk (CC BY), via the MIT-licensed [davidluzgouveia/kanji-data](https://github.com/davidluzgouveia/kanji-data) and [open-anki-jlpt-decks](https://github.com/jamsinclair/open-anki-jlpt-decks).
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
