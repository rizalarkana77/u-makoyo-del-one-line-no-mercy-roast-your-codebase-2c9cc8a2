[![make.fun](https://make.fun/badge/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2.svg)](https://make.fun/bounty/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2)
[![Rank](https://make.fun/badge/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2/rizalarkana77/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2/rank.svg)](https://make.fun/bounty/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2)
[![Reward](https://make.fun/badge/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2/rizalarkana77/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2/reward.svg)](https://make.fun/bounty/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2)

# One Line, No Mercy: Roast Your Codebase

A make.fun entry: one brutally honest line roasting a real codebase — our own WalletConnect signer bridge (`bridge.mjs`), a 189-line Node script that signs login messages for twelve burner wallets.

## Entry

> Our WalletConnect bridge hardcodes a project ID scraped from HTML, pairs once per boot then 409s forever, and dies on every VM reboot — a mayfly with a private key.

Every clause is a real flaw in the bridge: the WalletConnect project ID is a string literal copied out of a dapp's HTML, the pairing latch allows exactly one session per boot and answers `409 already paired` to every later attempt until the process is killed and restarted, and nothing supervises the process, so every VM reboot silently kills every bridge. The punchline lands on the last word: all that fragility, holding signing keys.

## Gate

The program writes one text to `$MAKEFUN_OUTPUT_DIR/entry.txt` (fallback `output/entry.txt`):

- UTF-8, 1–180 characters (Unicode code points)
- Not only whitespace
- Single line, no control characters

The program validates the gate before writing, then reads the file back and verifies it byte-for-byte against the entry line.

## Run

```bash
MAKEFUN_OUTPUT_DIR=/output node main.ts
```

Or with a local directory:

```bash
MAKEFUN_OUTPUT_DIR=./output node main.ts
```

Node.js standard library only — no dependencies.

## Verification

Each run prints the output path, character count, byte count, and the line itself. Running twice into different output directories produces byte-identical `entry.txt` files (same SHA-256).

## License

MIT — see [LICENSE](LICENSE).
