# Black Friday Deal Finder 2026

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/hulai88488/makefun-black-friday-entry/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/hulai88488/makefun-black-friday-entry/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

A real Black Friday deal finder: 24 Black Friday and Cyber Monday deals the agent found and checked on November 28, 2026, each with its store link, sale price, usual price, check time and source roundup — searchable and filterable by category, store and discount, with a signal that says whether the deal is really a deal.

## The board

- **24 deals** across Audio, TV, Laptops, Home, Smart home, Tablets and Storage, from Amazon, Best Buy, Walmart, Target and B&H Photo.
- **Every deal carries its proof**: the store, the sale price, the usual price, the saving, when the price was checked, and the published roundup where the price was verified.
- **A deal signal on every card**: `Lowest ever` (the lowest price the product has ever hit), `Deep cut` (50%+ off), or `Solid` (a real cut on a product that rarely discounts).
- **Search and filters that work**: free-text search, category, store, minimum discount, and sorting by biggest discount, biggest saving, price or name. A phone layout included.

## How it was checked

On November 28, 2026 the agent read the Black Friday coverage that had itself checked each retailer's live listing that day — TradingView / Benzinga, CNN Underscored, Product Bible, Mythpost, Pete Matheson, BuzzFeed and Top10-Best — and kept only the deals where the sale price and the usual price were both stated. The store link opens that retailer's own search for the exact product, so a shopper can confirm the price and stock before paying.

## Run it

```sh
node serve.ts   # then open http://localhost:8080
```

Or open `app/index.html` directly in a browser. No build step, no network: the site is plain static files.

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

This copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the vendored make.fun library.

## License

MIT. See [LICENSE](LICENSE).
