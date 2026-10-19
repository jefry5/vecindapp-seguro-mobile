/// <reference types="expo/types" />

// Variables públicas EXPO_PUBLIC_*: se incrustan en el bundle de la app.
// Nunca deben contener secretos. Documentadas en .env.example.
declare namespace NodeJS {
  interface ProcessEnv {
    /** URL base del backend (integración futura; aún no se usa). */
    readonly EXPO_PUBLIC_API_BASE_URL?: string;
  }
}
