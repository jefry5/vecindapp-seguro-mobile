# Componentes base

Componentes reutilizables de «01 — Components» en Figma, construidos solo con `@/shared/theme`.
Importa desde `@/shared/components`.

| Componente         | Figma                     | Estados                                                |
| ------------------ | ------------------------- | ------------------------------------------------------ |
| `Button`           | Button                    | primary, secondary, ghost · default, pressed, disabled |
| `TextField`        | Text Field                | default, focused, error, disabled · standard, compact  |
| `OtpCell`          | OTP Cell                  | empty, filled, focused                                 |
| `Checkbox`         | Checkbox / Keep session   | checked, unchecked                                     |
| `FilterChip`       | App / Filter chip         | selected, unselected                                   |
| `CountBadge`       | Badge / Alert count       | neutral, active                                        |
| `SignalStatus`     | Signal Status             | normal, attention, critical                            |
| `FeedbackToast`    | Toast / Feedback          | error, warning                                         |
| `SuccessToast`     | Toast / Session           | —                                                      |
| `SectionHeader`    | App / Section header      | con o sin volver, contexto y descripción               |
| `BackHeader`       | App / Back Header         | —                                                      |
| `ProgressBar`      | Progress Bar              | progreso 0–1                                           |
| `LoadingIndicator` | Loading Indicator         | animado; estático con «reducir movimiento»             |
| `InfoBanner`       | Info Banner               | —                                                      |
| `FeedbackBanner`   | Feedback Banner           | info, error, warning, success                          |
| `ConnectionGate`   | Network / Connection gate | modal, fullscreen · offline, checking                  |

Los elementos táctiles de 44 px en Figma amplían su área con `hitSlop` hasta `sizes.minTouchTarget`.

`ConnectionGate` aún no detecta la red: mostrarlo según la conexión es una capacidad del
dispositivo pendiente.

Compartidos entre acceso, negocio y autoridad (no son componentes base de Figma):

| Componente                                                      | Uso                                                               |
| --------------------------------------------------------------- | ----------------------------------------------------------------- |
| `TextLink`                                                      | Enlace de texto en cuatro pesos (`TextLinkWeight`)                |
| `ResultState`                                                   | Estado de resultado o vacío con icono (success, neutral, pending) |
| `LocationPicker`                                                | Ubicación del negocio; mapa y ubicación aún sin integrar          |
| `StoreIcon`                                                     | Icono de tienda                                                   |
| `ScreenLayout`                                                  | Pantalla con pestañas: contenido desplazable y acciones fijas     |
| `AppTabBar` / `AppTabButton`                                    | Barra de pestañas y botón con icono y estado seleccionado         |
| `BrandHeader`, `GuidedStartCard`, `StartRoadmap`                | Inicio guiado de cada rol                                         |
| `AlertCard`, `RecordCard`, `FilterRow`, `StatusPill`            | Listas de alertas e incidencias                                   |
| `InfoList`, `EvidencePreview`, `ContextPanel`                   | Detalle, evidencia y contexto                                     |
| `NotificationSettings`, `SignOutConfirmation`                   | Pantallas de cuenta comunes a ambos roles                         |
| Iconos (`CameraIcon`, `BellIcon`, `LockIcon`, `WifiOffIcon`, …) | Trazos exportados de Figma                                        |
