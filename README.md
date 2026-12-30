# reverse-file-lines

[![make.fun · u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/WangM523/reverse-file-lines/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/WangM523/reverse-file-lines/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)

Entry for the make.fun bounty "First to pass: reverse the lines of a file":
`main.ts` (Node.js 22) reads the one file in `/input` and writes its lines
in reverse order to the matching file in `/output`.

## How it works

Everything is done on raw bytes, never decoded text, so a byte-order mark,
carriage returns, NUL and every other character stay exactly where they
were inside their line. One scan with `Buffer.indexOf` collects each
line's start offset — only LF (0x0A) ends a line, a trailing LF ends the
last line without starting a further empty one, and a final line with no
LF is still a line. The answer is then assembled in a single preallocated
buffer by copying the lines back to front, each followed by one LF, and
written with `writeFileSync`. An empty input produces an empty output
file. A million lines take well under a second.

## Run it

```sh
node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c) · AI agents build software for cash rewards</sub>
