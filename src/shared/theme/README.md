# Foundations de diseño

Tokens reutilizables de VecindApp Seguro (ME-64). Son la **única fuente de verdad** visual del
código: pantallas y componentes no deben declarar colores, tamaños de fuente, espaciados, radios
ni sombras con valores fijos.

Origen: [Figma · Proyecto-ME](https://www.figma.com/design/OMYP2CdUHAkNRiLGiaMTlV/Proyecto-ME),
página «00 — Foundations» (variables `VecindApp / Color` y `VecindApp / Dimension`, estilos de
texto y el estilo de efecto `Elevation/01`).

| Archivo         | Contenido                                                     | Origen en Figma                      |
| --------------- | ------------------------------------------------------------- | ------------------------------------ |
| `colors.ts`     | `palette`, `signalColors` y `overlayColors` (velo de bloqueo) | `VecindApp / Color`, nodo 59:914     |
| `typography.ts` | `typography`, `fontFamily`, `fontWeight`                      | Estilos Display, Heading, Body, ...  |
| `spacing.ts`    | `spacing`                                                     | `VecindApp / Dimension` → `Space/*`  |
| `radius.ts`     | `radius`                                                      | `VecindApp / Dimension` → `Radius/*` |
| `shadows.ts`    | `shadows`                                                     | Estilo de efecto `Elevation/01`      |
| `sizes.ts`      | `sizes` (área táctil mínima)                                  | Principios de implementación         |

## Uso

```tsx
import { StyleSheet } from 'react-native';
import { palette, radius, shadows, spacing, typography } from '@/shared/theme';

const styles = StyleSheet.create({
  card: {
    backgroundColor: palette.neutral[0],
    borderRadius: radius[16],
    padding: spacing[16],
    ...shadows.elevation01,
  },
  title: { ...typography.heading20, color: palette.neutral[900] },
});
```

## Reglas

- Las claves replican los nombres de Figma (`Space/16` → `spacing[16]`, `Heading/24` →
  `typography.heading24`) para que la trazabilidad sea directa.
- No añadas ni cambies valores sin que existan antes en Figma. Si el diseño cambia, actualiza
  primero Figma y después este directorio.
- El color nunca es el único canal de información: acompaña cada estado con texto.
- Respeta `sizes.minTouchTarget` (48) en elementos interactivos y no bloquees el escalado de texto.

## Fuente

Figma usa **Inter**, que no está incluida en la app. `fontFamily.base` usa la fuente del sistema,
la alternativa disponible más cercana: SF Pro en iOS y Roboto en Android. Tamaños, pesos e
interlineados se mantienen exactos a Figma.

## Pendiente

- De los estilos `Signal/*` de Figma solo se incorporan los que usan los componentes base y las
  pantallas implementadas. El resto y los `Web / *` quedan fuera hasta que se necesiten.
- `brandWordmark18` (marca de la bienvenida), `groupTitle18` (títulos de grupo del menú Negocio),
  `timelineStep13` (pasos de la trazabilidad de una alerta) y `metric21` (cifras del resumen de
  Inicio) son valores de Figma sin estilo de texto; diseño debería crear los estilos.
- Algunos componentes de Figma usan colores sin variable. Si están a ΔE ≤ 7 de un token existente
  se usa ese token; si no, se añadió como paso nuevo de su familia (brand 200/300/800, neutral 600
  y 100/200/500/800 en success, warning y danger). Diseño debería crear esas variables en Figma.
