# Telegram Enquiry Setup Guide

This project uses a Vercel serverless function (`api/enquiry.ts`) to forward website form submissions directly to Telegram without exposing any credentials in the browser bundle.

## 1. Create a Telegram Bot

1. Open Telegram and message **@BotFather**.
2. Send `/newbot`, choose a display name (for example `Open Hours Enquiries`) and a username ending in `bot`.
3. Copy the bot token `@BotFather` gives you. Never commit this token to git or prefix it with `VITE_`.

## 2. Start the Bot and Find Your Chat ID

1. Open your new bot in Telegram and click **Start** (or send `/start`).
   - If you want notifications delivered to a group or topic instead, add the bot to that group and send a message there.
2. In your browser or terminal, request updates from the Telegram Bot API using your bot token (keep the token private):
   ```bash
   curl "https://api.telegram.org/bot<YOUR_BOT_TOKEN>/getUpdates"
   ```
3. Find the `"chat": { "id": ... }` value in the JSON response.
   - For a direct chat with you, it is a positive integer.
   - For a group or supergroup, it is a negative integer (often starting with `-100`).
   - If posting into a forum topic inside a supergroup, also note `message_thread_id` for `TELEGRAM_THREAD_ID`.

## 3. Add Environment Variables in Vercel

In your Vercel project dashboard, go to **Settings → Environment Variables** and add these for **both Production and Preview**:

- `TELEGRAM_BOT_TOKEN` — Your BotFather token
- `TELEGRAM_CHAT_ID` — Your chat or group ID
- `TELEGRAM_THREAD_ID` — *(Optional)* Supergroup topic thread ID
- `ALLOWED_ORIGINS` — *(Optional)* Comma-separated origins, defaults to `https://openhoursstudio.digital,https://www.openhoursstudio.digital` (all `https://*.vercel.app` origins are automatically allowed when `VERCEL_ENV` is not `production`)

## 4. Redeploy & Test Live

1. Trigger a fresh Vercel deployment so the serverless function picks up the new environment variables.
2. Submit a real enquiry using any form on your live deployed site and verify it arrives in Telegram.
3. You can also test directly with `curl` from a terminal (replace `YOUR_LIVE_DOMAIN` if testing a preview deployment):

   ```bash
   curl -i -X POST "https://openhoursstudio.digital/api/enquiry" \
     -H "Content-Type: application/json" \
     -H "Origin: https://openhoursstudio.digital" \
     -d '{
       "formId": "contact-form",
       "formLabel": "Contact form",
       "fields": {
         "name": "Test Enquiry",
         "email": "test@example.com",
         "message": "Testing live Telegram delivery."
       },
       "consent": true,
       "honeypot": "",
       "pagePath": "/"
     }'
   ```

   Expected response: `HTTP 200` with `{"ok":true}`.

## 5. Security Warning

If your `TELEGRAM_BOT_TOKEN` is ever accidentally pasted into code, logs, screenshots, or chat, immediately message **@BotFather**, send `/revoke`, select your bot to invalidate the old token, and update `TELEGRAM_BOT_TOKEN` in Vercel with the new token.
