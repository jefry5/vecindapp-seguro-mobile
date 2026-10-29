<div align="center">

# VecindApp Seguro — App móvil

**Alertas de seguridad para negocios y revisión humana para la autoridad, en una sola app.**

[![Release](https://img.shields.io/badge/release-v1.0.0-2545B5)](https://github.com/jefry5/vecindapp-seguro-mobile/releases/tag/v1.0.0)
[![Expo SDK](https://img.shields.io/badge/Expo%20SDK-58-000020?logo=expo)](https://docs.expo.dev/versions/v58.0.0/)
[![React Native](https://img.shields.io/badge/React%20Native-0.88-61DAFB?logo=react)](https://reactnative.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript)](https://www.typescriptlang.org)
![Plataformas](https://img.shields.io/badge/plataformas-Android%20%7C%20iOS-087D73)

</div>

VecindApp Seguro analiza el video de las cámaras de un negocio para detectar posibles atracos.
Esta app es el cliente móvil de dos perfiles:

- **Negocio.** Conecta sus cámaras, recibe alertas con su clip de evidencia y avisos de incidentes
  cercanos.
- **Autoridad.** Revisa la evidencia y confirma o descarta cada incidencia, con trazabilidad y ruta
  hasta el lugar.

El backend y el modelo de detección viven en el repositorio Python
[`vecindapp-seguro-backend`](https://github.com/jefry5/vecindapp-seguro-backend). Esta app no
toma decisiones por su cuenta: **el backend autoriza** y la app refleja su respuesta.

## Contenido

- [Funcionalidades](#funcionalidades)
- [Arquitectura](#arquitectura)
- [Stack](#stack)
- [Puesta en marcha](#puesta-en-marcha)
- [Scripts](#scripts)
- [Estructura del proyecto](#estructura-del-proyecto)
- [Documentación](#documentación)
- [Forma de trabajo](#forma-de-trabajo)
- [Versiones](#versiones)
- [Limitaciones conocidas](#limitaciones-conocidas)

## Funcionalidades

### Acceso

- Inicio de sesión con sesión guardada, restauración y aviso de sesión vencida.
- Registro de negocio y registro de operador con **código de invitación institucional**, ambos sin
  verificación por correo.
- El rol y el ámbito los decide el servidor.

### Negocio

- Registro y edición del establecimiento, con su **punto en el mapa** (Google Maps) y RUC
  opcional.
- **Cámaras conectadas desde la app**:
  - datos de la cámara, dirección, puerto RTSP, ruta y usuario;
  - la contraseña nunca sale del celular;
  - pausa y reanudación de la transmisión.
- Inicio con el estado real del monitoreo, alertas pendientes y actividad reciente.
- Alertas propias, historial con filtros y **evidencia en video**.
- Avisos de incidentes de prioridad alta en un radio de 500 m, con lectura explícita
  («Entendido»).
- Preferencias de notificación y privacidad en la pantalla de bloqueo.

### Autoridad

- Cola de incidencias por prioridad y revisión de la evidencia.
- **Confirmar** (deslizando, con alternativa accesible) o **descartar con motivo**.
- Si otra autoridad decide antes, la pantalla lo detecta y queda en solo lectura.
- **Presencia de revisores** («Viendo esta evidencia») y decisión única.
- Corrección autorizada de una decisión, con trazabilidad completa.
- «Incidencia confirmada» con mapa y rutas en **Google Maps** o **Waze**.

### Común

- **Notificaciones push** (Expo Push + FCM) que abren la alerta, la incidencia o el mapa según el
  tipo de aviso.
- **Sincronización** entre clientes cada 15 s: lo que decide una autoridad aparece solo en las
  demás pantallas.
- Estados de carga, vacío, error y sin conexión en todas las consultas.

## Arquitectura

```
┌──────────────────────┐  HTTPS / JSON (Bearer, Idempotency-Key)   ┌──────────────────────────┐
│     App móvil        │ ────────────────────────────────────────▶ │  Backend (FastAPI)       │
│  Expo Router + RN    │ ◀──────────── /sync/changes ──────────── │  + modelo de detección   │
│  negocio · autoridad │                                           │  + base de datos         │
└──────────┬───────────┘                                           └────────────┬─────────────┘
           │ token de push                                                      │ avisos
           ▼                                                                    ▼
   Expo Push Service ◀───────────────────────── FCM (Android) / APNs (iOS) ◀────┘
```

- **Rutas** en `src/app/` (Expo Router, rutas tipadas). Solo declaran pantallas.
- **Módulos de producto** en `src/features/`: `auth`, `business`, `authority`, `events` y
  `notifications`. Cada uno separa sus pantallas de las llamadas al backend.
- **Cliente HTTP común** en `src/shared/api/`:
  - errores tipados;
  - distingue «sin conexión» de «servidor caído»;
  - claves de idempotencia para que un reintento no duplique registros ni decisiones.
- **Sistema de diseño** en `src/shared/theme/` (tokens extraídos de Figma) y
  `src/shared/components/`.

## Stack

| Pieza                         | Versión                                      |
| ----------------------------- | -------------------------------------------- |
| Expo SDK (flujo administrado) | 58                                           |
| React Native / React          | 0.88 / 19.3                                  |
| Expo Router                   | 58 (rutas tipadas, React Compiler activo)    |
| TypeScript                    | 6, modo estricto                             |
| Mapas / video                 | `react-native-maps` · `expo-video`           |
| Push / almacenamiento         | `expo-notifications` · `expo-secure-store`   |
| Calidad                       | ESLint 9 (`eslint-config-expo`) · Prettier 3 |
| Node.js / npm                 | ≥ 22.13 / ≥ 11                               |

Plataformas: **Android** e **iOS**. La versión web está desactivada.

## Puesta en marcha

### Requisitos

- Node.js 22.13 o superior (`nvm use`) y npm 11.
- **Android:** Android Studio con un emulador y el JDK incluido (`JAVA_HOME` apuntando a su `jbr`).
  En Windows, CMake 4.x desde el SDK Manager (ver
  [entornos y compilaciones](docs/entornos-y-compilaciones.md)).
- **iOS:** macOS con Xcode.
- El **backend** corriendo en local. Ver más abajo.

### 1. Instalar

```bash
git clone https://github.com/jefry5/vecindapp-seguro-mobile.git
cd vecindapp-seguro-mobile
npm ci
cp .env.example .env
```

Usa siempre `npm ci`. Para añadir dependencias, `npx expo install <paquete>`.

### 2. Configurar el entorno

`.env` no se versiona. Sus tipos están en `src/env.d.ts`.

| Variable                      | Para qué                                              | Ejemplo                                   |
| ----------------------------- | ----------------------------------------------------- | ----------------------------------------- |
| `EXPO_PUBLIC_API_BASE_URL`    | URL raíz del backend, sin `/api/v1`                   | `http://10.0.2.2:8000` (emulador Android) |
| `GOOGLE_SERVICES_FILE`        | Ruta local a `google-services.json` (Firebase, push)  | `../credenciales/google-services.json`    |
| `GOOGLE_MAPS_ANDROID_API_KEY` | Clave de Maps SDK for Android, restringida al paquete | `AIza…`                                   |

> Las variables `EXPO_PUBLIC_*` se incrustan en la app y cualquiera puede leerlas: **nunca pongas
> secretos en ellas**. Las otras dos solo se usan al compilar y no llegan al código de la app.

### 3. Levantar el backend

Sigue el README del backend. Esta versión necesita la rama `feature/ME-65-camera-transmitter`
(migraciones `0002` y `0003`) con estas variables:

```bash
VECINDAPP_PUSH_DISPATCH_INTERVAL_SECONDS=5     # envío de notificaciones push
VECINDAPP_SIMULATE_APP_TRANSMISSION=true       # solo pruebas, mientras no exista la conexión real con la cámara
```

### 4. Ejecutar la app

Las notificaciones push y los módulos nativos (mapas, video) requieren una **compilación de
desarrollo**. Expo Go no basta.

```bash
npx expo run:android          # compila, instala en el emulador y arranca Metro
npx expo start --dev-client   # siguientes veces, con la app ya instalada
```

Con el emulador Android, `adb reverse tcp:8081 tcp:8081` evita problemas de red con Metro.

## Scripts

| Comando                | Qué hace                                                   |
| ---------------------- | ---------------------------------------------------------- |
| `npm start`            | Inicia Metro                                               |
| `npm run android`      | Abre la app en Android                                     |
| `npm run ios`          | Abre la app en el simulador iOS (solo macOS)               |
| `npm run check`        | Lint + tipos + formato. **Obligatorio antes de un commit** |
| `npm run lint`         | ESLint                                                     |
| `npm run typecheck`    | TypeScript (`tsc --noEmit`)                                |
| `npm run format`       | Aplica Prettier                                            |
| `npm run doctor`       | `expo-doctor`: compatibilidad de dependencias              |
| `npm run export:check` | Genera los bundles JS de Android e iOS                     |

## Estructura del proyecto

```
src/
├── app/            Rutas de Expo Router: (auth), (business), autoridad
├── features/       Módulos de producto
│   ├── auth/           acceso, sesión y preferencias
│   ├── business/       negocio, cámaras y alertas
│   ├── authority/      incidencias, decisiones y presencia
│   ├── events/         eventos, evidencia, avisos y sincronización
│   └── notifications/  permisos y notificaciones push
├── shared/
│   ├── api/            cliente HTTP común
│   ├── components/     componentes base del diseño
│   └── theme/          tokens de color, tipografía, espaciado y radios
└── env.d.ts        Tipos de las variables EXPO_PUBLIC_*
assets/             Iconos, splash e iconos de marca
docs/               Documentación del proyecto
.agents/skills/     Skills para agentes de IA (Claude Code las descubre vía .claude/skills/)
```

Alias de importación: `@/*` → `src/*` y `@/assets/*` → `assets/*`.

## Documentación

| Documento                                                            | Contenido                                                |
| -------------------------------------------------------------------- | -------------------------------------------------------- |
| [docs/producto.md](docs/producto.md)                                 | Reglas del producto que toda funcionalidad debe respetar |
| [docs/integracion-backend.md](docs/integracion-backend.md)           | Endpoints por pantalla, verificación y pendientes        |
| [docs/entornos-y-compilaciones.md](docs/entornos-y-compilaciones.md) | Expo Go, compilaciones, push, mapas y variables          |
| [docs/navegacion.md](docs/navegacion.md)                             | Cómo añadir pantallas y volver atrás                     |
| [docs/pendientes-backend.md](docs/pendientes-backend.md)             | Lo que la app necesita y el backend aún no ofrece        |
| [AGENTS.md](AGENTS.md)                                               | Convenciones para personas y agentes de IA               |

El diseño de referencia está en
[Figma — Proyecto ME](https://www.figma.com/design/OMYP2CdUHAkNRiLGiaMTlV/Proyecto-ME).

## Forma de trabajo

- **Ramas:** `feature/ME-<id>-<tema>` → PR a `dev` → PR de `dev` a `main` para cada release.
- **Commits** en inglés: `tipo(ME-ID): descripción`, por ejemplo
  `feat(ME-65): add push notifications`. Tipos: `feat`, `fix`, `chore`, `docs`, `refactor`,
  `test`, `build` y `ci`.
- **Antes de cada commit:** `npm run check` y la skill `revisar-calidad-commit`.
- **Código:**
  - TypeScript estricto, sin `any`;
  - estilos solo con los tokens de `@/shared/theme`;
  - accesibilidad en cada elemento interactivo;
  - comentarios solo para explicar un porqué no evidente.

## Versiones

| Versión                                                                         | Fecha      | Resumen                                                            |
| ------------------------------------------------------------------------------- | ---------- | ------------------------------------------------------------------ |
| [v1.0.0](https://github.com/jefry5/vecindapp-seguro-mobile/releases/tag/v1.0.0) | 2026-10-28 | Primera versión funcional, integrada con el backend (ME-64, ME-65) |

Antes de integrar las cámaras se guardó un respaldo de `dev` en la etiqueta
`backup/dev-2026-10-28`.

## Limitaciones conocidas

- **Recuperación de contraseña:** no está disponible porque el backend aún no tiene sus endpoints.
- **Conexión real con la cámara:** está por definir. Hoy la app registra la cámara y su conexión,
  y en pruebas el backend la da por conectada.
- **Sin probar:** iOS, TalkBack, el teclado de un dispositivo físico y la apertura de un aviso con
  la app cerrada.
- **Recursos de marca:** el icono y el splash son provisionales.
- **Licencia:** está por definir.
