/// <reference types="vite/client" />

/**
 * Central runtime configuration.
 *
 * To change the WhatsApp number WITHOUT touching code:
 *  1. Go to Vercel Dashboard → Your Project → Settings → Environment Variables
 *  2. Set  VITE_WHATSAPP_NUMBER = 254xxxxxxxxx  (no + or spaces)
 *  3. Click Save → then Redeploy (takes ~30 seconds)
 *
 * The fallback value below is used during local development.
 */

export const WHATSAPP_NUMBER: string =
  (import.meta.env.VITE_WHATSAPP_NUMBER as string) || '254135359244';

/** Convenience helper — returns a full wa.me URL with an optional pre-filled message */
export const waLink = (message = ''): string =>
  `https://wa.me/${WHATSAPP_NUMBER}${message ? `?text=${encodeURIComponent(message)}` : ''}`;

