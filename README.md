# Vitis Mundi Academy

The school half of [Vitis Mundi](https://vitismundi.app), live at **https://vitismundi.app/academy/**. This repo is the source; `pipeline/frontend/sync_academy.py` in Tolar-dio/wine-world copies it into that site.

A free, self-paced online sommelier school modeled on the two major programs:

- **Floor track** (Court of Master Sommeliers model): Introductory → Certified → Advanced → Master Sommelier. Deductive blind tasting against the clock, service standards, salesmanship, wine-list math.
- **Analyst track** (WSET → Master of Wine model): Level 2 → Level 3 → Diploma → MW capstone. The Systematic Approach to Tasting, quality assessment, written answers and essays.

## What's inside

- **107 lessons** (about 350,000 words) across 15 units: soils and geology, grape families and synonyms, rosé, classic pairings and cheese, cocktail families, a full vintage chart, history and wine law, viticulture and winemaking science (Diploma D1 depth), sparkling and fortified production (D4/D5 depth), the global wine business (D2), grapes, every major region (with deep dives on Bordeaux and the Right Bank, Burgundy, Chablis, Beaujolais, Champagne, Languedoc-Roussillon, Provence, Jura, Savoie, the South West, the Loire, Alsace, the Rhône, Piedmont, Tuscany, Northeast and Southern Italy, Italy's rulebook region by region, Spain's new pyramids, Portugal, Germany, Austria, Greece, Hungary and Tokaj (2026 rules), Switzerland, the Balkans, Georgia, California, Oregon, Washington, Canada, Australia, New Zealand, Argentina, Chile and South Africa), the CMS 2025 service standards, wine-list economics and 2026 market data, spirits law, beer, sake and cider, the real exam formats, and capstone exam craft. Each lesson has a CMS lens, a WSET lens, key terms and an exam (80% to pass).
- **30 seminars**: each takes one fact the lessons state plainly ("low yields make better wine") and tests it against the evidence, grades how sure to be, sets a comparison to taste, and ends in a written case with marking points and a model answer. Linked from the lessons they bear on.
- **About 1,370 exam questions** feeding timed mock exams at the real formats and pass marks, with prerequisites: each level's exam unlocks only after the seal before it. A paper left running keeps its clock and follows you as a bar; questions you miss collect in **Review your misses** until you answer them correctly.
- **14 short-answer questions and 20 essay prompts** (including the 2026 MW themes) for the written papers, self-marked against marking points and a rubric.
- **Tasting Lab**: virtual blind flights, CMS deductive grid and WSET SAT forms for real wines with benchmark comparison, profile drills, 75 classic wine profiles, a 20-week confusion-pair rotation, and a tasting journal.
- **Tasting Night**: pick a flight, enter a friend's number, and your Messages app opens with a prewritten text containing a shopping list and a private host card (setup steps and answer key). Nothing is sent or stored by the site.
- **Service Floor**: six service sequences to the 2025 Court standard, serving temperatures, business math generator, seven wine lists to correct.
- **Drills**: Label Lab (fictional producers, real label law) and CMS-style matching.
- **Flashcards** with spaced repetition, a **study planner**, and a **library**.

Progress is stored in the browser (localStorage), with backup and restore to a JSON file.

## Run it

No build step. Open `index.html`, or serve the folder with any static server. Deployed with GitHub Pages from the `main` branch root.

## Structure

```
index.html
assets/css/style.css
assets/js/content/   lessons and quizzes (one file per curriculum part)
assets/js/data/      wine profiles, drills, shopping guide, label lab, matching
assets/js/*.js       core, lab, floor, exam engine, learn views, tasting night, drills, app/router
tools/               build_atlas_index.py (atlas links for region lessons), build_lesson_maps.py (region maps),
                     perishable.json and check_register.py (figures that go stale)
```

## Editing questions

Each quiz row is `[difficulty 1-3, question, correct answer, [three distractors], explanation]`. Two rules keep the exams honest:

- Keep the correct answer about the same length as the distractors. A test-wise student picks the longest option; before the November 2026 review that strategy scored 56%, enough to pass the WSET-style mocks. It now scores about 46%. Don't let it creep back up.
- `14-exam-bank.js` loads after every lesson file, and its first column is the lesson id that decides which unit and which mocks draw the question. An unknown id logs a console warning.

Append new questions to the end of a lesson's quiz array: the "Review your misses" record is keyed by lesson id and position. Every lesson lives whole in one content file; nothing patches a lesson from another file.

## Writing lessons

One subject, one section. Explain first, then close with the bare facts in `<div class="glance"><h4>At a glance</h4>…</div>` if a reference list helps. Do not put a list in front of a second section that explains it, and do not add an "in more detail" section: extend the one that is there. Steps and definitions are the exception, since a reader needs them before the reasons.

Independent and unaffiliated with the Court of Master Sommeliers, WSET, the Institute of Masters of Wine, the Society of Wine Educators or the Wine Scholar Guild. Exam formats follow their published guides; all lesson text and questions are original.

## Figures that go stale

`tools/perishable.json` lists every figure in the lessons that will be wrong within a few years: exam results and fees, world production, appellation counts, tariffs. Each entry holds the exact phrase from the lesson, the date it was last compared with its source, the source link, and how many months it can be trusted.

Run `python3 tools/check_register.py` to see which figures are past their date, which have never been confirmed, and which phrases have been edited in a lesson without updating the register. When you change a registered figure in a lesson, change its `text` and `checked` date in the register too.

## Seminars

`assets/js/seminars/` holds the content, `assets/js/seminar.js` the pages. The field list is at the top of `01-evidence.js`. Rules:

- Every verdict is graded settled, likely, contested or open. If no source or arithmetic supports a claim, it cannot be "settled" on say-so.
- Cite the study itself where one exists. A seminar with no sources says so on its page.
- `les` lists the lessons it links from; the first is its home and decides which mocks draw its judgment questions.
- A case's marks are the number of its marking points. Never type the total.

## Region maps

Fifty region lessons open with a small map: the regions the lesson covers, numbered, with a list beneath that links each one to the atlas. The maps are drawn from the atlas's own region outlines by `python3 tools/build_lesson_maps.py /path/to/wine-world`, which writes `assets/js/data/maps/`. Which lesson gets which map is set in the `LESSONS` table at the top of that script; rerun it after the atlas outlines change.

## Facts stated in more than one lesson

An overview and its deep dives often state the same rule. `tools/shared_facts.json` lists 38 such facts with the agreed value, and `python3 tools/check_consistency.py` reports any lesson or quiz row that says something else (`-v` shows where each fact lives). Run it after editing a number; add a fact to the list when you find one repeated.

## The reading side

New visitors land on `#read`: the same lessons as stories, with nothing to pass. Titles, hooks and shelves are in `assets/js/data/stories.js`; the pages are built by `assets/js/read.js`, which folds tables, recaps and field notes and leaves out quizzes, terms and track notes. `S.mode` is `"read"`, `"study"` or null (null means study only if there is saved progress). A new lesson appears here only once it has a line in `stories.js`. Keep exam talk out of the bodies of listed lessons: put it in `floor` and `analyst`.
