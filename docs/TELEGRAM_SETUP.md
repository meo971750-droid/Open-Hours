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
2. Open the health check endpoint in your browser (never prints any secret values, only booleans):
   ```text
   https://openhoursstudio.digital/api/enquiry?check=1
   ```
   Expected response:
   ```json
   {"ok":true,"env":{"token":true,"chatId":true,"threadId":false},"runtime":"node","version":"1"}
   ```
   (`threadId` is `true` only if `TELEGRAM_THREAD_ID` is set to a positive integer.)
3. Submit a real enquiry using any form on your live deployed site and verify it arrives in Telegram.
4. You can also test directly with `curl` from a terminal (replace `YOUR_LIVE_DOMAIN` if testing a preview deployment):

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

## 5. Troubleshooting

Check the browser DevTools Console for `[enquiry] <status> <error> <field> <detail>` (note: the AI Studio preview and local `vite` dev server do not run Vercel functions—always verify on the live Vercel deployment):

| HTTP Status | Error Code | Likely Cause | Fix |
| --- | --- | --- | --- |
| `405` | `method_not_allowed` | Request used `GET` or another non-`POST` method without `?check=1` (normal when visiting `/api/enquiry` directly in a browser). | Submit via `POST`, or open `/api/enquiry?check=1` for the health check. |
| `403` | `origin_not_allowed` | Missing `Origin`/`Referer` header on `POST`, or submitting from a custom/preview domain not in the allowed host list. | Ensure requests come from `openhoursstudio.digital`, `www.openhoursstudio.digital`, or your `*.vercel.app` deployment host, or add the hostname to `ALLOWED_ORIGINS` in Vercel. |
| `400` | `validation` | Invalid request body, missing `consent`, invalid `email` format, or both `name` and `email` missing (check the `field` key). | Ensure `consent` is `true`, at least `name` or `email` is provided, and any `email` has a valid format. |
| `429` | `rate_limited` | More than 5 `POST` submissions from the same IP in 10 minutes (or 60/hour globally, or 30/10m for `?check=1`). | Wait 10 minutes before testing again from the same network. |
| `503` | `missing_env` | `TELEGRAM_BOT_TOKEN` and/or `TELEGRAM_CHAT_ID` missing or empty in Vercel (check the `missing` array). | Add the listed variables in Vercel **Settings → Environment Variables** for Production & Preview and **Redeploy**. |
| `502` | `delivery_failed` | Telegram rejected the request (check `detail`: e.g. `Unauthorized` = bad/revoked token; `Bad Request: chat not found` = wrong chat ID or bot not started/added to group). | Verify `TELEGRAM_BOT_TOKEN` with `@BotFather`, start the bot or add it to the group, verify `TELEGRAM_CHAT_ID`, remove any quotes, and redeploy. |
| `404` / `200` | `non_json_response` | Testing in AI Studio preview / local `vite`, or `/api/enquiry` returned HTML instead of running the serverless function. | Test on your deployed Vercel URL and verify `/api/enquiry?check=1` returns JSON. |
| `0` | `network_error` | Request timed out (12s), blocked offline, or browser extension/network failure. | Check internet connection / ad-blocker and retry. |

## 6. Security Warning

If your `TELEGRAM_BOT_TOKEN` is ever accidentally pasted into code, logs, screenshots, or chat, immediately message **@BotFather**, send `/revoke`, select your bot to invalidate the old token, and update `TELEGRAM_BOT_TOKEN` in Vercel with the new token.
