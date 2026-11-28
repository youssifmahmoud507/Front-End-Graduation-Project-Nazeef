// في التطوير بنكلم الباك المحلي. في الـ production لازم تظبط NDEEF_BACKEND_URL (أو NEXT_PUBLIC_NDEEF_BACKEND_URL).
// القيمة الافتراضية للـ production هي النشر القديم وبتتستبدل بأي قيمة في الـ env.
const DEFAULT_BACKEND_ORIGIN =
  process.env.NODE_ENV === "production"
    ? "https://basel-ahmed-nazeef.hf.space"
    : "http://localhost:5021";

function normalizeOrigin(value: string | undefined) {
  return (value?.trim() || DEFAULT_BACKEND_ORIGIN).replace(/\/+$/, "");
}

export const BACKEND_ORIGIN = normalizeOrigin(
  process.env.NEXT_PUBLIC_NDEEF_BACKEND_URL ?? process.env.NDEEF_BACKEND_URL,
);

export const BACKEND_API_BASE = `${BACKEND_ORIGIN}/api`;
export const BACKEND_PROXY_BASE = "/api/backend";

export const NEARBY_CACHE_VERSION = `backend:${BACKEND_ORIGIN}`;
