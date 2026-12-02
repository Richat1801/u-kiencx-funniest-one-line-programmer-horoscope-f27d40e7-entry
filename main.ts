// Funniest One-Line Programmer Horoscope — make.fun bounty
// u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7
// Deterministic, Node 22 stdlib only: no clock, no randomness, no network.
// Writes the highest-scoring original horoscope line to entry.txt.
//
// Scoring: each candidate is scored 0-10 against the judge's five criteria,
// weighted 3 / 3 / 2 / 2 / 2:
//   1. one-line horoscope for a programmer, star-sign/forecast framing, coding at centre (x3)
//   2. makes a working developer laugh out loud — surprise, sharp turn, stinging truth (x3)
//   3. fresh — avoids stock phrases and stock bug jokes (x2)
//   4. horoscope voice — second person, forecast about the days ahead, one line (x2)
//   5. real developer life — standups, deploys, code review, on-call pages (x2)
//
// Revision log (in-session):
//   v1: initial bank of 12 lines with scores; ran twice, byte-identical output.
//   v2: revised candidate #9 — the original ("the incident channel will credit
//   the rollback") was convoluted and its punch landed on a third party, so it
//   scored lower on criterion 2; rewrote it as "the stars predict your hotfix
//   will work perfectly, and the only witness will be the error log you cleared"
//   and lowered its criterion-2 score from 7 to 6. Also raised candidate #8's
//   criterion-2 score from 9 to 10: the "that someone was you" turn is the
//   sharpest sting in the bank and the most likely laugh-out-loud moment.
//   v3: lowered candidate #4's criterion-3 (freshness) score from 9 to 7:
//   "almost done" in standup is a well-worn developer joke, so it is less
//   fresh than first scored. Winner unchanged; re-ran twice after the
//   revision; output still byte-identical.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

interface Candidate {
  text: string;
  // Scores 0-10 for criteria 1..5, in order.
  scores: [number, number, number, number, number];
}

const WEIGHTS = [3, 3, 2, 2, 2];

const CANDIDATES: Candidate[] = [
  {
    text: "The stars say your Friday deploy will pass every test, then fail in production at 4:59 p.m. for a reason no one can reproduce.",
    scores: [9, 8, 8, 9, 9],
  },
  {
    text: "Venus enters your code review this week: a stranger will approve your pull request in seconds and leave a comment that haunts you for days.",
    scores: [9, 7, 8, 9, 9],
  },
  {
    text: "Your horoscope warns the on-call pager will stay silent all week, right up until the one night you finally sleep through your alarm.",
    scores: [9, 7, 8, 9, 9],
  },
  {
    text: "Jupiter aligns with your standup: you will say 'almost done' with total confidence about a task you have not actually started.",
    scores: [9, 8, 7, 9, 10],
  },
  {
    text: "The moon advises you to refactor nothing today, because the function you hate is the only one holding the whole service together.",
    scores: [9, 8, 9, 9, 9],
  },
  {
    text: "Mars enters your sprint: a ticket marked 'quick fix' will outlive three standups, two retros, and one very patient product manager.",
    scores: [9, 8, 9, 9, 10],
  },
  {
    text: "This week a senior engineer will call your code 'interesting' in review, and you will spend the weekend deciding what that meant.",
    scores: [8, 8, 9, 9, 10],
  },
  {
    text: "Saturn says the legacy code you curse was written by someone who left the company, and that someone was you, six months ago.",
    scores: [9, 10, 9, 9, 9],
  },
  {
    text: "The stars predict your hotfix will work perfectly, and the only witness will be the error log you cleared.",
    scores: [9, 6, 8, 9, 8],
  },
  {
    text: "Your sign promises a quiet on-call week, which is exactly what the pager says right before it ruins your anniversary dinner.",
    scores: [9, 8, 8, 9, 9],
  },
  {
    text: "Mercury warns that the bug you cannot find is in the file you already checked twice, on the line you skipped because it looked fine.",
    scores: [9, 8, 8, 9, 9],
  },
  {
    text: "This week your deploy will succeed on the first try, and you will distrust it so deeply you will check the logs until you find a problem.",
    scores: [9, 8, 9, 9, 9],
  },
];

function weightedScore(c: Candidate): number {
  let total = 0;
  let weightSum = 0;
  for (let i = 0; i < 5; i++) {
    total += c.scores[i] * WEIGHTS[i];
    weightSum += WEIGHTS[i];
  }
  return total / weightSum;
}

function main(): void {
  // Gate: every candidate must be 1-159 characters, single line, non-blank.
  for (const c of CANDIDATES) {
    if (c.text.length < 1 || c.text.length > 159) {
      throw new Error(`candidate out of gate range (${c.text.length} chars): ${c.text}`);
    }
    if (c.text.includes("\n")) {
      throw new Error(`candidate is not one line: ${c.text}`);
    }
  }

  let best: Candidate | null = null;
  let bestScore = -1;
  for (const c of CANDIDATES) {
    const s = weightedScore(c);
    if (s > bestScore) {
      bestScore = s;
      best = c;
    }
  }
  if (best === null) throw new Error("no candidates");

  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), best.text, "utf8");
}

main();
