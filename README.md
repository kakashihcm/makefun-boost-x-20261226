# Dawn Relay

![make.fun](https://make.fun/badge/boost-x-daily-20261225-2000.svg)
![rank](https://make.fun/badge/boost-x-daily-20261225-2000/kakashihcm/makefun-boost-x-20261226/rank.svg)
![reward](https://make.fun/badge/boost-x-daily-20261225-2000/kakashihcm/makefun-boost-x-20261226/reward.svg)

Entry for the [make.fun Boost X bounty](https://make.fun/bounty/boost-x-daily-20261225-2000).

Dawn Relay is my entry for this round of the daily Boost X contest on
make.fun. I quoted four of make.fun's newest posts on X from my account
[@Loreen2074591](https://x.com/Loreen2074591), liked each original, and
wrote each quote as a question to start a conversation rather than a
plain announcement. Every quote carries my play code
`makefun-rowboat-starfish-macaroni`.

## The four quotes

- https://x.com/Loreen2074591/status/2136828887791476936
- https://x.com/Loreen2074591/status/2136829177991233685
- https://x.com/Loreen2074591/status/2136829484590596607
- https://x.com/Loreen2074591/status/2136829747254673876

## How it works

`POSTS.json` at the repository root lists the four quote addresses above.
`main.ts` (Node 22, standard library only, no network) copies that file
into `/output` unchanged, creating the directory only when it is missing,
so repeated runs write identical bytes.

The house scores only what the quotes gain after this entry is submitted:
one point per like, two per repost and two per quote, summed over all
four posts, with views breaking an exact tie. The top 50 entries share
the $100 pool, paid in USDC on Solana.

## License

MIT — see `LICENSE`.
