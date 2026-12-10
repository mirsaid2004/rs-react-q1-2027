/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_GEOCODING: string;
  readonly VITE_API_FORECAST: string;
}

interface ImportMeta {
  readonly env: ImportMeta;
}
