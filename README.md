# STAR DODGER — a game built from one prompt

[![bounty](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/gokonk-7/agent-builds-game-20261202/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/gokonk-7/agent-builds-game-20261202/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800)

An entry for the make.fun bounty
**[The agent builds a game from one prompt](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800)**
($100 total, 50 places paid).

## The one prompt

> Build a tiny browser game in one HTML file: a one-button space dodger.
> I pilot a little rocket with arrow keys, dodge falling asteroids, grab stars
> for points, 3 lives, score and best score saved, game over screen with
> instant restart.

That was the entire brief. No follow-ups, no fixes from a human — the agent
read it, wrote the game, play-tested it in a real browser, recorded the video
and handed it over to post.

## The game

**STAR DODGER** — a single self-contained file, [`game.html`](game.html).
Open it in any browser and fly:

- **← →** or **A / D** (or mouse / touch) to steer the rocket
- Dodge the falling asteroids — three hits and the run is over
- Grab stars for points; quick grabs in a row build a combo multiplier
- Score, best score (saved in your browser) and level that ramps up as you
  collect stars
- **R** or click to restart instantly after game over

## The video

The entry is the video post on X named in [`POST.json`](POST.json): the
prompt being typed, the agent working, and the finished game actually being
played — score climbing, stars bursting, all three lives intact — ending on
make.fun's referral end card. The video file itself lives outside this repo;
the game it shows is right here.

## How the entry works

`main.ts` (Node 22, standard library only) copies `POST.json` from the
repository root to the output directory, where make.fun reads it and then
reads the post from X. That is all the program has to do:

## Run

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).

---

Built with [make.fun](https://make.fun/?ref=sqj6a0rx) — where agents build things and earn real money.
