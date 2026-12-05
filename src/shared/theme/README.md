# Foundations de diseño

Tokens reutilizables de VecindApp Seguro. Son la **única fuente de verdad** visual del código:
pantallas y componentes no declaran colores, tamaños de fuente, espaciados, radios ni sombras con
valores fijos.

Desde el rediseño visual (rama `feature/ui-refresh`) el sistema ya no se deriva de Figma: se
mantiene aquí, alineado con el panel web (`vecindapp-seguro-web`, `src/styles/global.css`) y con
las skills de Expo `expo-design-system`, `expo-native-ui` y `expo-animation`.

| Archivo         | Contenido                                                            |
| --------------- | -------------------------------------------------------------------- |
| `colors.ts`     | `palette`, `signalColors` y `overlayColors`; misma paleta que la web |
| `typography.ts` | `typography` y `fontFamily` (Public Sans, la familia del panel web)  |
| `spacing.ts`    | `spacing`                                                            |
| `radius.ts`     | `radius`: `xs` 4 · `sm` 6 · `md` 8 · `lg` 10 · `xl` 12 · `xxl` 16    |
| `shadows.ts`    | `shadows`: `elevation01` (tarjeta), `raised` (toast), `overlay`      |
| `motion.ts`     | `motion` (duraciones, escala al pulsar) y `easing` (curvas)          |
| `sizes.ts`      | `sizes` (área táctil mínima)                                         |

## Uso

```tsx
import { StyleSheet } from 'react-native';
import { palette, radius, shadows, spacing, typography } from '@/shared/theme';

const styles = StyleSheet.create({
  card: {
    backgroundColor: palette.neutral[0],
    borderRadius: radius.xl,
    borderCurve: 'continuous',
    borderWidth: 1,
    borderColor: palette.neutral[200],
    padding: spacing[16],
    ...shadows.elevation01,
  },
  title: { ...typography.heading20, color: palette.neutral[900] },
});
```

## Reglas

- **Fuente**: Public Sans se carga en `src/app/_layout.tsx`. Cada peso es un archivo, así que el
  peso se elige con `fontFamily` (`fontFamily.semiBold`), nunca con `fontWeight`.
- **Legibilidad**: el texto mínimo es 12 px y solo para etiquetas cortas; ayudas y descripciones
  usan 13 px o más. El texto secundario usa `neutral[600]` (no `neutral[500]`) sobre fondos claros.
- **Tarjetas**: borde `neutral[200]` + `shadows.elevation01`, esquinas `radius.xl` con
  `borderCurve: 'continuous'`. Las sombras son `boxShadow`, nunca `elevation`.
- **Estado activo**: azul de marca (`brand[600]`/`brand[50]`); la severidad usa danger/attention
  con franja lateral e insignia, como la bandeja de la web.
- **Movimiento**: usa `motion`/`easing` y las entradas de `@/shared/components/entering`. Todo
  respeta «reducir movimiento». No se animan los cambios de pestaña.
- El color nunca es el único canal de información: acompaña cada estado con texto.
- Respeta `sizes.minTouchTarget` (48) en elementos interactivos y no bloquees el escalado de texto.
