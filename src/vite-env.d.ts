/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_FINGERPRINT_PUBLIC_API_KEY?: string;
  readonly GEMINI_API_KEY?: string;
  readonly APP_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
