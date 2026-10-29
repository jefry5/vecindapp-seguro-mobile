# VecindApp Seguro — app móvil

App móvil única de VecindApp Seguro para los roles **negocio** y **autoridad**. El backend y el
modelo viven en un repositorio Python independiente.

> **Estado (ME-64):** foundations de diseño, componentes base y la navegación del acceso
> (bienvenida, inicio de sesión, recuperación y registro de negocio y operador) y de la app del
> negocio (pestañas, cámaras, alertas, historial, evidencia, avisos cercanos y menú del negocio)
> y de la autoridad (incidencias, evidencia, historial, cuenta y guía de revisión).
> **ME-65 (en curso):** el acceso ya usa el backend (inicio y cierre de sesión, registro de
> negocio y de operador con invitación, sesión guardada y vencida). Negocio, cámaras, alertas,
> evidencia (`expo-video`), decisiones de la autoridad y avisos cercanos también; quedan
> pendientes las notificaciones push y el mapa interactivo. Navegación: [docs/navegacion.md](docs/navegacion.md).
> Integración: [docs/integracion-backend.md](docs/integracion-backend.md).

## Stack

| Pieza                         | Versión                                                       |
| ----------------------------- | ------------------------------------------------------------- |
| Expo SDK (flujo administrado) | 58 (`expo` ~58.0.14)                                          |
| React Native / React          | 0.88.0 / 19.3.0                                               |
| Expo Router                   | ~58.0.23 (rutas en `src/app/`, rutas tipadas activas)         |
| TypeScript                    | ~6.0 en modo estricto                                         |
| ESLint / Prettier             | 9 + `eslint-config-expo` / 3 + `eslint-config-prettier`       |
| Node.js / npm                 | ≥ 22.13 (`.nvmrc`: 22) / ≥ 11 (`packageManager`: npm@11.17.0) |

Plataformas: Android e iOS. La web está desactivada.

## Requisitos

- **Node.js 22.13 o superior** (con nvm: `nvm use`) y **npm 11**.
- Git.
- Para probar en un **dispositivo físico**: la app **Expo Go** (compatible con SDK 58) desde
  Google Play o App Store, y el teléfono en la misma red que el equipo.
- **Android (emulador)**: Android Studio con un AVD creado y `adb` disponible
  (`ANDROID_HOME` apuntando al SDK).
- **iOS (simulador)**: solo en macOS con Xcode. Desde Windows/Linux, iOS solo puede probarse con
  Expo Go en un iPhone físico.

## Instalación

```bash
git clone https://github.com/jefry5/vecindapp-seguro-mobile.git
cd vecindapp-seguro-mobile
npm ci
cp .env.example .env   # opcional por ahora: ninguna variable se usa todavía
```

Usa siempre `npm ci` (respeta `package-lock.json`). Para añadir dependencias usa
`npx expo install <paquete>`, nunca `npm install <paquete>` directamente.

## Ejecución

```bash
npm start           # inicia Metro; escanea el QR con Expo Go (Android) o la cámara (iOS)
npm run android     # abre en el emulador/dispositivo Android conectado (instala Expo Go si falta)
npm run ios         # abre en el simulador iOS (solo macOS)
```

Si el teléfono no conecta por red local (Wi-Fi aislada, VPN), prueba `npx expo start --tunnel`.

### Expo Go, compilación de desarrollo y distribución

- **Expo Go**: suficiente para el estado actual y para cambios de JS/UI con módulos incluidos.
- **Compilación de desarrollo**: necesaria para librerías nativas propias y para **notificaciones
  push** (Expo Go no es validación suficiente). No está configurada todavía.
- **Compilación distribuible**: para entregas y tiendas. No está configurada.

Detalle, push, prebuild y variables: [docs/entornos-y-compilaciones.md](docs/entornos-y-compilaciones.md).

## Calidad

```bash
npm run lint           # ESLint
npm run typecheck      # TypeScript (tsc --noEmit)
npm run format:check   # comprobar formato Prettier
npm run format         # aplicar formato
npm run check          # lint + typecheck + format:check
npm run doctor         # expo-doctor: compatibilidad de dependencias y configuración
npm run export:check   # genera los bundles JS de Android e iOS en dist/
```

`export:check` valida que el código empaqueta; **no** es una compilación nativa ni una prueba en
dispositivo. No hay framework de pruebas todavía: se añadirá cuando exista comportamiento que
verificar.

## Variables de entorno

Se definen en `.env` (no versionado) a partir de `.env.example`; sus tipos están en
`src/env.d.ts`.

- Las variables `EXPO_PUBLIC_*` **se incrustan en la app** y cualquiera puede leerlas: **nunca
  guardes secretos** en ellas.
- `EXPO_PUBLIC_API_BASE_URL` queda documentada para una integración futura; hoy no se usa.
- Desde un emulador o teléfono, `localhost` es el propio dispositivo, no tu equipo: usa
  `http://10.0.2.2:<puerto>` en el emulador Android o `http://<IP-LAN>:<puerto>` en un dispositivo
  físico, con el backend escuchando en `0.0.0.0`. Ver
  [docs/entornos-y-compilaciones.md](docs/entornos-y-compilaciones.md#dirección-del-backend-integración-futura).

## Estructura

```
src/app/            Rutas y layouts de Expo Router (raíz, grupo (auth) y pestañas (business))
src/features/       Módulos de producto; se crean por actividad (ver su README)
src/env.d.ts        Tipos de variables EXPO_PUBLIC_*
assets/             Recursos estáticos (iconos y splash provisionales)
docs/               Reglas de producto y guía de entornos/compilaciones
.agents/skills/     Skills locales para agentes de IA
.claude/skills/     Punteros para que Claude Code descubra esas skills
AGENTS.md           Instrucciones para agentes (CLAUDE.md lo importa)
```

Los archivos de `src/app/` solo declaran rutas; la lógica de producto vive en `src/features/`.
El código compartido irá a `src/shared/` cuando lo usen dos o más módulos. Alias de importación:
`@/*` → `src/*` y `@/assets/*` → `assets/*`.

## Desarrollo con agentes de IA

- [AGENTS.md](AGENTS.md): instrucciones, comandos y convenciones. Claude Code lo carga mediante
  `CLAUDE.md`; Codex y otros agentes lo leen directamente.
- Skills en `.agents/skills/` (Claude Code las descubre vía `.claude/skills/` y se pueden invocar
  como `/implementar-pantalla-figma`, etc.):
  - `implementar-pantalla-figma`
  - `integrar-contrato-api`
  - `integrar-capacidad-dispositivo`
  - `revisar-calidad-commit`
- Reglas del producto: [docs/producto.md](docs/producto.md).
- Diseño: [Figma — Proyecto ME](https://www.figma.com/design/OMYP2CdUHAkNRiLGiaMTlV/Proyecto-ME).

Commits en inglés con el formato `tipo(ME-ID): descripción`.

## Configurado y pendiente

**Configurado:** Expo SDK 58 administrado, TypeScript estricto, Expo Router con layout raíz y una
ruta técnica, ESLint + Prettier, alias `@/`, `.editorconfig`, `.gitignore`, versión de Node,
`.env.example` tipado, nombre visible «VecindApp Seguro», AGENTS.md y skills.

**Pendiente (no inventado a propósito):**

- Identificadores `android.package` / `ios.bundleIdentifier` y `scheme` definitivo.
- Propietario de Expo, proyecto EAS, `eas.json`, cuentas de tiendas y credenciales de firma.
- Compilación de desarrollo (`expo-dev-client`) y configuración de push (FCM/APNs).
- Iconos, splash, colores y tipografía de marca (los recursos actuales son provisionales).
- Licencia del proyecto.
- Verificación en iOS (requiere Mac con Xcode o iPhone físico con Expo Go).
- Framework de pruebas, cuando haya comportamiento que probar.
- Todas las funcionalidades de producto, en sus actividades correspondientes.
