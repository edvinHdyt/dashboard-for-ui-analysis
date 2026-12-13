/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_BACKEND_URI: string;
  readonly VITE_CRYPTO_SECRET: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}