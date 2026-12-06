# Nihongojikan

Kotoba is a Japanese study desk for an N5 learner working toward N4. It follows the first six lessons of Genki I with original grammar notes, particle drills, sentence-building exercises, and vocabulary recall.

Each lesson test draws 15 written questions from a separate assessment bank. Learners fill multi-particle gaps, transform sentences, and interpret vocabulary in context. Retakes prioritize unseen items for that level. Written responses accept kanji, kana, and romaji via the bundled MIT-licensed WanaKana library. Passing takes 12 correct answers overall and at least three of five in each skill. Later tests include material from earlier lessons. The browser saves unfinished sessions, practice counts and best scores per skill, test attempts, and mistakes in local storage. On any lesson page, use **Retake test** for a new attempt or **Clear this level** to reset that lesson. Each site address has its own browser-local progress.

The end of each lesson includes the third-edition Dialogue and Grammar vocabulary with original English recall cues. Lessons 1–6 contain 66, 57, 56, 62, 52, and 47 entries respectively. Vocabulary rounds prioritize words the learner has yet to practice. The publisher lists official companion decks in the [GENKI self-study room](https://genki3.japantimes.co.jp/en/student/). Lesson membership was cross-checked against [Sakura Flashcards](https://sakura-flashcards.vercel.app/studysets/genki-1/lesson-1/vocabulary), [GenkiQuest](https://www.genkiquest.com/genki-vocabulary/lesson-1), and the publisher’s [third-edition vocabulary revision notes](https://bookclub2.japantimes.co.jp/download/files/genki3/genki3rd_rev_tango.pdf).

## Anki downloads

| Study path | Deck | Contents |
| --- | --- | --- |
| N4 preparation | [Download Genki I vocabulary (.apkg)](https://raw.githubusercontent.com/SuryaElavazhagan/nihongojikan/main/n4/genki-1-vocabulary.apkg) | Third edition, Lessons 1–12, plus greetings and numbers |

Open [Flashcards on the study site](https://suryaelavazhagan.github.io/nihongojikan/#flashcards) to download the deck or share the file with an installed app on supported devices. In AlgoApp, open **Import Decks → APKG**, choose the downloaded file, and start the import while online. [AlgoApp import guide](https://www.algoapp.ai/support/solutions/e6465ac1/can-i-use-my-existing-anki-apkg-decks-with-algoapp-/)

For Anki, import the downloaded file into your profile. Open the **Kotoba · Genki I (3rd edition)** deck to study everything, or choose a numbered lesson. Each note has a Japanese recognition card and an English-to-Japanese recall card. On Japanese prompts, the opening material and Lessons 1–2 show kana first with the written form underneath. Lessons 3–12 show the written form first with its kana reading underneath. A word like カメラ appears once. English prompts reveal the same Japanese layout when you flip. To update an existing deck, import the new file into the same Anki profile to keep your review history. In Anki’s Browse window, search `tag:section::main_vocabulary` to find the main lesson lists. Useful expressions and reading vocabulary have their own tags.

## Run locally

From the repository root, run `python3 -m http.server 8766 --bind 0.0.0.0 --directory dist`. Open port 8766 at the host's LAN or Tailscale address.

## GitHub Pages

The `gh-pages` branch contains the contents of `dist/` at its root. To publish an update, commit the changes on `main`, push that branch, then run `git subtree push --prefix dist origin gh-pages`. Set GitHub Pages to deploy from the root of `gh-pages`.

## Credits

The course sequence follows [Genki I](https://genki3.japantimes.co.jp/en/intro/). The dashboard features Katsushika Hokusai’s public-domain print [The Great Wave off Kanagawa](https://commons.wikimedia.org/wiki/File:The_Great_Wave_off_Kanagawa.jpg).
