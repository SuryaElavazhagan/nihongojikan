# Nihongojikan

Kotoba is a Japanese study desk for an N5 learner working toward N4. It follows the first six lessons of Genki I with original grammar notes, particle drills, sentence-building exercises, and vocabulary recall.

Each lesson test draws 15 written questions from a separate assessment bank. Learners fill multi-particle gaps, transform sentences, and interpret vocabulary in context. Retakes prioritize unseen items for that level. Written responses accept kanji, kana, and romaji via the bundled MIT-licensed WanaKana library. Passing takes 12 correct answers overall and at least three of five in each skill. Later tests include material from earlier lessons. The browser saves unfinished sessions, practice counts and best scores per skill, test attempts, and mistakes in local storage. On any lesson page, use **Retake test** for a new attempt or **Clear this level** to reset that lesson. Each site address has its own browser-local progress.

## Run locally

From the repository root, run `python3 -m http.server 8766 --bind 0.0.0.0 --directory dist`. Open port 8766 at the host's LAN or Tailscale address.

## GitHub Pages

The `gh-pages` branch contains the contents of `dist/` at its root. To publish an update, commit the changes on `main`, push that branch, then run `git subtree push --prefix dist origin gh-pages`. Set GitHub Pages to deploy from the root of `gh-pages`.

## Credits

The course sequence follows [Genki I](https://genki3.japantimes.co.jp/en/intro/). The dashboard features Katsushika Hokusai’s public-domain print [The Great Wave off Kanagawa](https://commons.wikimedia.org/wiki/File:The_Great_Wave_off_Kanagawa.jpg).
