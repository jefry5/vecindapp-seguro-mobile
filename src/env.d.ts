/// <reference types="expo/types" />

// Variables públicas EXPO_PUBLIC_*: se incrustan en el bundle de la app.
// Nunca deben contener secretos. Documentadas en .env.example.
declare namespace NodeJS {
  interface ProcessEnv {
    /** URL raíz del backend, sin `/api/v1` (p. ej. `http://10.0.2.2:8000`). */
    readonly EXPO_PUBLIC_API_BASE_URL?: string;
  }
}
