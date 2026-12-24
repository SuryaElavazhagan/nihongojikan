# Nihongojikan

Kotoba is a Japanese study desk for an N5 learner working toward N4. It follows the first eight lessons of Genki I with original grammar notes, particle drills, sentence-building exercises, and vocabulary recall.

Each lesson test draws 15 written questions from a separate assessment bank. Learners fill multi-particle gaps, transform sentences, and interpret vocabulary in context. Retakes prioritize unseen items for that level. Written responses accept kanji, kana, and romaji via the bundled MIT-licensed WanaKana library. Passing takes 12 correct answers overall and at least three of five in each skill. Later tests include material from earlier lessons. The browser saves unfinished sessions, practice counts and best scores per skill, test attempts, and mistakes in local storage. On any lesson page, use **Retake test** for a new attempt or **Clear this level** to reset that lesson. Each site address has its own browser-local progress.

The end of each lesson includes the third-edition Dialogue and Grammar vocabulary with original English recall cues. Lessons 1–8 contain 66, 57, 56, 62, 52, 47, 56, and 56 entries respectively. Vocabulary rounds prioritize words the learner has yet to practice. The publisher lists official companion decks in the [GENKI self-study room](https://genki3.japantimes.co.jp/en/student/). Lesson membership was cross-checked against [Sakura Flashcards](https://sakura-flashcards.vercel.app/studysets/genki-1/lesson-1/vocabulary), [GenkiQuest](https://www.genkiquest.com/genki-vocabulary/lesson-1), and the publisher’s [third-edition vocabulary revision notes](https://bookclub2.japantimes.co.jp/download/files/genki3/genki3rd_rev_tango.pdf).

## Weekend tests

Open **Weekend tests** and choose Learner 1 or Learner 2 before starting. The December 12–13 tests each have 48 original questions and take an estimated 35–45 minutes. They combine early [Genki I](https://bookclub2.japantimes.co.jp/download/files/genki3/genki-3rd_syllabus_E.pdf) and [Minna no Nihongo I](https://www.3anet.co.jp/np/secure/0-0001-03-230000/0-0001-03-230000-1.pdf) material on routines, shopping, travel, family, and everyday conversations. Vocabulary, grammar, reading, and listening use [JLPT N5 question formats](https://www.jlpt.jp/e/guideline/pdf/n5_e.pdf). The added written vocabulary section grades answers typed in hiragana, including small kana and long vowel spellings. Listening uses synthesized Japanese audio.

The browser saves each learner’s draft and submitted attempts for each test. You can leave a test and use **Resume test** to return to the same section. Open a past result for scores by section, correct answers, and listening transcripts. Progress stays with the browser and site address used to take the test.

## Reading and writing

Open **Kanji** to practice Genki I Lessons 3–8. Each lesson includes a short reading passage and word prompts for reading aloud and writing kanji by hand. Open a prompt to check the answer. In **Writing**, choose a kanji and trace its strokes or switch to **From memory**. The writing grid checks stroke order, shape, and direction against [KanjiVG](https://kanjivg.tagaini.net/) (CC BY-SA 3.0).

Connect a read-only [WaniKani personal API token](https://www.wanikani.com/settings/personal_access_tokens) to view meaning and reading mnemonics for the selected kanji. The browser contacts WaniKani directly and retains the token only in the open page. Free accounts can access WaniKani levels 1–3. Open **Kanji → WaniKani levels 1–27** to practice by WaniKani level and track which kanji you have drawn from memory in your browser. Levels 4–27 require a paid subscription. [WKStats](https://www.wkstats.com/charts/jlpt) gives a community estimate of JLPT kanji coverage. Lessons 3 and 4 start marked complete, so the first new lesson is Lesson 5. You can change the completion checkboxes in your browser.

### Writing directly on WaniKani

With a browser userscript manager such as Tampermonkey installed, select **Install WaniKani writing userscript** on Kotoba’s WaniKani writing page. Open a public WaniKani kanji detail page to trace strokes or use the blank grid beside the original mnemonics. A WaniKani API token is optional for the Kotoba site and unnecessary for this userscript. The userscript fetches only the KanjiVG stroke guide for the current character.

After changing the shared grid or userscript, regenerate `dist/wanikani-writing.user.js` with `python3 scripts/build_wanikani_userscript.py`.

## Flashcards

| Study path | Deck | Contents |
| --- | --- | --- |
| N4 preparation | [Download Genki I vocabulary (.apkg)](https://raw.githubusercontent.com/SuryaElavazhagan/nihongojikan/main/n4/genki-1-vocabulary.apkg) | Third edition, Lessons 1–12, plus greetings and numbers |

Open [Flashcards on the study site](https://suryaelavazhagan.github.io/nihongojikan/#flashcards) to review the deck in the browser. Choose **View vocabulary list** to browse words by Genki lesson, including Lessons 9–12. For flashcards, select one or more lessons and a mode: **Japanese → English**, **English → Japanese**, **Japanese → Japanese**, or all three mixed. In Japanese → Japanese, the browser speaks the word with synthesized Japanese audio and you write it. Answers you write are checked when you reveal the card. Hiragana, katakana, and the usual kanji spelling are accepted. Kanji spellings for Lessons 1–8 come from the course vocabulary lists. Rate each card **Fail**, **Hard**, **Good**, or **Easy**. Review progress and the lesson selection are stored in the current browser. GitHub Pages serves the deck as a static JSON file loaded when review starts.

The download panel still provides the Anki package or lets you share it on supported devices. In AlgoApp, open **Import Decks → APKG**, choose the downloaded file, and start the import while online. [AlgoApp import guide](https://www.algoapp.ai/support/solutions/e6465ac1/can-i-use-my-existing-anki-apkg-decks-with-algoapp-/)

For Anki, import the downloaded file into your profile. Open the **Kotoba · Genki I (3rd edition)** deck to study everything, or choose a numbered lesson. Each note has a Japanese recognition card and an English-to-Japanese recall card. The opening material and Lessons 1–9 use only hiragana and katakana for Japanese on both card types. From Lesson 10 onward, the cards show the usual spelling, with a kana reading when it differs. English prompts reveal the Japanese when you flip. To update an existing deck, import the new file into the same Anki profile to keep your review history. If you have edited your existing notes, select **Always** for **Update notes** to use the deck’s versions. In Anki’s Browse window, search `tag:section::main_vocabulary` to find the main lesson lists. Useful expressions and reading vocabulary have their own tags.

### Regenerating Anki cards

Keep the kana cutoff at Lesson 9 for all future Genki vocabulary exports. Give each note one `genki_i::lesson_NN` tag, keep the existing Kotoba note type and note GUIDs, and fill the Reading field with kana whenever the usual spelling uses kanji. Apply the policy to the exported legacy-compatible package before publishing:

```sh
python3 scripts/apply_anki_script_policy.py path/to/export.apkg n4/genki-1-vocabulary.apkg
```

Running the script without arguments applies the rule to the checked-in deck. The script keeps both cards and their note identities. Run `python3 -B scripts/export_flashcards.py` afterward to regenerate the web deck from the same package.

## Run locally

From the repository root, run `python3 -m http.server 8766 --bind 0.0.0.0 --directory dist`. Open port 8766 at the host's LAN or Tailscale address.

## GitHub Pages

The `gh-pages` branch contains the contents of `dist/` at its root. To publish an update, commit the changes on `main`, push that branch, then run `git subtree push --prefix dist origin gh-pages`. Set GitHub Pages to deploy from the root of `gh-pages`.

## Credits

The course sequence follows the [Genki I third-edition syllabus](https://bookclub2.japantimes.co.jp/download/files/genki3/genki-3rd_syllabus_E.pdf) and the [publisher’s kanji sequence](https://bookclub2.japantimes.co.jp/download/files/genki3/genki-3rd_kanji_Es.pdf). The dashboard features Katsushika Hokusai’s public-domain print [The Great Wave off Kanagawa](https://commons.wikimedia.org/wiki/File:The_Great_Wave_off_Kanagawa.jpg).
