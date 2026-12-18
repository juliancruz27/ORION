# ORION

**Observatorio Colombiano de Riesgos y Amenazas Naturales**

*"Comprendiendo los riesgos del territorio colombiano"*

**Versión 1.0 · diciembre de 2026**

[Ver la plataforma en línea](https://juliancruz27.github.io/orion/)

![Vista general de ORION](preview.png)

## Descripción

ORION es un visor web geográfico, de carácter educativo e informativo, que reúne en un solo mapa interactivo las principales amenazas naturales de Colombia: volcánica, sísmica, movimientos en masa e inundaciones.

La información sobre estas amenazas está repartida entre varias entidades, como el Servicio Geológico Colombiano (SGC), la Unidad Nacional para la Gestión del Riesgo de Desastres (UNGRD) y el IDEAM, lo que dificulta que estudiantes, investigadores y ciudadanos la consulten de manera integrada. ORION propone una consulta sencilla, sin instalación y sin servidores.

No es un sistema de monitoreo en tiempo real ni una fuente oficial de alertas.

## Contenido

| Módulo | Contenido | Entidad de referencia |
|---|---|---|
| Volcánico | 12 volcanes con estado de alerta, radio de influencia, historia eruptiva, amenazas asociadas y municipios en riesgo | SGC |
| Sísmico | 7 sismos históricos, 3 zonas de amenaza sísmica y 4 sistemas de fallas geológicas | SGC |
| Movimientos en masa | 5 eventos históricos de deslizamientos y avenidas torrenciales | UNGRD |
| Inundaciones | 5 zonas y cuencas con inundaciones recurrentes | IDEAM |

## Funciones

- Mapa interactivo con desplazamiento animado hacia cada evento.
- Selector de mapa base: claro, oscuro, topográfico y satelital.
- Activación y desactivación de capas por módulo y por subcapa.
- Ficha de detalle por evento, con fotografía cuando está disponible.
- Búsqueda por nombre o municipio y filtros por tipo de amenaza, estado de alerta y ubicación.
- Leyenda del mapa y sección de fuentes de datos.
- Adaptación a celular: el panel de capas funciona como menú desplegable y la ficha de detalle se abre como una hoja en la parte inferior.

## Tecnologías

- HTML, CSS y JavaScript, sin frameworks.
- [Leaflet](https://leafletjs.com/) 1.9.4 para el mapa.
- GeoJSON como formato de datos geoespaciales.
- Mapas base de proveedores de teselas abiertos; las atribuciones aparecen en el propio mapa.

No utiliza base de datos ni servidor propio, por lo que se publica como sitio estático en GitHub Pages.

## Estructura del proyecto

```
orion/
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── app.js
│   └── menu-movil.js
├── data/
│   ├── volcanes.geojson
│   ├── sismos.geojson
│   ├── zonas_sismicas.geojson
│   ├── fallas.geojson
│   ├── movimientos_masa.geojson
│   ├── inundaciones.geojson
│   └── metadatos.json
├── scripts/      (actualización de sismos, desactivada en esta versión)
├── tests/        (pruebas del script anterior)
└── .github/      (flujo de GitHub Actions, desactivado en esta versión)
```

## Ejecutar en local

1. Clonar el repositorio:

```bash
git clone https://github.com/juliancruz27/orion.git
```

2. Abrir la carpeta en Visual Studio Code y ejecutar `index.html` con la extensión **Live Server**.

El proyecto carga los archivos GeoJSON mediante `fetch`, por lo que no funciona si se abre `index.html` con doble clic. Necesita servirse desde un servidor local.

## Datos y limitaciones

- Los datos se cargaron manualmente en archivos GeoJSON a partir de publicaciones del SGC, la UNGRD y el IDEAM. Es un conjunto reducido y con fines ilustrativos, no un inventario completo.
- Los estados de alerta volcánica cambian con el tiempo y esta versión no los actualiza automáticamente. Para conocer el estado vigente se debe consultar al SGC.
- Las zonas de amenaza sísmica, las fallas y las áreas de inundación están generalizadas y no corresponden a cartografía oficial a escala.
- Los teléfonos de los observatorios son de referencia y deben confirmarse con el SGC.
- Las fotografías provienen de Wikipedia y Wikimedia Commons y pertenecen a sus autores.

## Próximas versiones

- Verificación del estado de alerta de cada volcán contra los boletines más recientes del SGC.
- Actualización semanal automática de sismos recientes desde el catálogo del SGC. El script y el flujo de GitHub Actions ya están en el repositorio, pero desactivados en esta versión.
- Ficha de detalle para zonas sísmicas y fallas.
- Ampliación del número de eventos con datos abiertos oficiales.
- Integración como módulo de ORBIS.

## Contexto académico

Proyecto desarrollado en el marco de la formación en Geografía en la Universidad del Cauca. Está pensado como módulo de ORBIS, una plataforma de inteligencia territorial que se encuentra en desarrollo.

## Autor

Julian Cruz · Estudiante de Geografía, Universidad del Cauca  
GitHub: [@juliancruz27](https://github.com/juliancruz27)
