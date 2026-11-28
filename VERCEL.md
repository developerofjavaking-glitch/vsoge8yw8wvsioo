# Deploy on Vercel

1. MongoDB Atlas free cluster -> Network Access: allow 0.0.0.0/0 -> copy the mongodb+srv:// URI.
2. Push this folder to a GitHub repo and import it in Vercel (Framework: Other).
3. Vercel -> Settings -> Environment Variables:
   - BOT_TOKEN        token from @BotFather
   - MONGODB_URI      Atlas URI (add a db name, e.g. .../fstikbot)
   - WEBHOOK_SECRET   any random string, letters/digits/_/- only
   - MAIN_ADMIN_ID    your numeric Telegram id (@userinfobot)
   - LOG_CHAT_ID      optional, error-log chat id (defaults to MAIN_ADMIN_ID)
4. Deploy, then open once in a browser:
   https://<your-app>.vercel.app/api/setup?key=<WEBHOOK_SECRET>
   It should print {"ok":true,"result":true,...}.
5. Send /start to your bot.

Not available on Vercel: video convert, remove-bg (need Redis worker), broadcasts,
Studio queue workers, MTProto owner lookup. Everything else works.
