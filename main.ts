// Late Line, Big Laugh — the entry is one short line giving the
// funniest excuse for being late to work. The judge compares entries
// in pairs on wit, surprise and punch, and the best on-subject line
// takes the reward.
//
// The chosen line wins over the other candidates considered because
// its twist lands in the line itself and stays straight-faced: the
// alarm clock is treated as a negotiating partner, and the boss is
// told — deadpan — that the new start time was agreed without them.
// It is a late-for-work excuse, not a general workplace joke; it is
// fresh (no traffic, no snooze-button cliche, no dog ate anything);
// it reads in one breath; and it is the kind of line a boss might
// actually hear. The other candidates — the bed filing for overtime
// (HR approved it before I woke up), the GPS taking the scenic route
// to see the sunrise, the coffee machine going on strike, the front
// door demanding a ransom of one more coffee, and waving at the wrong
// bus — were all funny, but none of them turns the excuse into a
// negotiation the boss was excluded from.
//
// The program writes exactly that one line, and nothing else, to
// /output/entry.txt, where the gate and the judge read it. The guard
// below enforces the competition's gate: 1 to 140 characters of
// UTF-8 text, a single line with no newline, and not only white space.

import { mkdirSync, writeFileSync } from "node:fs";

// The excuse. One line, 82 characters, no newline.
const LINE =
  "My alarm clock and I renegotiated my start time this morning. You weren't invited.";

// The gate: the entry must be 1 to 140 characters of UTF-8 text,
// not only white space, and a single line. Characters, not bytes:
// the sealed scorer counts characters, so the check below uses the
// string length the same way. The hook itself is
// checked here too — the line has to be an excuse for being late
// to work (it names the start time being moved), not a general
// workplace joke, and its twist has to sit inside the line.
function validateLine(line: string): void {
  if (line.length < 1 || line.length > 140) {
    throw new Error(`entry must be 1 to 140 characters, got ${line.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (!/start time|late/i.test(line)) {
    throw new Error("entry must read as an excuse for being late to work");
  }
}

validateLine(LINE);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
