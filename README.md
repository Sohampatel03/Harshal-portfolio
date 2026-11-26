# Harshal Gunjal — Data & Business Analyst

A responsive portfolio built with Next.js App Router. The site highlights Harshal's analytics experience, skills, projects, education and contact details.

## Run locally

```bash
pnpm install
pnpm dev
```

## Contact form configuration (Resend)

Contact form submissions are sent from the server-side route (`POST /api/contact`) using the official [Resend](https://resend.com) Email API.

1. Create a free account at [resend.com](https://resend.com).
2. In the Resend dashboard, open **API Keys** and create a new API key (with **Sending access**).
3. Copy `.env.example` to `.env.local` and configure these **server-only** environment variables (never prefix secrets with `NEXT_PUBLIC_`):

```env
RESEND_API_KEY=re_your_api_key_here
EMAIL_FROM=onboarding@resend.dev
CLIENT_EMAIL=harshalgunjal16@gmail.com
NEXT_PUBLIC_APP_URL=
```

### Environment variables

- `RESEND_API_KEY`: Server-side Resend API key.
- `EMAIL_FROM`: Sender address verified in Resend. The API automatically wraps it as `Harshal Gunjal Portfolio <EMAIL_FROM>`.
- `CLIENT_EMAIL`: Recipient address (Harshal's Gmail) that receives contact form messages. Visitor emails are attached via `Reply-To`.
- `NEXT_PUBLIC_APP_URL`: Optional site origin for canonical Open Graph, `robots.txt` and `sitemap.xml` URLs when hosting outside Vercel.

The form returns a `503` unavailable state until `RESEND_API_KEY`, `EMAIL_FROM`, and `CLIENT_EMAIL` are all configured.

### Sender domain & testing limitations

- You **cannot** use an unverified personal `@gmail.com` address as `EMAIL_FROM` in Resend — Resend only permits sending from `onboarding@resend.dev` (testing) or a domain you own and verify via DNS (DKIM/SPF).
- **Initial testing (`onboarding@resend.dev`)**: Resend's default onboarding sender is restricted to sending emails **only to the email address registered on your Resend account**. It is intended for testing, not final production configuration.
- **Production**: To send reliably in production without test-mode restrictions (or from a branded sender like `contact@yourdomain.com`), add and verify a custom domain in the Resend dashboard and update `EMAIL_FROM` to an address on that verified domain. Note that `CLIENT_EMAIL` (the recipient) can always be a personal Gmail address.

## Vercel deployment

1. Import the repository in [Vercel](https://vercel.com) (it detects Next.js and `pnpm` automatically).
2. Open **Project Settings → Environment Variables** and add:
   - `RESEND_API_KEY`
   - `EMAIL_FROM`
   - `CLIENT_EMAIL`
   - *(Optional)* `NEXT_PUBLIC_APP_URL` if using a custom domain and you want to override `VERCEL_URL`
3. Select the target environments (**Production**, **Preview**, and optionally **Development**) and save.
4. Trigger a redeploy so the new environment variables take effect.

To build and run locally in production mode:

```bash
pnpm build
pnpm start
```
