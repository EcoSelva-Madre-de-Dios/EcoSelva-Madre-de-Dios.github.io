# Ambiente, conservación y áreas naturales protegidas · Fase 07

La Fase 06 se cerró localmente en `161c8d2c1ce68d2654fb34c21a745b39ec769621` con el mensaje `feat: implement educational interactive atlas`. La compilación corregida `74448b8fa06e` incluye los paneles del Atlas adaptados a anchos intermedios, las seis capas accesibles en móvil, leyendas sin recorte y la ficha de Fauna sin espacio reservado para una fotografía ausente. [Registro del Atlas y alcance de las huellas](atlas-interactivo-v2.md).

## Lecturas y rutas

| Destino | Contenido |
| --- | --- |
| [Ambiente](../ambiente.html) | Entrada temática «Conocer para conservar nuestra Amazonía», presiones, métodos, áreas protegidas, respuestas, actividad y fuentes. |
| [Presiones](../ambiente.html#presiones) | Bosque, agua, incendios y minería aluvial, con contexto y diferencias entre lo observado y lo que falta por comprobar. |
| [Monitoreo](../ambiente.html#monitoreo) | Observación de campo, imágenes satelitales y SIG. Se explica qué aporta cada método y cuándo requiere validación. |
| [Respuestas](../ambiente.html#respuestas) | Conservación, recuperación y manejo en relación con participación, bosque y ciclos productivos. |
| [Áreas protegidas](../areas-protegidas.html#fichas-anp) | Seis fichas de administración nacional, con superficies totales y departamentales, fechas, fuentes y lecturas sobre gestión y participación. |
| [Visor de conservación](../areas-protegidas.html#explorar) | Selección temática con filtros y leyendas. El [Atlas regional](../territorio.html#atlas-mapa) conserva su propio recorte, propósito y base cartográfica. |
| [Inicio](../index.html#ambiente) | Presentación breve con tres destinos. Las cuatro tarjetas anteriores se consultan en `#bosques`, `#agua`, `#monitoreo` y `#respuestas` de Ambiente. Las historias y las citas de Inicio conservan sus fragmentos. |

Ambiente mantiene cuatro presiones, tres métodos, tres respuestas y seis fuentes. Los nuevos fragmentos `#areas-protegidas`, `#manejo-sostenible` y `#actividades-ambiente` facilitan el enlace a las lecturas. La arquitectura temática, las rutas, las migas y el sitemap conservan las páginas canónicas. El menú y el buscador enlazan lecturas y respuestas, y la PWA mantiene ambas páginas disponibles tras la instalación.

## Evidencia y alcance

Los cambios de cobertura, el cambio de uso del suelo, la degradación y la deforestación mantienen sus significados propios. Una señal en una imagen satelital orienta la observación. Para atribuirla a una presión hacen falta fuentes comparables y, según la pregunta, validación de campo. Se distinguen las fechas de observación, registro, publicación e incorporación. Las referencias de Geobosques, CINCIA y los demás estudios conservan su alcance y sus límites. [Fuentes de Ambiente](../ambiente.html#fuentes).

La gestión forestal sostenible, la restauración ecológica, la reforestación y la conservación responden a objetivos diferentes. La lectura de Castaña enlaza a un caso documentado de manejo, con el alcance que indican sus fuentes. Las razones para gestionar, restaurar o conservar se leen junto a las presiones y a los mecanismos de participación y cogestión. [Flora y manejo](../flora.html#flora-manejo) · [Ficha de Castaña](../fichas/castana.html).

Las fichas separan la superficie total y la porción de Madre de Dios según el mapa web y sus fuentes. La selección de seis áreas tiene alcance nacional y alcance cartográfico propio. Existen otras modalidades de conservación, como las ACP, con fuentes y periodos que requieren revisión específica. La página mantiene el tratamiento de derechos de pueblos indígenas en aislamiento y evita incorporar información sensible de localización. [Control de fuentes de Áreas protegidas](control-areas-protegidas.md).

La fotografía de Ambiente muestra una ribera del Parque Nacional del Manu. La portada de Áreas protegidas conserva la fotografía existente de Collpa Colorado, en la Reserva Nacional Tambopata. Los créditos y licencias se muestran junto a cada imagen. El material conceptual se identifica en su contexto editorial. [Ambiente](../ambiente.html) · [Áreas protegidas](../areas-protegidas.html).

## Preguntas para investigación posterior

La vigencia de modalidades de conservación, la evolución comparada de presiones recientes y los resultados medidos de iniciativas de conservación y manejo requieren revisión de sus fuentes originales y criterios temporales comparables. La Fase 07 conserva sus alcances documentados.

## Vista local

El artefacto de revisión está en `_site/fase-07/publicable/` del worktree de integración. Abre `http://127.0.0.1:8779/ambiente.html` y `http://127.0.0.1:8779/areas-protegidas.html`. Si el servidor está detenido, ejecútalo desde el worktree con `python -m http.server 8779 --bind 127.0.0.1 --directory _site/fase-07/publicable`. El ZIP de revisión está fuera del árbol publicable en `_site/fase-07/EcoSelva-Revision-Visual-Fase-07.zip`.

## Verificación de la entrega

El artefacto local `141c0d5f5c59` reprodujo los mismos 143 archivos en dos compilaciones, incluido `.nojekyll`. El ZIP contiene 37 PNG del artefacto final, un registro con la ruta, estado, resolución y SHA-256 de cada toma, y el cotejo cartográfico.

| Control | Resultado |
| --- | --- |
| Publicación estática | Aprobada. Doce rutas, enlaces, metadatos, fragmentos, descargas y paquetes generados. |
| Cartografía | Aprobada en doce tamaños. En la revisión visual a 768, 820, 900 y 1024 px, las casillas quedaron dentro de sus tarjetas y el panel separado del mapa. A 390 y 320 px se comprobaron las seis casillas, la activación con teclado y las leyendas completas sin desplazamiento interno. |
| Interacciones, lectura y experiencia | Aprobadas. Búsqueda y filtros, foco y Escape, navegación al 200 %, gestos táctiles, enlaces a las fuentes, lectura sin JavaScript y reintento del visor. |
| Accesibilidad | Axe sin infracciones en los estados evaluados de las nuevas páginas y del Atlas. Se comprobaron 1440, 820, 390 y 320 px con texto al 200 %. En Áreas protegidas se revisaron también 768 y 1024 px y el diálogo de fuente. |
| Fallos corregidos durante la revisión | Se ajustó el contraste del crédito fotográfico de Collpa y se reemplazó la etiqueta con rol de botón del menú por un botón nativo al cargar JavaScript. Se conservó el control original para navegar sin JavaScript. |
| PWA y caché | Aprobadas. Actualización de `74448b8fa06e` a `141c0d5f5c59` y lectura sin conexión de Ambiente, Áreas protegidas e Inicio. |
| Pruebas no ejecutadas | Firefox, Safari, dispositivos físicos y lectores de pantalla. |

## Integridad cartográfica y documental

Se conservaron los 749 identificadores de las doce rutas de la Fase 06, los 126 enlaces HTTPS anteriores, las 78 referencias bibliográficas, los 43 archivos de datos, los siete GeoJSON y los 14 SVG cartográficos. El CSV del ZIP recoge 48 huellas SHA-256. Se calcularon con finales de línea LF para archivos de texto. Los 32 recursos copiados al artefacto coinciden con la fuente. Los 16 insumos restantes conservan su huella en el repositorio y se excluyen del sitio por carecer de referencias de publicación. [Inventario cartográfico y explicación del empaquetado](atlas-interactivo-v2.md#alcance-de-las-huellas-del-artefacto).

Los archivos principales son `ambiente.html`, `ambiente.css`, `areas-protegidas.html`, `areas-protegidas.css`, `index.html` y `portada.css`. Se actualizaron el generador del menú, `busqueda.js`, `navegacion.js`, `service-worker.js` y sus paquetes derivados. AGENTS.md, el inventario de rutas, la arquitectura, las decisiones, la portada y la hoja de ruta registran el alcance de la fase.

## Revisión de cierre de Áreas protegidas

La versión local `73c36534bfd7` conserva las seis fichas, categorías, superficies, fuentes, fotografías, identificadores y el visor. En los desplegables se presenta una sola vez el nombre completo. El contexto ocupa una segunda columna en escritorio y sigue al registro en móvil. Las secciones extensas incluyen enlaces de retorno al índice y a las fichas.

Pasaron publicación, interacción, lectura, experiencia y caché. La revisión de las fichas comprobó Axe, teclado, foco y texto al 200 % a 1440, 1024, 820, 768, 390 y 320 px. La lectura de las fichas y los enlaces internos siguen disponibles sin JavaScript. Las capturas de cierre están en `_site/fase-08/cierre-anp/`.
