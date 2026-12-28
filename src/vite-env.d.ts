/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_PRODUCTS: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
