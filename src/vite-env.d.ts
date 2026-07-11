/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_SCHOOL_LAT?: string;
  readonly VITE_SCHOOL_LON?: string;
  readonly VITE_NEIS_KEY?: string;
  readonly VITE_NEIS_OFFICE_CODE?: string;
  readonly VITE_NEIS_SCHOOL_CODE?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
