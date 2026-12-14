# Connecting sign-in and AI chat

The static GitHub Pages app does not have a private server or account database. The chat Worker and Supabase project below must be configured by the site owner before sign-in, AI replies, or account-based limits work. The free limits are **10 AI replies per account per UTC day** and **3 attached photos per account per Monday-to-Sunday UTC week**. This prototype does not charge users or include a payment/subscription integration.

## 1. Create a Supabase project

1. Create a Supabase project and keep its database and authentication credentials private.
2. In **Authentication → URL Configuration**, set the site URL to `https://mx03a.github.io/unmuteensai/` and add that same URL to the redirect allow list.
3. In **Authentication → Providers → Email**, configure email sign-in and test the confirmation link.
4. Review Supabase’s current minimum-age, consent, privacy, and regional requirements before enabling accounts for teenagers. Do not collect information from younger users unless the service’s requirements are met.
5. Copy the project URL and the **publishable/anon** key. Never put a Supabase `service_role` key in this website or Worker.

## 2. Create and deploy the Cloudflare Worker

Install Wrangler and sign in to the Cloudflare account that will host the chat API. From the repository root:

```sh
npx wrangler d1 create unmuteens-chat-usage
```

Copy the returned database ID into `wrangler.toml`, replacing `REPLACE_WITH_D1_DATABASE_ID`. Apply the schema and set the Worker configuration:

```sh
npx wrangler d1 migrations apply unmuteens-chat-usage --remote
npx wrangler secret put SUPABASE_URL
npx wrangler secret put SUPABASE_ANON_KEY
npx wrangler secret put ALLOWED_ORIGINS
npx wrangler deploy
```

For `ALLOWED_ORIGINS`, enter exactly `https://mx03a.github.io` (no path or trailing slash). Wrangler's AI, D1, and rate-limit bindings are declared in `wrangler.toml`. The Worker verifies each Supabase access token, keeps per-account usage counters in D1, and uses the Workers AI binding to generate replies. It does not store chat text or photos; attached photos are sent to the vision model for that request and then discarded by this app. A failed AI request releases that request's reply and photo allowance.

Check Cloudflare's current Workers AI and D1 free allocations and configure account spending notifications or limits before inviting visitors. The free allocation can change; do not assume future usage is free or enable paid overages unless you choose to.

Copy the deployed Worker URL (for example, `https://unmuteens-chat.<your-account>.workers.dev`) into `chat-config.js` as `chatApiUrl`. Set `supabaseUrl` and `supabaseAnonKey` to the Supabase project URL and publishable/anon key. These browser config values are public; do not put a private or service-role key there.

## 3. Check the setup

Open the Worker’s `/health` endpoint and confirm it returns `{"ok":true}`. Then deploy the website and test email confirmation, sign-in, chat, the daily reply balance, and the weekly photo balance with a test account. Workers AI free allocations and account limits can change; check Cloudflare’s current pricing and usage limits before sharing the site.

## Privacy notes

- Sign-in is provided by Supabase. Email addresses are held by that project.
- The Worker receives the current conversation history and any attached photo to answer the request. This prototype does not write those message contents or photos to its own database.
- Usage accounting stores a Supabase user ID and daily/weekly counts only. There is no owner/admin route for viewing visitors or their activity.
- Diary and mood histories remain in each browser’s local storage; they are not included in AI requests.
- This is a prototype, not a clinical or emergency service. Provide an appropriate privacy notice and safety review before using it with real users, especially minors.
