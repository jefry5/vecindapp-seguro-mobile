# Navegación: añadir pantallas y volver atrás

Guía práctica de Expo Router en esta app. Las rutas viven en `src/app/` y solo declaran qué
pantalla se muestra; la pantalla vive en `src/features/<modulo>/screens/`.

## Mapa de rutas

| Grupo                | URL                       | Contenido                                                        |
| -------------------- | ------------------------- | ---------------------------------------------------------------- |
| `(auth)/`            | `/`, `/iniciar-sesion`, … | Bienvenida, inicio de sesión, recuperación y registros           |
| `(business)/`        | `/inicio`, `/camaras`, …  | Pestañas del negocio: Inicio, Cámaras, Alertas, Negocio          |
| `autoridad/(tabs)/`  | `/autoridad/inicio`, …    | Pestañas de la autoridad: Inicio, Incidencias, Historial, Cuenta |
| `autoridad/guia.tsx` | `/autoridad/guia`         | Guía de revisión, sin barra de pestañas (así está en Figma)      |

Los grupos entre paréntesis organizan sin cambiar la URL. Las rutas de la autoridad llevan el
prefijo `/autoridad` para no chocar con `/inicio` del negocio.

## Añadir una pantalla

1. Crea la pantalla en el módulo, por ejemplo
   `src/features/authority/screens/report-screen.tsx`, con `ScreenLayout` y `SectionHeader` de
   `@/shared/components`, y expórtala en `src/features/authority/index.ts`.
2. Crea la ruta dentro de la pila de la pestaña a la que pertenece. El archivo solo reexporta:

   ```tsx
   // src/app/autoridad/(tabs)/cuenta/reporte.tsx  →  /autoridad/cuenta/reporte
   import { ReportScreen } from '@/features/authority';

   export default ReportScreen;
   ```

   Para un parámetro usa una carpeta o archivo `[nombre]`, como
   `incidencias/[incidenciaId]/index.tsx`, y léelo con `useLocalSearchParams`.

3. Navega con rutas tipadas. Si TypeScript no reconoce la ruta nueva, ejecuta `npm start` una vez
   para regenerar `.expo/types/router.d.ts`.

   ```tsx
   router.push('/autoridad/cuenta/reporte');
   router.push({
     pathname: '/autoridad/incidencias/[incidenciaId]',
     params: { incidenciaId: incident.id },
   });
   ```

4. Una pestaña nueva requiere un `TabTrigger` en el `_layout.tsx` de las pestañas y una carpeta con
   su propio `_layout.tsx` de pila (copia el de `incidencias/`).

## Volver atrás

| Necesidad                                             | Llamada                                        |
| ----------------------------------------------------- | ---------------------------------------------- |
| Volver a la pantalla anterior (flecha de la cabecera) | `router.back()` en `onBack` de `SectionHeader` |
| Volver a una pantalla concreta de la pila             | `router.dismissTo('/autoridad/historial')`     |
| Cambiar de pestaña sin apilar                         | `router.navigate('/autoridad/historial')`      |
| Abrir el detalle de otra pestaña                      | `router.push(href, { withAnchor: true })`      |
| Entrar al perfil tras iniciar sesión o registrarse    | `router.replace(homeHrefFor(account.role))`    |

Cada pila de pestaña declara `unstable_settings = { anchor: 'index' }`. Con `withAnchor: true`, la
lista de esa pestaña queda debajo del detalle, así que «volver» lleva a la lista y no a la pestaña
de origen. Ejemplo: en Incidencias, «Evento revisado» abre `/autoridad/historial/[id]` con ancla, y
volver muestra Historial. La pila de acceso `(auth)/` también ancla `index`, así que la bienvenida
queda debajo del inicio de sesión y «volver» no sale de la app.

El botón atrás de Android y el gesto de iOS ejecutan `router.back()`: no hace falta código extra.

## Sesión y perfiles

- `src/app/_layout.tsx` restaura la sesión guardada antes de mostrar rutas (el splash espera).
- `(business)/_layout.tsx` y `autoridad/_layout.tsx` envuelven su navegador en `RoleGate`
  (`@/features/auth`). Sin sesión, al cerrarla o al vencer (401), redirige a `/iniciar-sesion` con
  ancla; con otro rol, al inicio de ese rol. No hace falta navegar a mano tras `signOut()`.
- La bienvenida redirige al inicio del perfil si ya hay sesión.
- Ocultar una ruta no autoriza nada: el backend aplica los permisos.

## Reglas

- Las pantallas raíz de una pestaña no muestran flecha de volver, salvo que Figma la tenga.
- No inventes rutas: cada pantalla nueva sale de su actividad y de Figma.
- Los datos de ejemplo van en `simulation/` del módulo y se marcan como SIMULACIÓN.
