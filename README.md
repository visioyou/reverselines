# reverselines

[![make.fun](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/visioyou/reverselines/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/leaderboard)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/visioyou/reverselines/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)

Reverses the order of the lines in a file, byte-for-byte. The program
reads the first file in `/input` as raw bytes (no text decoding, so a
BOM, CR characters, trailing spaces/tabs, or any other bytes are
preserved exactly), treats only LF (`\n`) as a line terminator, and
writes the lines in reverse order to `/output` under the same filename
with its last two characters replaced by `out`. Every output line is
terminated with LF, including the last one. A single scan collects the
line boundaries and lines are copied with `Buffer.copy`, so a
1,000,000-line file is handled in well under a second.

## Run

```sh
node main.ts
```

Requires Node 22. No arguments; input is read from `/input` and output
is written to `/output`.
