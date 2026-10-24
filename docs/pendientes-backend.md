# Pendientes para el backend (ME-68)

Lo que la app móvil (ME-65) necesita y el backend aún no ofrece. Cada punto indica el bloqueo, lo
que hace hoy la app y lo mínimo que resolvería. Referencia: `contratos-api.md` revisión 1.3.

## Acceso

### 1. Recuperación de contraseña (AUTH-RECOVER y AUTH-RESET)

- **Bloqueo:** `POST /api/v1/access/recovery` y `POST /api/v1/access/recovery/complete` no existen
  (`api/v1/access.py` los deja fuera por depender de un proveedor de correo). ME-65 exige que la
  recuperación siga funcionando.
- **Hoy en la app:** «Enviar instrucciones» llama a `POST /api/v1/access/recovery` con
  `{"email": "..."}` y, ante 404/405, muestra «Recuperación aún no disponible». No finge el envío.
- **Mínimo para desbloquear:**
  - AUTH-RECOVER tal como está en el contrato: 202 `{"status": "accepted"}`, la misma respuesta
    exista o no la cuenta, 422 `VALIDATION` y 429 `RATE_LIMITED`.
  - Acordar el enlace del correo para AUTH-RESET. La app ya declara el esquema
    `vecindappseguromobile://`; propuesta: `vecindappseguromobile://restablecer?token=<token>`.
    Responsable de la decisión: ME-68 con ME-65.
- **Impacto si se retrasa:** quien olvida su contraseña no puede volver a entrar desde la app.
