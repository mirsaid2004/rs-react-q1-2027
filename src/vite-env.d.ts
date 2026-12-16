/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_CHARACTERS: string;
}

interface ImportMeta {
  readonly env: ImportMeta;
}
