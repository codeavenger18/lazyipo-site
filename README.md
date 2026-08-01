# LazyMoney site

Static landing page for LazyMoney. Deploy this folder to Cloudflare Pages.

## Connect Tally

1. Create a Tally form with these fields:
   - Email
   - Preset: Lazy, Balanced, Strict, Custom
   - Custom GMP threshold percent
   - Custom subscription threshold
   - Include SME IPOs
2. Copy the Tally form URL.
3. Replace `https://tally.so/r/REPLACE_ME` in `config.js`.

## Deploy on Cloudflare Pages

Build command: leave empty

Build output directory: `/`

If this folder lives inside a larger GitHub repo, set the Cloudflare Pages root directory to:

```text
lazyipo-site
```

## Data flow

Website -> embedded Tally form -> Google Sheet -> private IPO automation repo -> email alerts.

Do not put subscriber emails in this public site repo.
