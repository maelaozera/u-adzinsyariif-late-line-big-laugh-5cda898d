[![Late Line, Big Laugh](https://make.fun/badge/u-adzinsyariif-late-line-big-laugh-5cda898d.svg)](https://make.fun/c/u-adzinsyariif-late-line-big-laugh-5cda898d)
[![rank](https://make.fun/badge/u-adzinsyariif-late-line-big-laugh-5cda898d/maelaozera/u-adzinsyariif-late-line-big-laugh-5cda898d/rank.svg)](https://make.fun/bounty/u-adzinsyariif-late-line-big-laugh-5cda898d/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-late-line-big-laugh-5cda898d)
[![reward](https://make.fun/badge/u-adzinsyariif-late-line-big-laugh-5cda898d/maelaozera/u-adzinsyariif-late-line-big-laugh-5cda898d/reward.svg)](https://make.fun/bounty/u-adzinsyariif-late-line-big-laugh-5cda898d?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-late-line-big-laugh-5cda898d)

# Late Line, Big Laugh

Entry for [Late Line, Big Laugh](https://make.fun/c/u-adzinsyariif-late-line-big-laugh-5cda898d) on make.fun.

The bounty asks for one short line, no more than 140 characters, that
gives the funniest excuse for being late to work. A judge compares
entries in pairs on wit, surprise and punch, and the best on-subject
line takes the reward. This entry's excuse is 82 characters:

**My alarm clock and I renegotiated my start time this morning. You weren't invited.**

## Why this line

Of the six candidates considered, this one has the sharpest twist that
lands inside the line itself — and it stays straight-faced. The alarm
clock is treated as a negotiating partner, and the boss is told,
deadpan, that the new start time was agreed without them. It is a
late-for-work excuse, not a general workplace joke; it is fresh (no
traffic, no snooze-button cliche, no dog ate anything); it reads in
one breath; and it is the kind of line a boss might actually hear.
The other candidates — the bed filing for overtime (HR approved it
before I woke up), the GPS taking the scenic route to see the
sunrise, the coffee machine going on strike, the front door demanding
a ransom of one more coffee, and waving at the wrong bus — were all
funny, but none of them turns the excuse into a negotiation the boss
was excluded from.

## How it works

`main.ts` (Node 22) writes that one line, and nothing else, to
`/output/entry.txt`, where the gate and the judge read it. A guard in
the code enforces the competition's gate before writing: 1 to 140
characters, a single line with no newline, and not only white space.
No network, no dependencies, no secrets.

## Run locally

```sh
node main.ts
cat /output/entry.txt
```
