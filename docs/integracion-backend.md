# Integración con el backend (ME-65)

Estado de la conexión de la app con `vecindapp-seguro-backend` y cómo continuarla. Se actualiza en
cada incremento. Lo que falta del lado del backend está en
[pendientes-backend.md](pendientes-backend.md).

## Fuente del contrato

1. Código del backend (prevalece): `src/vecindapp/api/v1/`, `schemas/` y `services/`, más
   `ENDPOINTS.md`.
2. `contratos-api.md` y `modelo-datos.md`, revisión 1.3 (18/10/2026), para lo que el backend aún
   no implementa.

## Arquitectura en la app

| Pieza                 | Dónde                                    | Qué hace                                                                                |
| --------------------- | ---------------------------------------- | --------------------------------------------------------------------------------------- |
| Cliente HTTP          | `src/shared/api/http-client.ts`          | URL base, `/api/v1`, JSON, tiempo de espera, Bearer, `Idempotency-Key`, formato `Error` |
| Error tipado          | `src/shared/api/api-error.ts`            | `http`, `offline`, `unreachable`, `timeout`, `configuration`, `invalid-response`        |
| Clave de idempotencia | `src/shared/api/idempotency-key.ts`      | Misma clave mientras no cambien los datos del formulario                                |
| Operaciones de acceso | `src/features/auth/api/`                 | Una función por operación (`AUTH-LOGIN`, …) y mapeo DTO → `Account` validado            |
| Sesión                | `src/features/auth/session/`             | Estado, guardado en `expo-secure-store`, restauración, 401 → sesión vencida, `RoleGate` |
| Formularios           | `src/features/auth/forms/`, `AccessForm` | Validación local, mensajes de Figma por código de error, carga y doble toque            |

`src/shared/api/` se creó en `shared/` aunque hoy solo lo usa el acceso: es el cliente común que el
token de sesión alimenta para toda la app, y los módulos de negocio y autoridad son los siguientes
en usarlo (excepción consciente a «extraer a shared con dos usos»).

## Operaciones integradas

| Operación               | Método y ruta                            | Pantalla                       | Errores tratados                                             |
| ----------------------- | ---------------------------------------- | ------------------------------ | ------------------------------------------------------------ |
| AUTH-LOGIN              | `POST /api/v1/access/sessions`           | Inicio de sesión               | 401 `INVALID_CREDENTIALS`, 403 `ACCOUNT_NOT_ACTIVE`, 429     |
| AUTH-REGISTER-BUSINESS  | `POST /api/v1/accounts/business`         | Negocio · Crea tu cuenta       | 409 `EMAIL_EXISTS`, 422 `VALIDATION` por campo               |
| AUTH-INVITE             | `POST /api/v1/invitations/validate`      | Operador · Código              | 422 `INVALID_INVITATION`, `EXPIRED_INVITATION`               |
| AUTH-REGISTER-AUTHORITY | `POST /api/v1/accounts/authority`        | Operador · Datos de cuenta     | 422 `EMAIL_NOT_ALLOWED`, invitación vencida, 409             |
| AUTH-ME                 | `GET /api/v1/me`                         | Al abrir la app                | 401 → «Tu sesión ha vencido»; sin red conserva la sesión     |
| AUTH-LOGOUT             | `DELETE /api/v1/access/sessions/current` | Cerrar sesión (ambos perfiles) | Sin red: se cierra en el dispositivo igualmente              |
| AUTH-RECOVER            | `POST /api/v1/access/recovery`           | Recupera tu acceso             | 404/405 → «Recuperación aún no disponible» (no implementado) |

### Negocio (B1)

| Operación    | Método y ruta                          | Pantalla                                    |
| ------------ | -------------------------------------- | ------------------------------------------- |
| CTX-CREATE   | `POST /api/v1/businesses`              | Registra tu negocio (con `Idempotency-Key`) |
| CTX-LOCATION | `PUT /api/v1/businesses/{id}/location` | Registra tu negocio y Datos de mi negocio   |
| CTX-GET      | `GET /api/v1/businesses/{id}`          | Nombre real en Inicio, menú y pestañas      |
| CTX-HOME     | `GET /api/v1/businesses/{id}/summary`  | Primer uso o monitoreo según configuración  |
| CTX-UPDATE   | `PATCH /api/v1/businesses/{id}`        | Datos de mi negocio (409 → recarga)         |

La ubicación se obtiene una vez con `expo-location` al tocar «Usar mi ubicación» (sin
seguimiento); el mapa interactivo sigue pendiente. Verificado con el backend real: alta con
ubicación, nombre real en Inicio y edición del nombre.

### Equipos y cámaras (B2)

| Operación                | Método y ruta                                                   | Pantalla                                 |
| ------------------------ | --------------------------------------------------------------- | ---------------------------------------- |
| CTX-CAMERAS              | `GET /api/v1/businesses/{id}/cameras?limit=100`                 | Mis cámaras (vacía o lista)              |
| CTX-REGISTER-CAMERA      | `POST /api/v1/businesses/{id}/cameras`                          | Transmitir desde este dispositivo        |
| CTX-CAMERA-GET           | `GET /api/v1/businesses/{id}/cameras/{cameraId}`                | Detalle de cámara                        |
| CTX-CAMERA-TRANSMISSION  | `PATCH /api/v1/businesses/{id}/cameras/{cameraId}/transmission` | Detalle: «Pausar / Reanudar transmisión» |
| CTX-DEVICES / DEVICE-GET | `GET /api/v1/businesses/{id}/devices[/{deviceId}]`              | Mi negocio, Equipo local y Detalle       |

**Cámara transmitida desde la app** (rama del backend `feature/ME-65-camera-transmitter`,
migración `0003`): el alta pide datos → «Conectar cámara» (IP o dominio, puerto, ruta, usuario y
contraseña) → «Transmitir desde este dispositivo». Se envía sin `device_id`, así que el backend la
asigna al equipo «Este dispositivo (app)». La contraseña **no se envía**: queda en SecureStore del
celular y se borra al cerrar sesión. Al terminar, los pasos del alta se cierran (volver no permite
registrar la misma cámara dos veces) y la lista de cámaras se vuelve a consultar. Pausar o reanudar
solo cambia la decisión en el backend; la lista y el detalle muestran «Transmisión pausada».

**Pendiente:** el envío real de video desde la app todavía no existe (también lo indica el
backend). «Iniciar transmisión» registra la cámara y su conexión; la cámara queda «Esperando
confirmación» hasta que exista el transmisor. Para pruebas, el backend con
`VECINDAPP_SIMULATE_APP_TRANSMISSION=true` las da por conectadas (monitoreadas, equipo en línea)
mientras no estén pausadas; por defecto está apagado. Por definir con el equipo cómo se hará la conexión y
si se mantiene la opción de asignar un equipo local existente (NVR/DVR), que este flujo retiró.

Verificado en el emulador con el backend real (28/10/2026): validaciones de datos y conexión,
alta (201) con host, puerto, ruta y usuario guardados y sin contraseña en la base, volver tras el
alta lleva a «Mis cámaras» con la cámara nueva, y pausa/reanudación reflejadas en detalle y lista.

### Eventos del negocio (E1)

| Operación    | Método y ruta                                          | Pantalla                                   |
| ------------ | ------------------------------------------------------ | ------------------------------------------ |
| EVT-LIST     | `GET /api/v1/events?review_status=pending`             | Alertas · Mi negocio (activas)             |
| EVT-LIST     | `GET /api/v1/events` y `?camera_id=`                   | Historial · Mi negocio y Eventos de cámara |
| EVT-GET      | `GET /api/v1/events/{id}`                              | Detalle y Estado de alerta                 |
| EVT-EVIDENCE | `GET /api/v1/events/{id}/evidence/{evidenceId}/access` | Evidencia (`expo-video` desde `media_url`) |

El módulo `src/features/events/` (API, etiquetas, `EvidencePlayer`) lo comparten negocio y
autoridad. El reproductor trata 409 (procesando), 503/`EVIDENCE_UNAVAILABLE` (sin clip) y pide un
acceso nuevo si la URL temporal falla. «Cerca de mí» sigue simulado hasta el módulo de avisos.
Verificado con el backend real (`negocio@`): bandeja vacía, historial con el evento confirmado,
detalle con la decisión de la autoridad y evidencia no disponible.

### Autoridad: incidencias y decisiones (E2)

| Operación    | Método y ruta                               | Pantalla                                                    |
| ------------ | ------------------------------------------- | ----------------------------------------------------------- |
| EVT-LIST     | `GET /api/v1/events`                        | Incidencias (pendientes + último revisado) e Historial      |
| EVT-GET      | `GET /api/v1/events/{id}`                   | Detalle, Evidencia y Estado de alerta                       |
| EVT-EVIDENCE | `GET .../evidence/{evidenceId}/access`      | Evidencia (clip real con `expo-video`)                      |
| REV-DECIDE   | `POST /api/v1/events/{id}/decisions`        | Evidencia: deslizar para confirmar o descartar con motivo   |
| REV-CORRECT  | `POST /api/v1/events/{id}/corrections`      | Estado de alerta → «Corregir decisión» (motivo obligatorio) |
| REV-PRESENCE | `PUT`/`DELETE /api/v1/events/{id}/presence` | Evidencia: aviso «… también está revisando esta incidencia» |

La decisión envía `Idempotency-Key` y `expected_version`; un 409 (`EVENT_ALREADY_DECIDED` o
`VERSION_CONFLICT`) muestra «Otra autoridad ya decidió» y recarga el estado vigente. El control
deslizante tiene alternativa accesible (acción «activar» del lector de pantalla). Verificado con el
backend real (`autoridad@`): cola con el evento pendiente generado por el modelo, clip reproducido
y confirmación guardada.

**Corrección y trazabilidad** (Figma no las diseña; cambio mínimo con los componentes existentes):
«Corregir decisión» en Estado de alerta abre una pantalla con la decisión vigente, el motivo
obligatorio y lo que pasará (la decisión anterior no se borra; el negocio recibe la actualización).
Tras guardar, Estado de alerta muestra «Devuelta a revisión» y «Revisar de nuevo». La sección
«Trazabilidad» lista, de lo más reciente a lo más antiguo, cada detección, decisión (confirmada o
descartada con motivo; campos `outcome`/`reason` de la actividad) y corrección con autor, hora y
motivo. 409/422 → «La incidencia cambió» y recarga.

**Presencia de revisores y decisión única** (Figma 502:6962, «Revisión simultánea y decisión
única»): en Evidencia, el contador 👁 junto al título indica cuántas autoridades la ven (incluida la
actual) y abre «Viendo esta evidencia» con iniciales, nombre y «Revisando ahora · Tú». La app envía
una señal cada 20 s mientras la pantalla está enfocada (el backend la olvida a los 45 s) y la
retira al salir; no reserva la incidencia. Si otra autoridad decide primero, el video sigue
visible y las acciones se reemplazan por «Confirmada por …· Hace un momento · Solo lectura» y
«Volver a incidencias». Al decidir uno mismo, la pantalla queda con «Abrir mapa y ruta» (lleva a
Estado de alerta con la ruta) y «Volver a incidencias». Requiere la rama del backend
`feature/ME-65-review-presence` (migración `0002`). Desviaciones menores: iniciales del avatar
con `signalLabel11` (Figma usa 10 px, sin token), ojo con `neutral[600]` (Figma `#46536B`, sin
token) y esquina del panel con `radius[24]` (Figma 20, sin token).

Verificado en el emulador con el backend real (25/10/2026, `autoridad@` + una segunda autoridad
por API): motivo vacío rechazado y corrección visible al instante en la trazabilidad; contador 1 →
2 y lista con ambas autoridades; al irse la otra, vuelve a 1; cuando la otra confirmó primero,
apareció «Confirmada por Luis Rojas · Solo lectura» con el video visible; al confirmar uno mismo,
«Abrir mapa y ruta» abrió Estado de alerta con la ruta.

### Avisos cercanos (N1)

| Operación | Método y ruta                                     | Pantalla                                |
| --------- | ------------------------------------------------- | --------------------------------------- |
| NTF-LIST  | `GET /api/v1/me/notices?kind=nearby`              | Alertas e Historial · Cerca de mí       |
| NTF-GET   | `GET /api/v1/me/notices/{eventId}`                | Aviso cercano                           |
| NTF-ACK   | `PUT /api/v1/me/notices/{eventId}/acknowledgment` | «Entendido» (solo lectura; no verifica) |

Activo = `activity_status: active` y `review_status: pending`; el resto va al historial con su
estado (vencido, confirmado o descartado). Sin clip, negocio de origen ni ubicación exacta.
Verificado con el backend real (`vecino@`): historial con el aviso confirmado a 180 m y su
detalle; `PUT acknowledgment` responde 200. «Entendido» en pantalla queda pendiente de un aviso
alto pendiente (los generados en la prueba fueron de prioridad media).

### Preferencias (P1)

| Operación  | Método y ruta                | Pantalla                                       |
| ---------- | ---------------------------- | ---------------------------------------------- |
| AUTH-ME    | `GET /api/v1/me`             | Notificaciones (negocio y autoridad): carga    |
| AUTH-PREFS | `PUT /api/v1/me/preferences` | «Guardar preferencias» (envía los tres campos) |

«Abrir ajustes» abre los ajustes del sistema (`Linking.openSettings`). Solo se vuelve al menú si el
servidor confirmó. Verificado con el backend real (`vecino@`): el cambio persiste al reabrir.

### Sincronización (S1)

`EventSync` (montado en el navegador de cada perfil) consulta `GET /api/v1/sync/changes` cada
15 s con la app en primer plano y guarda `next_cursor`. Si hay cambios o `resync_required`, las
consultas de eventos y avisos (`useEventQuery`) se repiten sin perder lo mostrado. Verificado con
el backend real: una corrección de la autoridad hecha por API apareció sola en Alertas de
`negocio@`.

### Mapa y ruta (M1)

- **GEO-POINT** (`LocationPicker`, `react-native-maps`): tocar el mapa o «Usar mi ubicación»
  propone un punto; el diálogo «Confirma la ubicación» lo acepta o cancela, y solo se guarda con
  CTX-LOCATION al registrar o guardar el negocio. Abrir el mapa no cambia el punto guardado.
- **GEO-ROUTE** (`RouteLinks`, Figma 522:7392): al deslizar para confirmar, la autoridad pasa a
  «Incidencia confirmada» (entrada animada: el check crece y el contenido aparece) con el mapa del
  negocio, nombre, dirección (`address_label`) y el panel «Iniciar ruta · Elige tu app» con los
  iconos de Google Maps y Waze (enlaces universales: abren la app o el navegador). «Abrir mapa y
  ruta» en Evidencia y el aviso push de una confirmación de otra autoridad abren la misma pantalla.
  Estado de alerta usa el mismo panel. No confirma nada y no se ofrece al negocio ni a vecinos.
- En Expo Go el mapa usa la clave de Google incluida en Expo Go. Una compilación propia de Android
  necesita `GOOGLE_MAPS_ANDROID_API_KEY` en `.env` (`app.config.ts` la pasa a
  `android.config.googleMaps.apiKey`; el valor no se versiona). **Sin clave, el mapa nativo cierra
  la app**: por eso `LocationPicker` no lo dibuja (`extra.googleMapsConfigured`) y el punto se
  propone con «Usar mi ubicación» y se confirma con sus coordenadas.
- Clave creada el 25/10/2026 (proyecto de Google Cloud de la app), restringida a Maps SDK for
  Android y a `pe.vecindapp.seguro` con la SHA-1 de depuración. Para EAS/tienda hay que añadir la
  SHA-1 del keystore de subida. Tras cambiar la clave: `npx expo prebuild --platform android
--no-install` (regenera el manifiesto y borra `android/local.properties`: vuelve a poner
  `cmake.dir`) y recompilar.

Verificado en el emulador con el backend real: punto cambiado y guardado (cuenta QA) y ruta
abierta en Google Maps (`autoridad@`).

### Notificaciones push (N1)

Requiere la rama del backend `feature/ME-65-push-notifications` (suscripciones y despachador del
outbox con Expo Push) y una compilación de desarrollo (no Expo Go).

| Operación       | Método y ruta                                       | Cuándo                                         |
| --------------- | --------------------------------------------------- | ---------------------------------------------- |
| NTF-SUBSCRIBE   | `PUT /api/v1/me/subscriptions/{installation_id}`    | Al conceder el permiso y en cada inicio con él |
| NTF-UNSUBSCRIBE | `DELETE /api/v1/me/subscriptions/{installation_id}` | Al cerrar sesión, antes de revocar el token    |

- `NotificationsGate` (en el navegador de cada perfil) registra el token si hay permiso y, si aún
  se puede pedir, abre una vez «Activar avisos» (`/activar-avisos`). Android informa `denied`
  antes de preguntar: se usa `canAskAgain`, no `undetermined`.
- Tocar el aviso abre su destino según `data.kind`: `own` → detalle de alerta, `nearby` → aviso
  cercano, `authority` → incidencia. La lista queda debajo (`withAnchor`).
- `installation_id` es un UUID local (SecureStore); no identifica el dispositivo.

Verificado en el emulador (Android API 36, compilación de desarrollo, FCM real, 24/10/2026):
permiso concedido → suscripción activa con `ExponentPushToken`; decisiones y correcciones de la
autoridad por API → aviso recibido en el canal «alerts» con texto discreto («ocultar detalles»
activo) y app en segundo plano; tocarlo abre el detalle una sola vez y «Volver» lleva a Alertas.
**Pendiente:** abrir el destino al tocar el aviso con la app **cerrada** (en la compilación de
desarrollo la respuesta llega vacía y se abre Inicio; comprobar en una compilación distribuible),
iOS (APNs) y aviso con la app en primer plano.

En todas: sin conexión → pantalla «Sin conexión a internet» de Figma; servidor caído, tiempo de
espera o 5xx → «No pudimos conectarnos al servicio» con «Reintentar».

Reglas aplicadas: el rol sale de la respuesta del servidor; los registros envían `Idempotency-Key`
y un reintento con los mismos datos reutiliza la clave; no se muestra éxito antes de la respuesta;
la sesión solo se guarda si «Mantener sesión iniciada» está marcado (los registros la guardan; el
servidor la vence a las 12 h).

## Sin simulación

Ya no queda contenido simulado: `src/features/*/simulation/` se eliminó. El Inicio del negocio
usa CTX-HOME (cámaras monitoreadas) y las alertas pendientes reales; la cuenta de la autoridad
muestra los datos de la sesión.

## Configuración local

```bash
cp .env.example .env                  # EXPO_PUBLIC_API_BASE_URL=http://10.0.2.2:8000 (emulador)
npm start                             # reinicia Metro tras cambiar .env (--clear si persiste)
```

El backend se levanta según su README (`uv sync --locked`, `.env` con `VECINDAPP_DATABASE_URL` y
`VECINDAPP_SECRET_KEY`, seed con `--password`). Cuentas del seed: `negocio@`, `vecino@` y
`autoridad@example.test`; el seed imprime un código de invitación `VCN-…`.

## Verificación de este incremento (24/10/2026)

- `npm run check` sin errores. `npm run doctor`: el único aviso (6 paquetes con parche
  disponible) ya existía en `dev`.
- **Con fixture**, no con el backend real: emulador Android API 36 con Expo Go contra un
  servidor de prueba local que reproduce las respuestas y códigos de `services/access.py`.
  Recorridos comprobados: login correcto por rol, credenciales inválidas, carga, 503, sin conexión
  (modo avión) y reintento, sesión guardada tras reinicio, sin guardar con la casilla desmarcada,
  sesión vencida (401 en `/me`), cierre de sesión con `DELETE` 204, autoridad redirigida fuera de
  rutas de negocio, registro de negocio (vacío, correo existente, alta), respuesta perdida y
  reintento con la misma `Idempotency-Key` sin duplicar la cuenta, doble toque con una sola
  petición, invitación inválida/vencida/válida, correo no autorizado, alta de operador y
  recuperación no disponible.
- **Con el backend real** (local, 24/10/2026, emulador → `http://10.0.2.2:8000`): sesión guardada
  rechazada con 401 en `/me` → «Tu sesión ha vencido»; credenciales inválidas → 401
  `INVALID_CREDENTIALS`; invitación inexistente → 422 `INVALID_INVITATION`; recuperación → 404;
  alta de negocio real (`qa-me65-…@example.test`) → datos del negocio; sesión restaurada tras
  reiniciar; cierre con `DELETE`; login correcto con esa cuenta.
- Registro de operador con la invitación real `VCN-…` → entra a la autoridad (24/10/2026).
- **Con el backend real, 25/10/2026** (emulador Android API 36, compilación de desarrollo):
  - Permisos por API: el negocio recibe 403 al decidir, corregir o marcar presencia.
  - Reintento de una decisión con la misma `Idempotency-Key` → misma decisión, sin duplicarla en
    la actividad. «Entendido» repetido conserva el primer `acknowledged_at`.
  - Push con la app en primer plano: el aviso se muestra. Al cerrar sesión, primero
    `DELETE /me/subscriptions/…` (204) y luego `DELETE /access/sessions/current` (204).
  - Ubicación denegada → «Sin permiso de ubicación…» y el formulario sigue usable.
  - Texto del sistema al 130 %: Corregir decisión, Estado de alerta y Datos del negocio se leen
    completos, sin cortes.
  - Evidencia: si la URL falla, se renueva una vez; si vuelve a fallar, «No pudimos reproducir el
    clip» con «Reintentar» (antes podía pedir accesos sin fin). No se probó una URL realmente
    vencida: las del entorno local no caducan.
- **Recorrido completo, 26/10/2026** (emulador, backend real, rama de presencia): registro de
  negocio nuevo con validaciones, mapa y onboarding de avisos; cámaras sin equipo; alertas,
  historial y filtros; evidencia reproducida; datos del negocio, preferencias y cierre de sesión;
  login erróneo y recuperación «no disponible»; vídeo del modelo → aviso push cercano →
  «Entendido»; autoridad: cola, descarte con motivo, historial, cuenta e invitación no válida.
  Corregido: textos fijos que simulaban estado (equipo «En línea», ubicación, «Monitoreo activo»,
  paso de la guía, permiso de notificaciones), vacíos sin mensaje en historiales, la lista de
  avisos cercanos que no se refrescaba (sync del backend) y la constancia del descarte propio.
- **Pendiente:** iOS, TalkBack/VoiceOver, teclado virtual en un dispositivo físico (el emulador usa
  un teclado flotante que no tapa la pantalla) y la apertura del aviso con la app cerrada.

## Pendientes

| Pendiente                                                                     | Responsable   | Siguiente paso                                                     |
| ----------------------------------------------------------------------------- | ------------- | ------------------------------------------------------------------ |
| Recuperación de contraseña, alta de equipos y push sin integrar en el backend | ME-68         | Ver [pendientes-backend.md](pendientes-backend.md)                 |
| Negocio sin establecimiento no ve «Cerrar sesión» (prototipo)                 | ME-65 + Figma | Decidir dónde se ofrece el cierre en primer uso                    |
| Abrir el aviso tocado con la app cerrada                                      | ME-65         | Probar en una compilación distribuible (EAS `preview`)             |
| Rotar la clave de la cuenta de servicio de Firebase (se compartió por chat)   | Jefferson     | Crear una clave nueva, subirla a EAS (FCM V1) y borrar la anterior |
