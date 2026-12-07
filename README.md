# ZERAM Company Website (`zeram.online`)

Production company website for **ZERAM** — practical AI software for business operations — featuring its flagship product **AuditPulse AI**, a call quality auditing platform for BPOs and customer support teams.

Built with Next.js 16 (App Router), strict TypeScript, Tailwind CSS v4, self-hosted Geist fonts, Resend plain-text email delivery, and Upstash Redis shared rate limiting.

## Live website and resources

- [ZERAM](https://www.zeram.online/)
- [AuditPulse AI call quality auditing](https://www.zeram.online/products/auditpulse)
- [Call center QA scorecard template and CSV](https://www.zeram.online/resources/call-center-qa-scorecard)

## Routes

- `/` — Company homepage (hero with illustrative HTML/CSS product preview, AuditPulse AI overview, three-step workflow, practical uses, company section, pilot CTA)
- `/products/auditpulse` — AuditPulse AI product overview, supported workflow & capabilities, fictional audit example, pilot CTA (`Request a free pilot for up to 100 calls.`), and FAQ
- `/about` — Company focus and engineering principles
- `/contact` — Demo, pilot, partnership, and general inquiry form (supports allowlisted `?interest=demo|pilot|partnership|general` prefill)
- `/privacy` — Privacy notice matching the actual implemented site
- `/not-found` — Custom 404 page with links back to Home and AuditPulse AI
- `POST /api/contact` — Server-only validated inquiry endpoint delivering plain-text email via Resend (no website database storage)
- `/robots.txt`, `/sitemap.xml`, `/icon`, `/apple-icon`, `/opengraph-image`, `/twitter-image`, `/products/auditpulse/opengraph-image` — Dynamic metadata, branded wordmark icons, and social previews

## Environment Variables

Copy `.env.example` to `.env.local` for local development and set real values in Vercel project settings for production. **Never expose secrets via `NEXT_PUBLIC_*` variables.**

| Variable | Required | Description |
| --- | --- | --- |
| `SITE_ORIGIN` | Recommended | Canonical HTTPS origin (`https://zeram.online` in production). Used for canonical URLs, Open Graph metadata, HSTS canonical host matching, and same-origin `POST /api/contact` checks. |
| `AUDITPULSE_APP_URL` | Optional | Valid `https://` URL to the separate AuditPulse AI application. When omitted or invalid, all **Open AuditPulse AI** links are hidden safely. |
| `PUBLIC_CONTACT_EMAIL` | Optional | Public business email address shown on `/contact`, `/privacy`, footer, and contact-form fallback error state. Omitted cleanly when absent. |
| `RESEND_API_KEY` | Required for delivery | Server-only Resend API key used by `POST /api/contact`. |
| `CONTACT_FROM_EMAIL` | Required for delivery | Verified Resend sender address (for example `ZERAM Website <no-reply@zeram.online>`). |
| `CONTACT_TO_EMAIL` | Required for delivery | Destination inbox address that receives contact form inquiries. |
| `UPSTASH_REDIS_REST_URL` | Required in production | Upstash Redis REST URL for shared serverless rate limiting (`POST /api/contact` fails closed with `503` in production if absent or unreachable). |
| `UPSTASH_REDIS_REST_TOKEN` | Required in production | Upstash Redis REST token. |

> **Note on `DATABASE_URL`:** The site builds and runs without PostgreSQL. `GET /api/health` reports application liveness. Contact form submissions are delivered through Resend, with Upstash Redis used for rate limiting.

## Local Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Create `.env.local` from `.env.example`:
   ```bash
   cp .env.example .env.local
   ```
   For local development (`npm run dev`), `http://localhost:3000` and `http://127.0.0.1:3000` are explicitly allowed origins for `POST /api/contact`, and an in-memory sliding-window limiter is used only when `NODE_ENV=development` and Upstash variables are unset.
   For local production testing (`npm run build && npm run start`), set `SITE_ORIGIN=http://127.0.0.1:3000` (and Upstash / Resend or mock endpoints) so same-origin validation and rate limiting match production behavior.
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Validate types, linting, and production build:
   ```bash
   npx next typegen
   npm run typecheck
   npm run lint
   npm run build
   ```

## Security Architecture

- **Strict CSP with per-request nonces (`src/proxy.ts`):** Every document response generates a fresh 128-bit Web Crypto nonce and emits `script-src 'self' 'nonce-<nonce>' 'strict-dynamic'` without `unsafe-eval` or blanket `unsafe-inline` in production.
- **Security headers:**
  - `Content-Security-Policy` including `frame-ancestors 'none'`, `object-src 'none'`, `base-uri 'self'`, `form-action 'self'`, `font-src 'self'`
  - `X-Frame-Options: DENY`
  - `X-Content-Type-Options: nosniff`
  - `Referrer-Policy: strict-origin-when-cross-origin`
  - `Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()`
  - `Cross-Origin-Opener-Policy: same-origin`
  - `Strict-Transport-Security: max-age=31536000` (applied **only** on HTTPS requests for the canonical hostname matching `SITE_ORIGIN`, intentionally omitting `includeSubDomains`)
- **Preview indexing protection:** Vercel preview deployments (`VERCEL_ENV=preview`) and non-canonical hosts emit `X-Robots-Tag: noindex, nofollow, noarchive`, `<meta name="robots" content="noindex, nofollow">`, and a `Disallow: /` `/robots.txt`.
- **Same-origin enforcement (`POST /api/contact`):** Validates `Origin` and `Sec-Fetch-Site` against `SITE_ORIGIN` (plus explicit Vercel preview deployment URLs when `VERCEL_URL` is set). Rejects missing, `null`, or foreign origins with `403`. No wildcard CORS is used.
- **Payload bounds & validation:** Rejects non-JSON requests (`415`), enforces an 8,192-byte limit on both `Content-Length` and streamed bytes (`413`), rejects malformed JSON (`400`), validates all fields with strict Zod rules (`.strict()`, length bounds, no CRLF injection, allowlisted `interest`), and silently handles the hidden honeypot without disclosing bot-detection details or returning a false success.
- **Plain-text email & idempotency:** Treats all visitor input strictly as plain text (no HTML email body), locks the email subject and template to application-controlled copy, passes the validated visitor address as `Reply-To`, and sends a scoped `Idempotency-Key` header to Resend so retries do not send duplicate emails.
- **Privacy-preserving logging:** Application logs emit only coarse JSON status tokens (`event`, `status`, `timestamp`). Visitor names, email addresses, company names, message bodies, raw IP addresses, and secrets are never logged.
- **Shared rate limiting:** Enforces both per-client (`5` requests / 15 minutes, keyed by SHA-256 hash of trusted client IP) and global (`60` requests / 15 minutes) sliding-window limits via Upstash Redis. Fails closed (`503`) in production if Upstash is unconfigured or unreachable. Returns `429` with `Retry-After` when exceeded.
- **Zero cookies & trackers:** Serves Geist fonts locally from the application bundle with no third-party analytics, pixels, or cookies.

## Deploying to Vercel

1. Push the repository to your Git provider (GitHub, GitLab, or Bitbucket).
2. Import the repository into Vercel using the default **Next.js** framework preset (`npm run build`).
3. Configure the **Environment Variables** listed above under **Project Settings → Environment Variables**:
   - Set `SITE_ORIGIN=https://zeram.online` for **Production**.
   - Set `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, `CONTACT_TO_EMAIL`, `UPSTASH_REDIS_REST_URL`, and `UPSTASH_REDIS_REST_TOKEN` for **Production** (and optionally separate staging/test values for **Preview**).
   - Add `AUDITPULSE_APP_URL` once the separate AuditPulse AI HTTPS URL is confirmed.
   - Add `PUBLIC_CONTACT_EMAIL` once your public business inbox is live.
4. Deploy. Preview deployments automatically stay out of search engine indexing via `X-Robots-Tag`, meta `robots`, and `robots.txt`.

> **Self-hosted reverse proxy note:** On Vercel, `x-vercel-forwarded-for` and `x-real-ip` are sanitized by the edge network. If deploying outside Vercel behind NGINX, Cloudflare, or another proxy, ensure your proxy strips and overwrites incoming `x-vercel-forwarded-for` and `x-real-ip` headers with the verified remote peer address.

## Connecting `zeram.online`

1. In Vercel, open **Project Settings → Domains** and add `zeram.online` (and optionally `www.zeram.online` redirected with HTTP 308 to `https://zeram.online`).
2. Add the DNS records provided by Vercel at your domain registrar:
   - Apex (`@`): `A` record pointing to Vercel's recommended IP (or `ALIAS`/`ANAME` if supported).
   - Optional `www`: `CNAME` pointing to `cname.vercel-dns.com.` (configured as a redirect to `zeram.online`).
3. Wait for DNS propagation and verify Vercel automatically provisions the TLS certificate for `https://zeram.online`.
4. Confirm `SITE_ORIGIN=https://zeram.online` in Vercel Production environment variables and confirm `https://zeram.online` returns `Strict-Transport-Security: max-age=31536000` (without `includeSubDomains`, so separate subdomains like `app.zeram.online` are unaffected until ready).

## Verifying the Resend Sender Domain

1. Sign in to [Resend](https://resend.com) and add `zeram.online` (or a dedicated sending subdomain such as `mail.zeram.online`) under **Domains**.
2. Add the DNS records Resend provides at your DNS host:
   - **DKIM** (`TXT` records) for cryptographic signing
   - **SPF** (`TXT`/`MX` records on the bounce subdomain)
   - **DMARC** (`TXT` record on `_dmarc.zeram.online`, starting with `v=DMARC1; p=none;` and tightening after monitoring)
3. Click **Verify DNS Records** in Resend and confirm status shows **Verified**.
4. Create a scoped Resend API key with **Sending access** limited to the verified domain.
5. Set in Vercel:
   - `RESEND_API_KEY=<your-resend-api-key>`
   - `CONTACT_FROM_EMAIL=ZERAM Website <no-reply@zeram.online>` (using the verified domain)
   - `CONTACT_TO_EMAIL=<your-monitored-team-inbox>`
6. Submit one real test inquiry on `https://zeram.online/contact` after deployment and confirm receipt, plain-text formatting, subject `[ZERAM Inquiry — ...]`, and `Reply-To` pointing to the submitted test address.

## Configuring Upstash Redis Rate Limiting

1. Create a Redis database in [Upstash](https://upstash.com) in the region closest to your Vercel serverless deployment (TLS/REST enabled by default).
2. Copy **UPSTASH_REDIS_REST_URL** (must start with `https://`) and **UPSTASH_REDIS_REST_TOKEN** from the Upstash database **REST API** panel.
3. Add both variables to Vercel Production environment variables.
4. Default limits defined in `src/lib/rate-limit.ts`:
   - **Per-client:** `5` submissions per `15 m` sliding window (per hashed client IP)
   - **Global:** `60` submissions per `15 m` sliding window across all clients
   - Exceeding either returns `429 Too Many Requests` with an accurate `Retry-After` header.
   - If Upstash credentials are missing or Redis is unreachable in production, `POST /api/contact` fails closed with `503 Service Unavailable`.

## Verification Checklist

Run the automated checks locally against a fresh production build:

```bash
npx next typegen
npm exec tsc -- --noEmit --pretty false
npm run lint
npm run build
```

Then verify:
- All routes return HTTP 200 (`/`, `/products/auditpulse`, `/about`, `/contact`, `/privacy`) and unknown routes return HTTP 404 with custom fallback links.
- Prefill URLs (`/contact?interest=demo`, `/contact?interest=pilot`, `/contact?interest=partnership`, `/contact?interest=general`) select the matching option while unknown values (e.g. `?interest=invalid`) leave the field unselected.
- `AUDITPULSE_APP_URL` hides **Open AuditPulse AI** when unset or non-HTTPS, and renders it with `rel="noopener noreferrer"` when set to a valid `https://` URL.
- `POST /api/contact` rejects foreign/missing origins (`403`), non-JSON (`415`), oversized payloads (`413`), invalid fields (`400`), honeypot fills (`400` without calling Resend), missing config (`503`), rate limit exhaustion (`429` + `Retry-After`), provider failure (`502`), and accepts valid payloads (`200`) with a verified `Idempotency-Key` and plain-text body.
- Response security headers match expectations and production pages load in a headless browser with zero console or CSP violation errors across mobile (`375px`), tablet (`768px`), and desktop (`1280px+`) viewports.
#
