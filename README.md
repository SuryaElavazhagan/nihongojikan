# Nihongojikan

Kotoba is a Japanese study desk for an N5 learner working toward N4. It follows the first six lessons of Genki I with original grammar notes, particle drills, sentence-building exercises, and vocabulary recall.

Each lesson test draws 15 written questions from a separate assessment bank. Learners fill multi-particle gaps, transform sentences, and interpret vocabulary in context. Retakes prioritize unseen items for that level. Written responses accept kanji, kana, and romaji via the bundled MIT-licensed WanaKana library. Passing takes 12 correct answers overall and at least three of five in each skill. Later tests include material from earlier lessons. The browser saves unfinished sessions, practice counts and best scores per skill, test attempts, and mistakes in local storage. On any lesson page, use **Retake test** for a new attempt or **Clear this level** to reset that lesson. Each site address has its own browser-local progress.

The end of each lesson includes the third-edition Dialogue and Grammar vocabulary with original English recall cues. Lessons 1–6 contain 66, 57, 56, 62, 52, and 47 entries respectively. Vocabulary rounds prioritize words the learner has yet to practice. The publisher lists official companion decks in the [GENKI self-study room](https://genki3.japantimes.co.jp/en/student/). Lesson membership was cross-checked against [Sakura Flashcards](https://sakura-flashcards.vercel.app/studysets/genki-1/lesson-1/vocabulary), [GenkiQuest](https://www.genkiquest.com/genki-vocabulary/lesson-1), and the publisher’s [third-edition vocabulary revision notes](https://bookclub2.japantimes.co.jp/download/files/genki3/genki3rd_rev_tango.pdf).

## Run locally

From the repository root, run `python3 -m http.server 8766 --bind 0.0.0.0 --directory dist`. Open port 8766 at the host's LAN or Tailscale address.

## GitHub Pages

The `gh-pages` branch contains the contents of `dist/` at its root. To publish an update, commit the changes on `main`, push that branch, then run `git subtree push --prefix dist origin gh-pages`. Set GitHub Pages to deploy from the root of `gh-pages`.

## Credits

The course sequence follows [Genki I](https://genki3.japantimes.co.jp/en/intro/). The dashboard features Katsushika Hokusai’s public-domain print [The Great Wave off Kanagawa](https://commons.wikimedia.org/wiki/File:The_Great_Wave_off_Kanagawa.jpg).
