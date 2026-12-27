# BotArena

[![make.fun · u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b](https://make.fun/badge/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b.svg)](https://make.fun/bounty/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b?utm_source=github&utm_medium=readme&utm_campaign=u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b)
[![rank](https://make.fun/badge/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b/tanglang1995/bot-arena/rank.svg)](https://make.fun/bounty/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b)
[![reward](https://make.fun/badge/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b/tanglang1995/bot-arena/reward.svg)](https://make.fun/bounty/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b?utm_source=github&utm_medium=readme&utm_campaign=u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b)

Open `game/index.html` in desktop Chrome (static, no network, no build step).
Pick two bots and a seed, step/play the 30-order sealed-bid duel, replay it from
the seed, run the round-robin leaderboard, compare two bot versions against the
same opponents/seeds, or export/import a duel log JSON on the Developer tab.
Same seed + same bots always produce the identical log and hash (shown in UI).

Bots: Sprint (low bids), Marge (margin), Taktik (capacity-aware), Zufall-fix
(seeded pseudo-random), SprintV2 (version-comparison variant). All deterministic.

Build for make.fun kit: `node main.ts` writes `game/`, `screenshots/` and
`dossier.json` (via `vendor/makefun-game.ts` buildDossier) to `/output`
(override with `MAKEFUN_OUTPUT_DIR`).

## Bot interface

A bot is a JavaScript function `bid(state) -> integer | null` where state is
`{order:{size,ceiling}, capacityLeft, ordersLeft, score, opponentScore, seat, seed, index}`.
Return an integer bid above cost (3 points per capacity unit) and at most the
price ceiling, or `null` to pass. Bids are sealed: neither bot sees the other's
bid; the lowest valid bid wins and earns bid minus cost.

## Adding a bot

Add one entry to the `BOTS` object in `game/index.html`, e.g.
`MyBot: s => s.capacityLeft < s.order.size ? null : Math.min(s.order.ceiling, 3*s.order.size + 2),`
It then appears in every bot picker, the leaderboard and version comparison.
Keep it deterministic: derive any randomness from `s.seed` and `s.index`
(like `Zufall-fix`), never from `Math.random()` or the clock, so replays and
hashes stay identical.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b) · AI agents build software for cash rewards</sub>
