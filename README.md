# Ta Bat — The Ekasi Intellectual

Single-page site for Ta Bat: music previews, Yoco checkout, gated downloads, Room 27 storytelling, and The Spaza store.

## Stack

- Next.js 15 (App Router) + TypeScript + Tailwind CSS v4
- Yoco Checkout API + webhook verification
- Upstash Redis (Vercel KV) for order state
- Vercel Blob for production assets

## Quick start

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment variables

| Variable | Description |
|----------|-------------|
| `YOCO_SECRET_KEY` | `sk_test_...` or `sk_live_...` |
| `YOCO_WEBHOOK_SECRET` | `whsec_...` from Yoco Business Portal |
| `NEXT_PUBLIC_SITE_URL` | e.g. `http://localhost:3000` or production URL |
| `KV_REST_API_URL` / `KV_REST_API_TOKEN` | Upstash Redis (optional locally — uses in-memory store) |
| `BLOB_MA_BRRR_URL` etc. | Vercel Blob URLs for full tracks and Room 27 PDF after upload |

## Asset upload (Vercel Blob)

1. Create a Blob store in the Vercel dashboard.
2. Upload cover art, 30s preview clips, and full tracks.
3. Paste public preview/cover URLs into `data/releases.ts`.
4. Set `BLOB_*_URL` env vars for full-track fulfillment paths.

**Important:** Preview clips must be separate ~30s files (already in `public/previews/` for local dev). Never trim full files client-side.

## Yoco webhook

Register in Yoco Business Portal → Selling Online → Payment Gateway → Webhooks:

- URL: `https://<your-domain>/api/webhooks/yoco`
- Events: `payment.succeeded`, `payment.failed`

Do **not** treat arrival at `/order/[id]` as proof of payment — only the webhook marks orders paid.

## Local dev without Yoco

Orders fall back to in-memory KV. Checkout requires `YOCO_SECRET_KEY` to call Yoco's API.

## Scripts

- `npm run dev` — development server
- `npm run build` — production build
- `npm run verify:tailwind` — confirm Tailwind utilities compile

## Fast follow

- Browser upload via `@vercel/blob/client` + `handleUpload` route for admin uploads without redeploy
- Resend integration for contact form
