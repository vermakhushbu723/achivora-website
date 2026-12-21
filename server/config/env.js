import dotenv from 'dotenv';

dotenv.config();

/**
 * Every tunable in one place, with defaults that let `npm run dev` work on a
 * fresh clone. Anything secret belongs in `.env`, which is git-ignored.
 */
export const env = {
  port: Number(process.env.PORT ?? 5000),
  mongoUri:
    process.env.MONGODB_URI ??
    'mongodb+srv://tbswebtechnology:Khushbu%40123@cluster0.5aecd.mongodb.net/',
  dbName: process.env.MONGODB_DB ?? 'achivora',

  /* Admin sign-in. Change these before this ever leaves a laptop. */
  adminEmail: process.env.ADMIN_EMAIL ?? 'admin@achivora.com',
  adminPassword: process.env.ADMIN_PASSWORD ?? 'achivora@admin',
  jwtSecret: process.env.JWT_SECRET ?? 'achivora-dev-secret-change-me',
  jwtExpiry: process.env.JWT_EXPIRY ?? '7d',

  /* The Vite dev server; the API is same-origin in production. */
  corsOrigins: (process.env.CORS_ORIGINS ?? 'http://localhost:3000,http://localhost:4173')
    .split(',')
    .map((o) => o.trim()),

  /* WhatsApp alerts for new submissions. See server/services/whatsapp.js
     for what each provider needs. */
  whatsapp: {
    enabled: (process.env.WHATSAPP_ENABLED ?? 'true') !== 'false',
    // One or more recipients, comma-separated. Every new submission is sent
    // to all of them.
    to: (process.env.WHATSAPP_TO ?? '+919026170655,+918447049584')
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean),
    provider: process.env.WHATSAPP_PROVIDER ?? 'callmebot',

    // CallMeBot needs a separate key per recipient; list the keys in the same
    // order as WHATSAPP_TO. The single-key var is kept as a fallback for the
    // first recipient.
    callmebotKeys: (process.env.WHATSAPP_CALLMEBOT_KEYS ?? process.env.WHATSAPP_CALLMEBOT_KEY ?? '')
      .split(',')
      .map((s) => s.trim()),
    callmebotKey: process.env.WHATSAPP_CALLMEBOT_KEY ?? '',

    metaToken: process.env.WHATSAPP_META_TOKEN ?? '',
    metaPhoneId: process.env.WHATSAPP_META_PHONE_ID ?? '',
    // Business-initiated WhatsApp needs an approved template. When this is set,
    // the meta provider sends the template (lead details fill its variables)
    // instead of a free-form text, so alerts deliver outside the 24h window.
    metaTemplate: process.env.WHATSAPP_META_TEMPLATE ?? '',
    metaTemplateLang: process.env.WHATSAPP_META_TEMPLATE_LANG ?? 'en',

    twilioSid: process.env.WHATSAPP_TWILIO_SID ?? '',
    twilioToken: process.env.WHATSAPP_TWILIO_TOKEN ?? '',
    twilioFrom: process.env.WHATSAPP_TWILIO_FROM ?? '',
  },
};
