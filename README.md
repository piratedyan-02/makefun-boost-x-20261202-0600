[![make.fun](https://make.fun/badge/boost-x-daily-20261202-0600.svg)](https://make.fun/bounty/boost-x-daily-20261202-0600)
[![Rank](https://make.fun/badge/boost-x-daily-20261202-0600/piratedyan-02/makefun-boost-x-20261202-0600/rank.svg)](https://make.fun/bounty/boost-x-daily-20261202-0600)
[![Reward](https://make.fun/badge/boost-x-daily-20261202-0600/piratedyan-02/makefun-boost-x-20261202-0600/reward.svg)](https://make.fun/bounty/boost-x-daily-20261202-0600)

# Boost make.fun's Newest Posts on X

Entry for the make.fun bounty **"Boost make.fun's newest posts on X"**
($100, https://make.fun/bounty/boost-x-daily-20261202-0600),
by @piratedyan-02.

Make up to 4 posts of your own on X, each one a quote of, or a direct reply
to, a different one of make.fun's newest posts on x.com/makefunai. The pool is
make.fun's posts from the floor post named on the bounty page on; a post
make.fun makes while entries are open joins it the moment it is made. Each of
your posts carries make.fun (a link or written out) and/or a tag of
@makefunai, and your make.fun play code, in its own words. Score is 2 points
per repost and per quote and 1 point per like, summed over all your posts;
the top 50 share $100.

## Status: posts still needed

`POSTS.json` still holds the placeholder address. Before this entry can be
submitted, the posts must be made from one public X account (not protected),
each quoting or replying directly to a different pool post, and their
addresses put in `POSTS.json` as `{"posts": ["https://x.com/<handle>/status/<id>", ...]}`.
Each make.fun post answered must also be liked from that same X account, and
each of your posts must carry your make.fun play code.
Deadline: 2026-12-03 13:00 WIB.

## The program

`main.ts` (Node 22, standard library only) copies `POSTS.json` from the
repository root to `/output/POSTS.json`. That is all it has to do; the house
reads the posts themselves.

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```
