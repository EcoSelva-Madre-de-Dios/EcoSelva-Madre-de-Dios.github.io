# Decisiones de arquitectura de EcoSelva 2.0

## 2026-12-05 · Línea base y flujo

**Aprobada para integración local.** Partir de `c0ad648b1d1235776ac4873161c549df6e3cee79`, el commit confirmado en producción, con un directorio de trabajo independiente para `integracion/ecoselva-v2`. La rama auditada `aa976db09509c1b84b5adeebb0dfaaa1d4223687` aporta cambios selectivos. La fase de diseño se regirá por la [visión oficial](vision-ecoselva-v2.md).

El respaldo conserva las referencias Git. El ZIP de GitHub Pages devolvió HTTP 401 en el entorno disponible. La reconstrucción local de `7f5658f51237` coincidió con las 18 huellas públicas comprobadas. Su empaquetado corresponde al respaldo local. El registro externo de restauración contiene las huellas y el procedimiento para recuperar ambas copias.

## 2026-12-05 · Caché y publicación

**Aplicada localmente.** Incorporar `herramientas/verificar_cache.cjs` al flujo de verificación con el trabajador de servicio de `main`. La prueba comprueba recursos versionados, recuperación offline y conservación de cachés ajenas. La prueba desde el artefacto de producción reprodujo la recuperación de una portada anterior al quedar sin conexión con una URL parametrizada ya visitada. El trabajador consulta primero la coincidencia exacta y mantiene la clave de caché de la línea base. Cualquier cambio en el versionado automático del trabajador requiere validación propia con clientes que ya tienen una versión almacenada.

La generación parte de los archivos fuente. El [flujo de actualización](../ACTUALIZAR-GITHUB.md) describe las herramientas y el artefacto. La integración local precede a cualquier autorización de publicación.

## 2026-12-05 · Destino educativo y fuentes ambientales

**Aplicada localmente.** Recuperar la práctica de tres pasos en `territorio.html#territorio-actividades`. Las relaciones entre ambientes, geografía y personas vuelven a tener destinos propios. Los cambios del bosque, el monitoreo y sus cinco referencias permanecen en Ambiente y los enlaces previos conservan un acceso equivalente. El [inventario de rutas](inventario-rutas.md) registra la cobertura.

La fotografía del río Tambopata de Andreas König se usa en Inicio para ubicar el paisaje y en Territorio para identificar un ambiente visible. Ambos usos conservan la procedencia, la licencia CC BY-SA 3.0 y el contexto del encuadre. La prueba de unicidad admite ese par de páginas y documenta el otro uso compartido preexistente: la vista satelital de agua ilustra un meandro en Inicio y los límites de interpretación de imágenes en Ambiente. Su autor, ubicación y licencia siguen pendientes de documentación según la [auditoría de imágenes](auditoria-imagenes.md). La ilustración conceptual de observación de campo queda en Ambiente, con su identificación como ilustración creada con IA.

## 2026-12-05 · Alcance de los recuentos de fauna

**Pendiente de revisión científica.** El reporte de CEPLAN de diciembre de 2024 cita los valores 214, 755, 132 y 124 al describir áreas naturales protegidas. En el pasaje no se documentan el alcance geográfico exacto, el periodo o el método de esos recuentos. Se mantienen los valores y el enlace en el registro. La descripción de lectura y de catálogo los presenta como cifras citadas por la fuente. [Informe de CEPLAN, página 23](https://cdn.www.gob.pe/uploads/document/file/7432540/6332224-19-madre-de-dios_informacion-para-el-planeamiento-con-enfoque-territorial_dic2024.pdf?v=1735362686#page=23)
