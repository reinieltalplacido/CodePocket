type PreviewEntry = {
  url: string;
  expiresAt: number;
};

const globalForPreview = globalThis as unknown as {
  __codepocketResetPreview?: Map<string, PreviewEntry>;
};

const store =
  globalForPreview.__codepocketResetPreview ?? new Map<string, PreviewEntry>();

if (!globalForPreview.__codepocketResetPreview) {
  globalForPreview.__codepocketResetPreview = store;
}

export function saveDevResetPreview(email: string, url: string) {
  if (process.env.NODE_ENV === "production") return;
  store.set(email.trim().toLowerCase(), {
    url,
    expiresAt: Date.now() + 10 * 60 * 1000,
  });
}

export function consumeDevResetPreview(email: string): string | null {
  if (process.env.NODE_ENV === "production") return null;
  const key = email.trim().toLowerCase();
  const entry = store.get(key);
  if (!entry) return null;
  if (entry.expiresAt < Date.now()) {
    store.delete(key);
    return null;
  }
  return entry.url;
}
