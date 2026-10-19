---
name: integrar-capacidad-dispositivo
description: Integra capacidades nativas del dispositivo en VecindApp Seguro (notificaciones push/locales, ubicación, mapas, reproducción de video, sonido, vibración, apertura de Google Maps/Waze u otros enlaces externos). Úsala cuando una actividad requiera un permiso del sistema, un módulo nativo o abrir otra app.
---

# Integrar capacidades del dispositivo

Estado actual: **ninguna capacidad nativa instalada ni permiso solicitado**. No hay
`expo-dev-client`, EAS, identificadores de app ni credenciales de push.

## Fuentes

1. Documentación del módulo para el SDK instalado: https://docs.expo.dev/versions/v58.0.0/
   (confirma que la versión de `expo` en `package.json` sigue siendo 58).
2. [docs/entornos-y-compilaciones.md](../../../docs/entornos-y-compilaciones.md): Expo Go vs
   compilación de desarrollo, push, prebuild, pendientes de identificadores.
3. [docs/producto.md](../../../docs/producto.md): ubicación registrada del establecimiento (sin
   rastreo continuo), radio configurable, pantalla bloqueada sin datos sensibles, retorno desde
   mapas, sonido/vibración sujetos a preferencias del sistema.

## Procedimiento

1. Elige preferentemente un módulo de Expo. Instálalo con `npx expo install <paquete>` y ejecuta
   `npm run doctor`.
2. Determina si funciona en **Expo Go** o exige **compilación de desarrollo** (módulo nativo no
   incluido, config plugin propio, push remotas). Si exige compilación de desarrollo y faltan
   identificadores/cuentas, detente y repórtalo como bloqueo; no los inventes.
3. Declara la configuración en `app.json` (config plugin, textos de uso de permisos en español
   claros sobre el motivo). No ejecutes `prebuild` ni edites `android/`/`ios/`.
4. Pide **solo** los permisos que la funcionalidad usa, en el momento en que se necesitan y tras
   explicar el motivo. Nada de permisos al arrancar «por si acaso».
5. Gestiona rechazo, rechazo permanente («no volver a preguntar»), permisos limitados (ubicación
   aproximada, notificaciones provisionales en iOS) y revocación desde ajustes; ofrece la vía
   para abrir los ajustes del sistema.
6. Gestiona el ciclo de vida: retorno desde otra app (Maps/Waze, ajustes) con `AppState`,
   conservando el estado pertinente de la pantalla.
7. Específico por capacidad:
   - **Notificaciones**: canal de Android con importancia adecuada; contenido sin datos sensibles
     en pantalla bloqueada; tocar la notificación lleva a la pantalla correcta; sonido y vibración
     respetan permisos y preferencias.
   - **Ubicación**: usar la ubicación registrada del establecimiento; no rastreo continuo ni en
     segundo plano salvo decisión explícita del producto.
   - **Enlaces externos**: comprobar si la app (Google Maps/Waze) está disponible y ofrecer
     alternativa.
   - **Video/evidencia**: solo con acceso autorizado; estados de carga y error.

## Restricciones

- Expo Go **no** valida push ni módulos nativos ajenos a Expo Go.
- No configures EAS, FCM/APNs ni cuentas sin que se hayan proporcionado.
- No declares una capacidad probada si solo se exportó el bundle o se probó en simulador cuando
  hace falta hardware real.

## Verificaciones

- `npm run check` y `npm run doctor`.
- Prueba en el entorno adecuado y registra plataforma, versión de SO y dispositivo/emulador:
  permiso concedido, denegado y revocado; primer plano, segundo plano y app cerrada (push);
  pantalla bloqueada; retorno desde la otra app.
- Push en iOS: dispositivo físico con compilación de desarrollo. Lo no probado se declara
  pendiente.

## Finalización

- Permisos mínimos declarados y gestionados en todos sus estados.
- Configuración declarativa en `app.json`; sin carpetas nativas versionadas.
- Verificación en dispositivo registrada o pendiente explícito, y documentación actualizada.
