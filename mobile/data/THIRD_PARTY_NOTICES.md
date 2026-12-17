# Third-party data notices

## AnimCJK kana stroke data

The normalized median paths in `kana-tracing.ts` are adapted from the Hiragana
SVG files in [AnimCJK](https://github.com/parsimonhi/animCJK).

- Copyright: AnimCJK 2016-2026 FM-SH
- Source files: `svgsJaKana/12354.svg`, `12356.svg`, `12358.svg`, `12360.svg`,
  `12362.svg` (vowels あ い う え お), `12363.svg`, `12365.svg`, `12367.svg`,
  `12369.svg`, `12371.svg` (K-row か き く け こ), and `12373.svg`, `12375.svg`,
  `12377.svg`, `12379.svg`, `12381.svg` (S-row さ し す せ そ)
- License: GNU Lesser General Public License, version 3 or later
- Local license copy: `ANIMCJK_LGPL.txt`

Kokoro stores only the ordered median points needed for the tracing interaction.
The coordinates remain in AnimCJK's original 1024 by 1024 view box.
