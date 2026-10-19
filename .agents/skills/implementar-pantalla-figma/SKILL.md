---
name: implementar-pantalla-figma
description: Implementa o ajusta una pantalla o componente visual de VecindApp Seguro a partir del diseño de Figma. Úsala cuando la actividad pida construir una pantalla, aplicar un diseño, o el usuario comparta un enlace de Figma del proyecto ME. No la uses para cambios sin componente visual.
---

# Implementar pantallas desde Figma

## Fuentes

1. La actividad (ME-ID) y su alcance: qué pantalla, qué rol (negocio/autoridad), qué estados.
2. Figma: https://www.figma.com/design/OMYP2CdUHAkNRiLGiaMTlV/Proyecto-ME — **solo los nodos
   pertinentes** (pide el enlace con `node-id` si no lo tienes). Con el MCP de Figma: `fileKey`
   `OMYP2CdUHAkNRiLGiaMTlV`, `node-id` con `-` convertido a `:`. Sin MCP, pide capturas.
3. [docs/producto.md](../../../docs/producto.md) para las reglas que afectan a la pantalla.
4. Código existente: `src/features/`, `src/shared/` (si existe) — busca qué reutilizar.
5. Docs del SDK instalado: https://docs.expo.dev/versions/v58.0.0/

## Procedimiento

1. Delimita los nodos de Figma a consultar; no recorras el archivo completo.
2. Inventaría los **estados** que muestra o implica el diseño: carga, vacío, error, sin conexión,
   permiso denegado, éxito, deshabilitado. Si el diseño no cubre uno necesario, pregunta o déjalo
   anotado; no inventes la decisión de diseño.
3. Busca componentes existentes y reutilízalos. Extrae a `src/shared/` solo lo que ya usen 2+
   módulos.
4. Coloca la pantalla en `src/features/<modulo>/` y crea/actualiza la ruta en `src/app/` solo
   para importarla. La ruta no contiene lógica de negocio.
5. Si el diseño define colores/tipografía reutilizables y aún no hay tokens, propón crearlos en
   la actividad correspondiente en lugar de dispersar valores fijos.
6. Implementa con `StyleSheet`, áreas seguras (`react-native-safe-area-context`), teclado
   (`KeyboardAvoidingView` o equivalente, con prueba real) y diseño flexible para tamaños de
   pantalla.
7. Accesibilidad: `accessibilityRole`, `accessibilityLabel`, `accessibilityState`, orden de foco,
   objetivos táctiles ≥ 44–48 pt, escalado de texto del sistema, alternativa a cada gesto.
8. Considera diferencias Android/iOS: botón atrás de Android, gestos de retroceso, estilos de
   barra de estado, sombras (`elevation` vs `shadow*`), fuentes del sistema.
9. Si la pantalla consume datos, aplica también la skill `integrar-contrato-api`.

## Restricciones

- Un prototipo o simulación de Figma **no demuestra** una integración real.
- No inventes textos legales, rutas del producto ni flujos de rol que el diseño no define.
- No añadas librerías de UI sin justificarlo y sin `npx expo install` + `npm run doctor`.
- No muestres información sensible en notificaciones o en la pantalla bloqueada.
- No crees mocks salvo que la actividad lo autorice (y entonces márcalos como simulación).

## Verificaciones

- `npm run check` (lint, tipos, formato).
- Ejecuta la app (`npm start` / `npm run android`) y compara con Figma en al menos un tamaño de
  pantalla; registra en qué plataforma y dispositivo/emulador se comprobó.
- Revisa cada estado identificado, el teclado abierto, el texto grande y un lector de pantalla
  si la pantalla es interactiva.
- Lo que no se haya podido probar (p. ej. iOS sin Mac) se declara como pendiente.

## Finalización

- La pantalla coincide con los nodos consultados y cubre sus estados.
- Comprobaciones pasan y la verificación visual está registrada con plataforma real.
- Las desviaciones del diseño o decisiones abiertas están documentadas en la entrega.
