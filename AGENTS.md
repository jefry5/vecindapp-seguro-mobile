# AGENTS.md — VecindApp Seguro (móvil)

Instrucciones para agentes de IA y personas que trabajan en este repositorio. Mantén este archivo
breve; el detalle vive en los documentos enlazados.

## Propósito

App móvil única de VecindApp Seguro para los roles **negocio** y **autoridad**, con navegación y
funciones según el rol. El backend y el modelo están en un repositorio Python independiente.
Estado actual (ME-65, en curso): foundations, componentes base y navegación del acceso
(`src/app/(auth)/`, `src/features/auth/`), del negocio (`src/app/(business)/`,
`src/features/business/`) y de la autoridad (`src/app/autoridad/`, `src/features/authority/`).
El **acceso está integrado con el backend** (login, registros, invitación, sesión y cierre); el
cliente HTTP común vive en `src/shared/api/` y el rol lo decide el servidor. Negocio, cámaras, alertas,
incidencias, decisiones y avisos también usan el backend; no queda contenido simulado. Las
notificaciones push (`src/features/notifications/`) requieren compilación de desarrollo.

## Stack

Expo SDK 58 (flujo administrado) · React Native 0.88 · React 19.3 · TypeScript 6 estricto ·
Expo Router · ESLint (`eslint-config-expo`) · Prettier · npm 11 · Node ≥ 22.13.
Plataformas: Android e iOS (web desactivada).

Expo cambia en cada SDK: antes de usar una API de Expo/React Native consulta la documentación de la
versión instalada (`https://docs.expo.dev/versions/v58.0.0/`, índice: `https://docs.expo.dev/llms.txt`).
No confíes en la memoria.

## Estructura

```
src/app/        Rutas y layouts de Expo Router (solo declaración de rutas)
src/features/   Módulos de producto (se crean al necesitarse; ver src/features/README.md)
src/shared/     Código usado por 2+ módulos: theme/ (foundations) y components/ (componentes base)
src/env.d.ts    Tipos de variables EXPO_PUBLIC_*
assets/         Recursos estáticos (iconos/splash provisionales)
docs/           Documentación del proyecto
.agents/skills/ Skills locales para agentes
```

## Comandos (comprobados)

```bash
npm ci                    # instalación reproducible
npm start                 # servidor de desarrollo (Metro)
npm run android           # abre en emulador/dispositivo Android con Expo Go
npm run ios               # abre en simulador iOS (requiere macOS + Xcode)
npm run lint              # ESLint (expo lint)
npm run typecheck         # tsc --noEmit
npm run format:check      # comprobar formato
npm run format            # aplicar formato
npm run doctor            # expo-doctor: compatibilidad de dependencias y config
npm run export:check      # bundles JS Android+iOS en dist/ (no es build nativo)
npm run check             # lint + typecheck + format:check
```

## Convenciones de código

- TypeScript estricto (`strict`, `noUncheckedIndexedAccess`). Sin `any` ni `@ts-ignore` sin
  justificación escrita.
- Código autodescriptivo: nombres claros antes que comentarios. Comenta solo lo que el código no
  explica por sí mismo (un porqué no evidente), en una línea breve y directa.
- Componentes funcionales y hooks. Respeta las reglas de hooks (lint las verifica). React Compiler
  está activo: no añadas `useMemo`/`useCallback` por defecto.
- Imports internos con alias `@/` (`@/features/...`, `@/assets/...`); relativos solo dentro del
  mismo módulo. Nombres de archivo en `kebab-case`.
- Estilos con `StyleSheet.create` usando los tokens de `@/shared/theme` (color, tipografía,
  espaciado, radios, sombras, tamaños), extraídos de Figma. No uses valores visuales fijos ni
  inventes tokens: si falta uno, se define primero en Figma. Detalle: `src/shared/theme/README.md`.
- **Componentes compartidos**: extrae a `src/shared/` solo cuando dos o más módulos lo usan de
  verdad. No crees componentes, hooks o servicios genéricos «por si acaso». Los componentes base
  de Figma ya existen en `@/shared/components`: reutilízalos antes de crear otros. Excepción
  acordada en ME-65: el cliente HTTP común (`@/shared/api`) vive en `shared/` desde el primer
  módulo integrado, porque la sesión lo alimenta para toda la app.

## Expo Router

- Cada archivo en `src/app/` es una ruta; `_layout.tsx` define navegadores. Grupos `(nombre)` para
  organizar sin afectar la URL.
- Los archivos de ruta solo importan y renderizan pantallas de `src/features/`; la lógica de negocio
  no vive en `src/app/`.
- No inventes rutas del producto ni la navegación por roles: se definen en su actividad y diseño.
- `src/app/(auth)/` declara el acceso (bienvenida, inicio de sesión, recuperación y registro).
- `src/app/(business)/` declara las pestañas del negocio (`expo-router/ui`): Inicio, Cámaras,
  Alertas y Negocio. Cámaras, Alertas y Negocio tienen su propia pila con `index` como ancla; al
  navegar desde otra pestaña usa `withAnchor: true` para que la lista quede debajo.
- `src/app/autoridad/` declara las pestañas de la autoridad en `(tabs)/` (Inicio, Incidencias,
  Historial y Cuenta) y la guía de revisión fuera de ellas. Cómo añadir pantallas y volver atrás:
  [docs/navegacion.md](docs/navegacion.md).

## Dependencias y configuración

- Añade dependencias con `npx expo install <paquete>` (resuelve versiones compatibles con el SDK)
  y ejecuta `npm run doctor` después. Instala solo lo que la actividad requiere.
- Configuración nativa declarativa en `app.json` y config plugins. **No ejecutes
  `npx expo prebuild` ni crees/modifiques `android/` o `ios/`** sin una necesidad concreta acordada.
- Variables públicas `EXPO_PUBLIC_*`: se incrustan en el bundle, **nunca secretos**. Tipar en
  `src/env.d.ts` y documentar en `.env.example`.
- No inventes identificadores de app, cuentas, propietarios de Expo, proyectos EAS ni credenciales.
- Expo Go ≠ compilación de desarrollo ≠ compilación distribuible. Push y módulos nativos propios se
  validan en compilación de desarrollo. Detalle: [docs/entornos-y-compilaciones.md](docs/entornos-y-compilaciones.md).

## Reglas del producto

Lee [docs/producto.md](docs/producto.md) antes de cualquier funcionalidad. Esenciales: el backend
autoriza (ocultar controles no autoriza); el negocio no decide incidencias; detección, decisión,
entrega y lectura son estados distintos; no mostrar éxito sin respuesta válida; sin rastreo continuo.

## Antes de integrar o diseñar

- **Endpoints**: consulta el contrato acordado con el backend. No inventes contratos, respuestas
  ni permisos. Skill: `integrar-contrato-api`.
- **Pantallas**: consulta solo los nodos pertinentes de
  [Figma](https://www.figma.com/design/OMYP2CdUHAkNRiLGiaMTlV/Proyecto-ME). Skill:
  `implementar-pantalla-figma`.
- **Mocks** (solo si la actividad los autoriza): marcarlos como simulación, ajustarlos al contrato,
  reemplazarlos al existir el endpoint y nunca presentarlos como integración funcional.

## Accesibilidad y dispositivo

- `accessibilityLabel`, `accessibilityRole` y estado en elementos interactivos; orden de foco
  lógico; prueba con TalkBack/VoiceOver cuando cambie la UI.
- Respeta el tamaño de texto del sistema (no bloquees el escalado); ofrece alternativas a gestos.
- Áreas seguras (`react-native-safe-area-context`), teclado virtual y pantallas pequeñas/grandes.
- Solicita permisos del dispositivo solo cuando la funcionalidad los usa, y gestiona el rechazo.
  Skill: `integrar-capacidad-dispositivo`.

## Forma de trabajo

- Cambios pequeños y centrados en la actividad solicitada; no toques lo ajeno.
- Verificación proporcional: como mínimo `npm run check`; `npm run doctor` al cambiar
  dependencias/config; `npm run export:check` al cambiar la configuración de build.
- Actualiza README/AGENTS/docs cuando cambien comandos o convenciones.
- **No inventes resultados.** No declares pruebas en dispositivo/plataforma que no se ejecutaron;
  indica lo pendiente.
- Antes de un commit usa la skill `revisar-calidad-commit`.
- Commits en inglés: `tipo(ME-ID): descripción` (p. ej. `feat(ME-21): add business alert list`).
  Tipos: `feat`, `fix`, `chore`, `docs`, `refactor`, `test`, `build`, `ci`.

## Skills locales

En `.agents/skills/<nombre>/SKILL.md` (fuente canónica). Claude Code las descubre mediante los
punteros de `.claude/skills/`; otros agentes compatibles leen `.agents/skills/` directamente.

| Skill                            | Cuándo usarla                                                         |
| -------------------------------- | --------------------------------------------------------------------- |
| `implementar-pantalla-figma`     | Implementar o ajustar una pantalla a partir de Figma                  |
| `integrar-contrato-api`          | Conectar la app a un endpoint del backend                             |
| `integrar-capacidad-dispositivo` | Notificaciones, ubicación, video, sonido, vibración, enlaces externos |
| `revisar-calidad-commit`         | Antes de cada commit                                                  |
