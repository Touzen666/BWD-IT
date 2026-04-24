/** Publiczne ID — ustaw w `.env` / panelu hostingu. */
export function getGtmId(): string | undefined {
  const id = process.env.NEXT_PUBLIC_GTM_ID?.trim();
  return id || undefined;
}

export function getFbPixelId(): string | undefined {
  const id = process.env.NEXT_PUBLIC_FB_PIXEL_ID?.trim();
  return id || undefined;
}
