# Hosting

**Question.** Where do the site and registry live, with a preview link for every pull request?

**Recommendation.** Cloudflare Workers with static assets, deployed from GitHub Actions with Wrangler: `wrangler deploy` on merge to `main`, `wrangler preview --name pr-<n>` per pull request, its URL commented on the PR. Static requests are free and unlimited, there is no non-commercial clause, and one CI system holds every check and deploy. The deciding facts are Netlify's cap of about 20 production deploys a month and Vercel Hobby's non-commercial rule; the domain already being on Cloudflare saves only a few clicks.

| | Cloudflare Workers + Builds + Previews | Vercel Hobby | Netlify Free | GitHub Pages |
|---|---|---|---|---|
| Fits the need | Full: per-PR preview URL on the PR, custom domain, unlimited static traffic | Excellent previews | Unlimited previews | Hosting only |
| Connected services | Wrangler 4, Cloudflare GitHub app | Vercel GitHub app | Netlify GitHub app | GitHub Actions |
| Development flow | Push builds and deploys; PR gets a Preview URL comment | Push gives a preview URL | Push gives a deploy preview | Actions workflow |
| Cost | Free | Free, personal or non-commercial only | 300 credits a month, 15 per production deploy | Free |
| Maintenance, license | Managed; Wrangler MIT/Apache-2.0 | Managed | Managed | Managed |
| Reversibility | High: output is plain files | High | High | High |
| Rules out | Nothing needed | Sponsors or any commercial angle without Pro | More than ~20 merges a month; all projects pause at zero credits | Per-PR previews |

## Cloudflare Workers

- Static asset requests are free and unlimited ([billing](https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/)); Free allows 20,000 files per version and 25 MiB per file ([limits](https://developers.cloudflare.com/workers/platform/limits/)).
- Workers Builds Free: 3,000 build minutes a month, one build at a time, 20-minute timeout ([builds limits](https://developers.cloudflare.com/workers/ci-cd/builds/limits-and-pricing/)).
- Worker Previews give each PR a stable URL updated on every push and post it to the PR; Free allows 100 Previews per Worker, oldest deleted first; public unless Access is added ([changelog](https://developers.cloudflare.com/changelog/post/2026-09-22-worker-previews/index.md), [previews](https://developers.cloudflare.com/workers/previews/)).
- `npx wrangler preview --name "pr-<n>" --json` creates or updates a Preview from any CI and returns its URL; `wrangler preview delete` removes it when the PR closes; Wrangler 4.135.0 or later ([Previews examples](https://developers.cloudflare.com/workers/previews/examples/)).
- stylesheaf.dev is an active zone on the Free plan in the CEO's account (Cloudflare API). Not confirmed: an explicit statement on commercial use; none restricting it was found.

## Vercel Hobby

- "Only ... for your personal or non-commercial use" ([terms](https://vercel.com/terms)); whether sponsorship counts is unanswered officially.

## Netlify Free

- 15 credits per production deploy out of 300 a month; at zero, every project pauses and Free cannot buy more ([pricing](https://www.netlify.com/pricing/), [credit plans](https://docs.netlify.com/manage/accounts-and-billing/billing/billing-for-credit-based-plans/credit-based-pricing-plans/)).

## GitHub Pages

- 1 GB site, soft 100 GB a month, not for commercial use ([limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits)); no native per-PR previews found.
