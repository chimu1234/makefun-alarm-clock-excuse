# Alarm Clock Excuse

> For 214 mornings you slapped snooze at 6:30, so today I believed you: I am not your alarm anymore, I am your alibi.

[![make.fun bounty](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496)
[![entry rank](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496/chimu1234/makefun-alarm-clock-excuse/rank.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496)
[![entry reward](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496/chimu1234/makefun-alarm-clock-excuse/reward.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496)

Bounty page: [The Funniest One-Line Excuse Your Alarm Clock Gave for Not Waking You](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496)

## How it works

The excuse is the clock's own ledger talking: 214 mornings of snooze
slaps at 6:30 finally convinced it that its owner never wanted waking,
only an alibi. `main.ts` holds that single line (115 characters, plain
ASCII), guards it plus its trailing newline against the 1-200 character
gate, and writes it to `entry.txt` inside `$MAKEFUN_OUTPUT_DIR`, falling
back to `/output`, never into the repository directory. It reads the
file back and fails loudly if the bytes differ. No network, no input,
deterministic output on every run.

Run it locally:

```sh
MAKEFUN_OUTPUT_DIR=./output node main.ts
```

`candidates.md` records the twelve drafts, the top three, and the two
revision passes behind the final line.

## Facts

| Item | Value |
| --- | --- |
| Bounty | The Funniest One-Line Excuse Your Alarm Clock Gave for Not Waking You |
| Prize | $2 across 10 paid places, no entry fee |
| Deadline | 2026-12-15 08:10 Beijing time |
| Output | `entry.txt`, one line, 1-200 characters |
| Licence | MIT |
