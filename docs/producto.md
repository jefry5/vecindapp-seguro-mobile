# Reglas del producto

Reglas de negocio que toda actividad debe respetar. **Ninguna está implementada todavía**: se
incorporarán en sus actividades correspondientes. Ante cualquier duda, prevalecen el contrato de
API acordado con el backend y los diseños aprobados.

## Roles y autorización

- Una misma app contempla los roles **negocio** y **autoridad**; la navegación y las funciones
  dependen del rol.
- El **backend valida los permisos**. Ocultar un control en la interfaz no equivale a autorizar.
- El negocio consulta sus alertas y la evidencia autorizada.
- El negocio **no puede** confirmar, descartar ni resolver incidencias.
- Solo la autoridad autorizada puede decidir sobre una incidencia.
- Las evidencias requieren acceso autorizado.

## Estados de una alerta

- Detección, decisión de autoridad, entrega y lectura son **estados distintos**; no se fusionan ni
  se infieren entre sí.
- «Entendido» registra la **lectura del destinatario**; no verifica el evento.
- El piloto distribuye posibles atracos de **prioridad alta**.

## Alertas cercanas

- Radio inicial: **500 metros** desde el establecimiento. Debe ser **configurable** (no fijarlo en
  el código como constante de negocio).
- Se usa la **ubicación registrada del establecimiento**; no se introduce rastreo continuo del
  teléfono.
- Los negocios cercanos **no reciben clips de evidencia ni acciones de decisión**.

## Avisos en el dispositivo

- Sonido, vibración y notificaciones dependen de los permisos y preferencias del sistema.
- La pantalla bloqueada debe **ocultar información sensible**.

## Conectividad y consistencia

- Las decisiones **requieren conexión**.
- La interfaz no muestra éxito antes de recibir una **respuesta válida** del backend.
- Reintentar la entrega de un aviso **no debe repetir** una decisión guardada.
- Volver desde una app de mapas (Google Maps, Waze) debe conservar el estado pertinente.

## Diseño

- Referencia: [Figma — Proyecto ME](https://www.figma.com/design/OMYP2CdUHAkNRiLGiaMTlV/Proyecto-ME).
  Consulta solo los nodos necesarios para la actividad en curso.
- Las simulaciones (prototipos) de Figma **no demuestran integraciones reales**.
