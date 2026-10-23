# Componentes base

Componentes reutilizables de «01 — Components» en Figma, construidos solo con `@/shared/theme`.
Importa desde `@/shared/components`.

| Componente         | Figma                   | Estados                                                |
| ------------------ | ----------------------- | ------------------------------------------------------ |
| `Button`           | Button                  | primary, secondary, ghost · default, pressed, disabled |
| `TextField`        | Text Field              | default, focused, error, disabled · standard, compact  |
| `OtpCell`          | OTP Cell                | empty, filled, focused                                 |
| `Checkbox`         | Checkbox / Keep session | checked, unchecked                                     |
| `FilterChip`       | App / Filter chip       | selected, unselected                                   |
| `CountBadge`       | Badge / Alert count     | —                                                      |
| `SignalStatus`     | Signal Status           | normal, attention, critical                            |
| `FeedbackToast`    | Toast / Feedback        | error, warning                                         |
| `SuccessToast`     | Toast / Session         | —                                                      |
| `SectionHeader`    | App / Section header    | con o sin volver, contexto y descripción               |
| `BackHeader`       | App / Back Header       | —                                                      |
| `ProgressBar`      | Progress Bar            | progreso 0–1                                           |
| `LoadingIndicator` | Loading Indicator       | animado; estático con «reducir movimiento»             |
| `InfoBanner`       | Info Banner             | —                                                      |
| `FeedbackBanner`   | Feedback Banner         | info, error, warning, success                          |

Los elementos táctiles de 44 px en Figma amplían su área con `hitSlop` hasta `sizes.minTouchTarget`.
