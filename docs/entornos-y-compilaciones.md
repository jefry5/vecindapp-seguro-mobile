# Entornos de ejecución, compilaciones y configuración

## Tres formas de ejecutar la app

| Modo                                              | Para qué sirve                                                                                             | Cómo                                                                                        | Límite                                                                                                           |
| ------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| **Expo Go**                                       | Comprobaciones rápidas de JS/UI con módulos incluidos en Expo Go.                                          | `npm start` y escanear el QR, o `npm run android` con emulador.                             | Solo incluye los módulos nativos de Expo Go del SDK 58. No sirve para validar push ni librerías nativas propias. |
| **Compilación de desarrollo** (development build) | Probar capacidades nativas: notificaciones push, librerías con código nativo, configuración nativa propia. | `npx expo run:android` / `npx expo run:ios` en local, o EAS Build con perfil `development`. | Android configurado (`pe.vecindapp.seguro`, proyecto EAS `jefry5s-team/vecindapp-seguro`). iOS pendiente.        |
| **Compilación distribuible**                      | Entrega a testers o tiendas.                                                                               | EAS Build / builds locales firmados.                                                        | **No configurada.** Requiere identificadores definitivos, credenciales de firma y cuentas de tienda.             |

`npm run export:check` genera los bundles JS de Android e iOS en `dist/`. Una exportación correcta
**no** es una compilación nativa ni una prueba en dispositivo.

## Notificaciones push

Integradas en Android (detalle en [integracion-backend.md](integracion-backend.md#notificaciones-push-n1)):

- Deben probarse en una **compilación de desarrollo** instalada; **Expo Go no es validación
  suficiente** (en Android, Expo Go no admite push remotas desde el SDK 53).
- Android: la clave FCM V1 está subida a EAS (credenciales de `pe.vecindapp.seguro`).
  `google-services.json` **no se versiona**: ponlo fuera del repo e indica su ruta en
  `GOOGLE_SERVICES_FILE` (`.env`); `app.config.ts` la pasa a la compilación.
- iOS requiere una cuenta de Apple Developer, clave APNs y, preferentemente, un dispositivo físico.
- El `projectId` de EAS está en `app.json` (`extra.eas.projectId`).
- Validar con la app en primer plano, en segundo plano, cerrada y con la pantalla bloqueada
  (sin información sensible visible).

### Compilar la versión de desarrollo en Windows

```bash
# JAVA_HOME = JDK de Android Studio (…\Android Studio\jbr); con el emulador abierto:
npx expo run:android          # compila, instala y arranca Metro
npx expo start --dev-client   # siguientes veces, si la app ya está instalada
```

Si falla con `ninja: error: mkdir(...): No such file or directory`, son rutas de más de 260
caracteres: instala CMake 4.x en Android Studio (SDK Manager → SDK Tools → CMake) y añade a
`android/local.properties` `cmake.dir=<SDK>/cmake/<versión>` (su `ninja` admite rutas largas).
`android/` se regenera y no se versiona.

## Prebuild y proyectos nativos

El proyecto usa el flujo administrado (Continuous Native Generation). `android/` e `ios/` no se
versionan y están en `.gitignore`. No ejecutes `npx expo prebuild` ni edites proyectos nativos sin
una necesidad concreta; la configuración nativa se declara en `app.json` y en config plugins.

## Variables de entorno

- Copia `.env.example` a `.env` (no versionado). Expo carga `.env` automáticamente.
- Solo las variables con prefijo `EXPO_PUBLIC_` llegan al código de la app y **se incrustan en el
  bundle**: cualquiera puede extraerlas. **Nunca** pongas secretos, tokens ni credenciales.
- Los tipos de las variables están en `src/env.d.ts`. Al añadir una variable, actualiza ese archivo
  y `.env.example`.
- Tras cambiar `.env`, reinicia el servidor (`npx expo start --clear` si persiste el valor antiguo).
- Acceso: `process.env.EXPO_PUBLIC_NOMBRE` con la forma literal completa (Expo la reemplaza en
  tiempo de compilación; la desestructuración no funciona).

### Dirección del backend

`EXPO_PUBLIC_API_BASE_URL` es la URL raíz del backend, **sin** `/api/v1` (el cliente de
`src/shared/api/` lo añade). Si falta, el acceso muestra «No pudimos conectarnos al servicio».
`localhost` se resuelve en el propio dispositivo, no en tu equipo:

| Dónde corre la app    | Valor típico para un backend en tu equipo               |
| --------------------- | ------------------------------------------------------- |
| Emulador Android      | `http://10.0.2.2:<puerto>` (alias del equipo anfitrión) |
| Simulador iOS (macOS) | `http://localhost:<puerto>` (comparte la red del Mac)   |
| Dispositivo físico    | `http://<IP-LAN-del-equipo>:<puerto>`, misma red Wi-Fi  |

Para dispositivos físicos y emuladores, el backend debe escuchar en `0.0.0.0` (no solo en
`127.0.0.1`) y el cortafuegos debe permitir el puerto. Android bloquea HTTP sin cifrar en
compilaciones de producción; usa HTTPS fuera del desarrollo local.

## Pendientes de definición (no inventar)

- `ios.bundleIdentifier` (Android ya usa `pe.vecindapp.seguro`).
- Esquema de enlaces profundos definitivo (`scheme` actual es provisional del generador).
- `eas.json` y perfiles de EAS Build.
- Cuentas de Apple Developer y Google Play. El keystore de subida de Android está fuera del repo.
- Push en iOS (APNs).
- Iconos y splash definitivos (los actuales son provisionales; ver `assets/README.md`).
