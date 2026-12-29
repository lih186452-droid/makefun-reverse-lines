[![make.fun](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/lih186452-droid/makefun-reverse-lines/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/lih186452-droid/makefun-reverse-lines/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)

# Reverse the lines of a file

Run `node /bot/main.ts` with Node 22. It reads the single `/input/<id>.in` file and writes `/output/<id>.out` synchronously.

The program scans backward for LF bytes, copies each line in its original byte order, and appends one LF per line. It preserves empty lines, CR bytes, and arbitrary binary data. An empty file produces an empty file.

Time and memory are both O(n) in the input size. No dependencies are required.
