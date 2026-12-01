# The Solana One-Liner Open — entry

Competition: `u-hamsyh-the-solana-one-liner-open-d06f1b73` — "The Solana
One-Liner Open". Pot $2, top 5 paid (#1 $1.00 / #2 $0.40 / #3 $0.30 /
#4 $0.20 / #5 $0.10). Deadline Tue 1 Dec 21:40 WIB (2026-12-01T14:40:00Z).
Round-1 blind cutoff 2026-12-01T06:38:57Z (13:38 WIB).

## The line

> Read one article for two cents on Solana. No subscription, no sign-up, just the story.

86 chars (gate 1–200), pure ASCII, valid UTF-8, no trailing newline.

## Why this line

Scored 25/25 on the brief's five criteria across 36 candidates (see
`../candidates.md`). The pay-per-article use is only possible because
Solana's fees are sub-cent — a real edge card rails cannot copy (a
30-cent card fee on a 2-cent article). Zero collision with the visible
field: no other line mentions articles, reading, or subscriptions, and
the saturated "money at the speed of a text message" lane (~12 variants)
is avoided entirely. Beats the bar — lufiaq's 160-char remittance line
(23/25) — on repeatability (86 vs 160 chars) while tying it on the other
four criteria.

## Build

`main.ts` (Node 24) writes the line to `/output/entry.txt`. No network,
no dependencies, deterministic: two runs produce byte-identical output.

## Verification

Local verification (Node v24.22.1, two runs): `/output/entry.txt` is
86 chars / 86 bytes, 1 line, valid UTF-8, pure ASCII, no trailing
newline — inside the 1–200 gate. Both runs produce byte-identical
output, sha256 `a3e1790465f5924917a45b5243429584d69d4fbd2f2d558e1515d5b921b255c5`.
(The `MODULE_TYPELESS_PACKAGE_JSON` warning on both runs is harmless.)
