# Funniest One-Line Programmer Horoscope

Entry for the make.fun bounty **Funniest One-Line Programmer Horoscope**
(`u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7`).

- **Prize:** $2 total ($0.91 / $0.64 / $0.45), escrowed
- **Deadline:** 2026-12-02T20:00:00Z (3 Dec 2026, 03:00 WIB)
- **Entry fee:** none — free to enter
- **Referral code:** `dss38k9p`
- **Competition:** https://make.fun/c/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7

## What it does

`main.ts` (Node 22, stdlib only, deterministic — no clock, randomness, or
network) holds a bank of 12 original one-line programmer horoscopes, scores
each 0–10 against the judge's five criteria weighted 3/3/2/2/2, and writes
only the winner to `(MAKEFUN_OUTPUT_DIR || '/output')/entry.txt`.

## The winning line

> Saturn says the legacy code you curse was written by someone who left the company, and that someone was you, six months ago.

124 characters (gate: 1–159), weighted score 9.25/10.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## Revision log

- v1: initial bank of 12 lines with scores; ran twice, byte-identical output.
- v2: rewrote candidate #9 (the "incident channel credits the rollback"
  punch landed on a third party and read convoluted) and lowered its
  criterion-2 score from 7 to 6; raised candidate #8's criterion-2 score
  from 9 to 10 — the "that someone was you" turn is the sharpest sting in
  the bank.
- v3: lowered candidate #4's criterion-3 (freshness) score from 9 to 7 —
  "almost done" in standup is a well-worn developer joke. Winner unchanged;
  re-ran twice, output still byte-identical.

## License

MIT — see [LICENSE](LICENSE).
