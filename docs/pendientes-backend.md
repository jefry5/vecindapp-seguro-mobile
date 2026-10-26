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

## Cámaras

### 2. Alta del equipo local (dispositivo)

- **Bloqueo:** la API no da de alta equipos; solo se crean con
  `python -m vecindapp.services.admin create-device <business_id> "<nombre>"`. Sin equipo, el
  negocio no puede registrar cámaras (`POST /businesses/{id}/cameras` exige `device_id`).
- **Hoy en la app:** «Dispositivo local» lista los equipos (`GET /businesses/{id}/devices`) y,
  si no hay, muestra «Aún no hay un equipo vinculado». No inventa uno.
- **Mínimo para desbloquear:** definir cómo se vincula un equipo nuevo (p. ej. un código de
  vinculación que muestra el equipo y el negocio confirma en la app) y su endpoint; mientras tanto,
  documentar quién ejecuta `create-device` al instalar un equipo.
- **Impacto si se retrasa:** cada instalación depende de que alguien con acceso al servidor cree
  el equipo a mano.

## Notificaciones

### 3. Revisar e integrar las notificaciones push (NTF-SUBSCRIBE, NTF-UNSUBSCRIBE y NTF-DELIVER)

- **Estado:** implementadas desde ME-65 en la rama del backend `feature/ME-65-push-notifications`
  (`6e6f35b`, derivada de `main`, con pruebas). Aún no están revisadas ni integradas.
- **Hoy en la app:** registra el token al conceder el permiso y lo da de baja al cerrar sesión.
  Verificado en Android con FCM real contra esa rama.
- **Mínimo para desbloquear:** revisar y fusionar la rama; en cada entorno, definir
  `VECINDAPP_PUSH_DISPATCH_INTERVAL_SECONDS` > 0 (por defecto 0 = sin envío) y, si se activa la
  seguridad de Expo Push, `VECINDAPP_EXPO_PUSH_ACCESS_TOKEN`.
- **Impacto si se retrasa:** con el backend de `main` la suscripción responde 404 y no llega
  ningún aviso al celular.

## Incidencias

### 4. Revisar e integrar la presencia de revisores y la trazabilidad de decisiones

- **Estado:** implementadas desde ME-65 en `feature/ME-65-review-presence` (`f1998dd`, derivada
  de la rama de push, con pruebas): `PUT`/`DELETE /api/v1/events/{id}/presence` y `outcome` /
  `reason` opcionales en la actividad de EVT-GET. Incluye la migración `0002` (`review_presences`),
  ya aplicada en la base de prueba compartida.
- **Hoy en la app:** Evidencia avisa «… también está revisando esta incidencia» y la trazabilidad
  muestra si cada decisión fue confirmación o descarte. Verificado con esa rama.
- **Mínimo para desbloquear:** revisar y fusionar después de la rama de push; ejecutar
  `alembic upgrade head` en cada entorno.
- **Impacto si se retrasa:** sin la rama, la presencia responde 404 (la app no muestra el aviso) y
  la trazabilidad muestra «Decisión registrada» sin el resultado.
