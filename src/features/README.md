# Funcionalidades por módulo

Aquí crecerá la lógica de producto, una carpeta por módulo (por ejemplo `src/features/<modulo>/`),
creada solo cuando una actividad la necesite. Cada módulo contiene sus pantallas (componentes que
las rutas de `src/app/` importan), componentes, hooks y acceso a datos propios.

- Los archivos de `src/app/` se limitan a declarar rutas/layouts y delegar en estos módulos.
- Lo que usen dos o más módulos se mueve a `src/shared/` (los foundations de diseño ya viven en `src/shared/theme/`).
- No crees carpetas vacías ni ejemplos anticipados.
