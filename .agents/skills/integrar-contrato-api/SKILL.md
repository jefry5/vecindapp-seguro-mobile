---
name: integrar-contrato-api
description: Integra la app con endpoints del backend de VecindApp Seguro según el contrato acordado. Úsala cuando una actividad pida consumir o enviar datos al backend, reemplazar un mock autorizado por un endpoint real, o crear el primer cliente HTTP. No la uses para cambios solo visuales.
---

# Integrar contratos de API

Estado actual (ME-65): existe el cliente HTTP común `@/shared/api` (`apiRequest`, `ApiError`,
`useIdempotencyKey`) y la sesión de `@/features/auth`, que le aporta el token y cierra la sesión
ante un 401. Cada módulo crea su `api/` con funciones por operación (`AUTH-LOGIN`, …) y mapea los
DTO del contrato a su modelo. No hay caché ni librería de estado. Pendientes para backend:
[docs/pendientes-backend.md](../../../docs/pendientes-backend.md).

## Fuentes

1. El contrato acordado del endpoint (OpenAPI u otra especificación publicada por el repositorio
   del backend Python). Si no existe o es ambiguo, **detente y pídelo**; no lo infieras.
2. [docs/producto.md](../../../docs/producto.md): permisos por rol, estados distintos de una
   alerta, decisiones con conexión, no mostrar éxito sin respuesta válida, idempotencia.
3. [docs/entornos-y-compilaciones.md](../../../docs/entornos-y-compilaciones.md): variable
   `EXPO_PUBLIC_API_BASE_URL` y direcciones desde emulador/dispositivo.
4. Código existente en `src/features/` y `src/shared/`.

## Procedimiento

1. Identifica endpoint, método, cuerpo, respuestas (éxito y errores), códigos de estado,
   autenticación y **qué rol puede invocarlo**. El backend autoriza; la app solo refleja.
2. Ubica el acceso a datos dentro del módulo (`src/features/<modulo>/`); muévelo a `src/shared/`
   solo cuando lo use un segundo módulo. Si hace falta un cliente HTTP común, créalo en esta
   actividad con lo estrictamente necesario y documenta la decisión.
3. Tipa peticiones y respuestas a partir del contrato; valida en tiempo de ejecución los datos
   externos cuando una forma inválida pueda causar una acción incorrecta.
4. Lee la URL base de `process.env.EXPO_PUBLIC_API_BASE_URL`; trata su ausencia como error de
   configuración claro. Nunca pongas secretos en variables `EXPO_PUBLIC_*`.
5. Representa en la UI: **carga, error del servidor, sin permiso (401/403), sin conexión, tiempo
   de espera y conflicto/concurrencia** (p. ej. otra autoridad ya decidió).
6. Operaciones que cambian estado (decisiones, «Entendido»): requieren conexión, no muestran éxito
   antes de la respuesta válida, evitan doble envío y usan el mecanismo de idempotencia que defina
   el contrato para que un reintento no repita una decisión guardada.
7. Si había un mock autorizado: reemplázalo por la llamada real, elimínalo y retira cualquier
   indicación de simulación que ya no aplique.
8. Si se añade una librería (HTTP, caché, validación): `npx expo install`, `npm run doctor` y
   justificación en la entrega.

## Restricciones

- No inventes endpoints, campos, códigos ni permisos. No crees estructuras para endpoints futuros.
- No presentes un mock como integración funcional; los mocks solo con autorización explícita,
  marcados como simulación y ajustados al contrato.
- No registres en logs tokens, evidencias ni datos personales.
- Evidencias (clips): solo con acceso autorizado; los negocios cercanos no las reciben.

## Verificaciones

- `npm run check`.
- Prueba contra el backend real (local o de pruebas) desde emulador o dispositivo, con la URL
  correcta (`10.0.2.2` en emulador Android, IP LAN en físico). Registra entorno y resultado.
- Fuerza al menos: error del servidor, sin conexión y permiso denegado.
- Si no hay backend disponible, la integración queda **pendiente de verificación**, no completada.

## Finalización

- Tipos alineados con el contrato y estados de UI cubiertos.
- Verificación contra endpoint real registrada, o pendiente declarado explícitamente.
- `.env.example`, `src/env.d.ts` y la documentación actualizados si cambió la configuración.
