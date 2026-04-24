export const CONSENT_STORAGE_KEY = "bwd_cookie_consent_v1";
/** Podnieś przy zmianie kategorii / logiki, żeby ponownie pokazać baner. */
export const CONSENT_SCHEMA_VERSION = 1;

export type StoredConsent = {
  schemaVersion: number;
  analytics: boolean;
  marketing: boolean;
  updatedAt: string;
};

export function readStoredConsent(): StoredConsent | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return null;
    const data = JSON.parse(raw) as Partial<StoredConsent>;
    if (data.schemaVersion !== CONSENT_SCHEMA_VERSION) return null;
    if (typeof data.analytics !== "boolean" || typeof data.marketing !== "boolean") return null;
    return {
      schemaVersion: data.schemaVersion,
      analytics: data.analytics,
      marketing: data.marketing,
      updatedAt: typeof data.updatedAt === "string" ? data.updatedAt : new Date().toISOString(),
    };
  } catch {
    return null;
  }
}

export function writeStoredConsent(consent: Omit<StoredConsent, "schemaVersion" | "updatedAt"> & { updatedAt?: string }) {
  const payload: StoredConsent = {
    schemaVersion: CONSENT_SCHEMA_VERSION,
    analytics: consent.analytics,
    marketing: consent.marketing,
    updatedAt: consent.updatedAt ?? new Date().toISOString(),
  };
  localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(payload));
  return payload;
}

export function clearStoredConsent() {
  localStorage.removeItem(CONSENT_STORAGE_KEY);
}
