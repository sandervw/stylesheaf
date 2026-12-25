# Hosting

**Question.** Where do the site and registry live, with a preview link for every pull request?

**Recommendation.** Cloudflare Workers with static assets, deployed from GitHub Actions. Static requests are free and unlimited, commercial use is not restricted, and each pull request gets its own link.

| | Cloudflare Workers | Vercel Hobby | Netlify Free |
|---|---|---|---|
| Fits the need | Full | Full | Full |
| Cost | Free | Free | Free, about 20 deploys a month |
| Rules out | Nothing needed | Commercial use | Frequent merges |

Sources: [Cloudflare billing](https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/), [previews](https://developers.cloudflare.com/workers/previews/), [Vercel terms](https://vercel.com/terms), [Netlify pricing](https://www.netlify.com/pricing/).
