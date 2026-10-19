---
name: revisar-calidad-commit
description: Revisión de calidad previa a un commit en VecindApp Seguro móvil. Úsala siempre antes de crear un commit o cuando se pida revisar cambios pendientes, el diff o si algo está listo para confirmarse.
---

# Revisar calidad antes de un commit

## Fuentes

- `git status` y `git diff` (incluido `git diff --staged`).
- [AGENTS.md](../../../AGENTS.md): convenciones y formato de commit.
- `package.json` (scripts) y `app.json`.

## Procedimiento

1. **Diff**: revisa cada archivo cambiado. Todo debe pertenecer a la actividad (ME-ID). Cambios
   ajenos se dejan sin preparar (no se revierten).
2. **Archivos excluidos**: ninguno de `node_modules/`, `.expo/`, `dist/`, `android/`, `ios/`,
   `.env`, `*.jks`, `*.keystore`, `*.p8`, `*.p12`, `*.key`, `*.pem`, `*.mobileprovision`,
   `google-services.json`, `GoogleService-Info.plist`, logs ni capturas temporales.
3. **Secretos**: busca tokens, contraseñas, claves o URLs con credenciales en el diff
   (`git diff --staged | grep -iE "secret|token|password|api[_-]?key|BEGIN .*PRIVATE"`). Recuerda
   que `EXPO_PUBLIC_*` es público.
4. **Comprobaciones**: `npm run check` (lint + tipos + formato).
5. **Dependencias** (si cambió `package.json`/`package-lock.json`): instaladas con
   `npx expo install`, `npm run doctor` sin problemas, `package-lock.json` incluido y coherente
   (`npm ci` funciona).
6. **Configuración de build** (si cambió `app.json`, plugins o metro/babel): `npm run export:check`.
7. **Cambios visuales**: ejecución real en emulador/dispositivo, comparación con Figma y revisión
   de accesibilidad (etiquetas, roles, texto grande, lector de pantalla). Registra la plataforma.
8. **Documentación**: si cambiaron comandos, estructura o convenciones, actualiza README,
   AGENTS.md o `docs/`.
9. **Mensaje**: inglés, `tipo(ME-ID): descripción` en imperativo y minúsculas,
   p. ej. `fix(ME-30): prevent duplicate authority decision on retry`.

## Restricciones

- No uses `--no-verify` ni alteres la identidad Git del autor.
- No hagas push ni cambies protecciones de rama salvo petición explícita.
- No afirmes comprobaciones o pruebas en dispositivo que no se ejecutaron.

## Verificaciones

- Salida de `npm run check` (y de `doctor`/`export:check` cuando aplique) sin errores.
- `git status` final muestra solo lo esperado.

## Finalización

- Commit creado con el formato correcto y solo con cambios de la actividad.
- Resumen al usuario: comprobaciones ejecutadas con resultado, plataformas realmente probadas y
  pendientes.
