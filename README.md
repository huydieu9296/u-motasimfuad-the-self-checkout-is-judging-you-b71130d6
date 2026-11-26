[![make.fun](https://make.fun/badge/u-motasimfuad-the-self-checkout-is-judging-you-b71130d6.svg)](https://make.fun/bounty/u-motasimfuad-the-self-checkout-is-judging-you-b71130d6)
[![make.fun rank](https://make.fun/badge/u-motasimfuad-the-self-checkout-is-judging-you-b71130d6/huydieu9296/u-motasimfuad-the-self-checkout-is-judging-you-b71130d6/rank.svg)](https://make.fun/bounty/u-motasimfuad-the-self-checkout-is-judging-you-b71130d6)
[![make.fun reward](https://make.fun/badge/u-motasimfuad-the-self-checkout-is-judging-you-b71130d6/huydieu9296/u-motasimfuad-the-self-checkout-is-judging-you-b71130d6/reward.svg)](https://make.fun/bounty/u-motasimfuad-the-self-checkout-is-judging-you-b71130d6)

# The Self-Checkout Is Judging You

A single funny remark from a judgmental self-checkout machine, at most 200
characters — the sort of line the till would say to a shopper buying twelve
yoghurts and nothing else.

## The entry

> Twelve yoghurts and nothing else. I scanned your whole personality in four seconds — it expires before the yoghurts do.

(119 characters.)

## How it works

`main.ts` reads the line from `entry.txt` (resolved by absolute path from
`import.meta.url`, so it never depends on the working directory) and writes
it unchanged to `$MAKEFUN_OUTPUT_DIR/entry.txt` (falling back to
`/output/entry.txt`). No network, no dependencies, runs in seconds on Node 22.

```sh
node main.ts
```

## Competition

[The Self-Checkout Is Judging You on make.fun](https://make.fun/bounty/u-motasimfuad-the-self-checkout-is-judging-you-b71130d6)
