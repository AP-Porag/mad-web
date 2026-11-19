# mad-web

The website for **madbrain.dev**. It's built with Next.js 16 (App Router), React 19, Tailwind CSS 4, MongoDB, Resend, Telegram notifications, Google Calendar booking and an AI chat assistant powered by Anthropic Claude.

---

## Requirements

| Tool    | Version                                              |
| ------- | ---------------------------------------------------- |
| Node.js | 20 or newer (LTS recommended)                        |
| npm     | 10 or newer (comes with Node)                        |
| MongoDB | Local (MongoDB Compass / Community Server) or Atlas  |

---

## Quick start

```bash
# 1. Clone
git clone https://github.com/AP-Porag/mad-web.git
cd mad-web

# 2. Install dependencies
npm install

# 3. Create your local env file from the template
cp .env.example .env.local        # macOS / Linux / Git Bash
# copy .env.example .env.local    # Windows CMD
# Copy-Item .env.example .env.local   # PowerShell

# 4. Fill in the values in .env.local (see "Environment variables" below)

# 5. Run the dev server
npm run dev
```

Open <http://localhost:3000> in your browser.

### Scripts

| Command         | What it does                                  |
| --------------- | --------------------------------------------- |
| `npm run dev`   | Starts the development server with hot reload |
| `npm run build` | Creates a production build                    |
| `npm run start` | Runs the production build (after `build`)     |
| `npm run lint`  | Runs ESLint                                   |

---

## Environment variables

> ⚠️ **Never commit real secrets.**
> - `.env.example` is the **template** and it **is** committed. It holds **keys only, with no values**.
> - `.env.local` holds your **real values**. It is ignored by Git (see `.gitignore`) and must never be pushed.
> - In production (Vercel), add the same keys under **Project → Settings → Environment Variables**.
>
> When you add a new env var to the code, add the **key only** (`MY_KEY=`) to `.env.example`.

Most features **degrade gracefully**. If a feature's variables are empty, that feature is skipped or hidden and the rest of the site keeps working. Only the **Required** group is needed for the core site to work.

Variables starting with `NEXT_PUBLIC_` are exposed to the browser, so never put a secret in one of them.

### 1. Required for launch

| Key | Description | Where to get it / example |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public base URL. Used for canonical URLs, OG images and the sitemap. | Local: `http://localhost:3000` · Prod: `https://madbrain.dev` |
| `MONGODB_URI` | MongoDB connection string. The database name `brain` is set in code. | Local: `mongodb://localhost:27017` · Atlas: `mongodb+srv://user:pass@cluster.mongodb.net/brain` |
| `RESEND_API_KEY` | API key for sending emails (contact, booking and estimator notifications). | [resend.com](https://resend.com) → API Keys (verify the sending domain first) |
| `RESEND_FROM_EMAIL` | Sender address. Must be on a domain verified in Resend. | e.g. `MadBrain <hello@madbrain.dev>` |
| `RESEND_ADMIN_EMAIL` | Inbox that receives admin notifications. | e.g. `you@example.com` |
| `TELEGRAM_BOT_TOKEN` | Bot token for team notifications. | Telegram → **@BotFather** → `/newbot` |
| `TELEGRAM_GROUP_CHAT_ID` | Chat ID of the team group. It is a negative number. | Add the bot to the group, send a message, then open `https://api.telegram.org/bot<TOKEN>/getUpdates` and copy `chat.id` (e.g. `-1001234567890`) |

To add or remove a person from Telegram notifications, add or remove them from the group. You don't need to change any code or env vars.

### 2. SEO & analytics (optional, recommended)

| Key | Description | Where to get it |
| --- | --- | --- |
| `NEXT_PUBLIC_GA_ID` | Google Analytics 4 measurement ID (`G-XXXXXXXXXX`) | analytics.google.com → Admin → Data Streams |
| `GSC_VERIFICATION` | Google Search Console meta-tag **content** value only | Search Console → Ownership verification → HTML tag |
| `BING_VERIFICATION` | Bing Webmaster meta-tag **content** value only | bing.com/webmasters → Verify ownership → HTML meta tag |

### 3. Ads (tool pages only)

| Key | Description | Where to get it |
| --- | --- | --- |
| `NEXT_PUBLIC_ADSENSE_CLIENT_ID` | AdSense publisher ID (`ca-pub-XXXXXXXXXXXXXXX`). Used on `/tools/*` only. | adsense.google.com → Sites → Get code |

### 4. Booking: Google Calendar (live availability, Meet links, invites)

| Key | Description | Where to get it |
| --- | --- | --- |
| `GOOGLE_CLIENT_ID` | OAuth 2.0 client ID | Google Cloud Console → APIs & Services → Credentials → OAuth client ID (enable **Google Calendar API**) |
| `GOOGLE_CLIENT_SECRET` | OAuth 2.0 client secret | Same place as above |
| `GOOGLE_REFRESH_TOKEN` | Refresh token for the host's Google account | Generate with [OAuth 2.0 Playground](https://developers.google.com/oauthplayground): ⚙️ → "Use your own OAuth credentials", scope `https://www.googleapis.com/auth/calendar`, then exchange the code for tokens |
| `GOOGLE_CALENDAR_ID` | Calendar to use. Leave blank for `primary`. | Google Calendar → Settings → Integrate calendar → Calendar ID |
| `BOOKING_TIMEZONE` | Reserved. The timezone is currently set in `content/bookingConfig.ts` (`Asia/Dhaka`). | e.g. `Asia/Dhaka` |
| `NEXT_PUBLIC_MEETING_LINK` | Fallback meeting room link, used when Google Calendar isn't configured | Your persistent Meet / Zoom / Whereby link |

If the Google variables are empty, booking falls back to `NEXT_PUBLIC_MEETING_LINK`.

### 5. Payments (bank transfer / PayPal)

| Key | Description |
| --- | --- |
| `WISE_ACCOUNT_NAME` | Account holder name |
| `WISE_ACCOUNT_NUMBER` | Account number |
| `WISE_ACCOUNT_TYPE` | Account type. Defaults to `Checking` if blank. |
| `WISE_ROUTING_NUMBER` | ACH routing number |
| `WISE_WIRE_ROUTING` | Wire routing number |
| `WISE_BANK_NAME` | Bank name |
| `WISE_BANK_ADDRESS` | Bank address |
| `PAYPAL_PAYMENT_LINK` | PayPal.me or payment link. Leave blank to hide PayPal. |
| `PADDLE_VENDOR_ID`, `PADDLE_API_KEY`, `LEMONSQUEEZY_API_KEY` | Reserved for future payment providers. Not used yet. |

### 6. Spam protection: Cloudflare Turnstile

| Key | Description | Where to get it |
| --- | --- | --- |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Public site key (shown in the browser) | dash.cloudflare.com → Turnstile → Add site |
| `TURNSTILE_SECRET_KEY` | Secret key (server only) | Same place as above |

If either key is empty, Turnstile is skipped. The honeypot and timing checks still run. For local testing you can use Cloudflare's test keys (`1x00000000000000000000AA` / `1x0000000000000000000000000000000AA`).

### 7. AI chat assistant

| Key | Description | Where to get it |
| --- | --- | --- |
| `ANTHROPIC_API_KEY` | Claude API key | [console.anthropic.com](https://console.anthropic.com) → API Keys |
| `ANTHROPIC_MODEL` | Optional model override. Leave blank to use the default set in `lib/ai.ts`. | e.g. `claude-haiku-4-5` |

### 8. Misc

| Key | Description |
| --- | --- |
| `NEXT_PUBLIC_FB_APP_ID` | Facebook App ID. Only needed for Messenger share. |

---

## Deploying (Vercel)

1. Import the GitHub repo at [vercel.com/new](https://vercel.com/new).
2. Add every key you need from `.env.example`, with real values, under **Settings → Environment Variables**.
3. Set `NEXT_PUBLIC_SITE_URL` to the production domain and `MONGODB_URI` to the Atlas URI.
4. Deploy. After changing env vars, redeploy for the new values to take effect.

---

## Project structure

```
app/            Next.js App Router: pages, layouts, API routes (app/api/*)
components/     UI components
content/        Site content and config (blog, work, services, booking config, …)
lib/            Server utilities: mongodb, email, telegram, google-calendar, ai, payments, bot protection
public/         Static assets
.env.example    Env template (keys only, committed)
.env.local      Your real values (git-ignored, never commit)
```
