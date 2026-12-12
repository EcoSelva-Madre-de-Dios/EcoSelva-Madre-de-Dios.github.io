# Naturaleza de Madre de Dios · Fase 05

La entrada [Naturaleza](../naturaleza.html) abre dos recorridos principales, [Flora](../flora.html) y [Fauna](../fauna.html). Propone mirar primero las especies y sus ambientes, seguir sus relaciones y contrastar observaciones con lecturas y fuentes. La primera pantalla usa una fotografía de Collpa Colorado en la Reserva Nacional Tambopata, acreditada en la página. La misma fotografía aparece en Áreas protegidas, donde acompaña la lectura de la reserva. [Olahgy, Wikimedia Commons, CC BY-SA 4.0](https://commons.wikimedia.org/wiki/File:Colorado_Clay_Lick.jpg).

| Tema | Lectura principal |
| --- | --- |
| Plantas, registros, usos y manejo | [Flora](../flora.html) |
| Grupos de vertebrados y ejemplos | [Fauna](../fauna.html) |
| Bosques, agua y humedales | [Bosques](../territorio.html#territorio-bosques), [ríos](../territorio.html#territorio-rios) y [humedales](../territorio.html#territorio-humedales) en Territorio |
| Relaciones ecológicas | [Una red de vida](../territorio.html#territorio-conexiones) |
| Recursos forestales y sociedad | [Manejo del bosque](../flora.html#flora-manejo) y [ficha científica de Castaña](../fichas/castana.html) |
| Conservación | [Áreas protegidas](../areas-protegidas.html) |
| Observación y evidencia | [Leer un paisaje](../territorio.html#territorio-actividades), [recorridos de Flora](../flora.html#flora-recorrido), [metodología](../fuentes-metodologia.html) y [biblioteca](../biblioteca.html) |

## Migración desde Inicio

- Inicio conserva `#programas` y `#biodiversidad` como entrada breve con enlaces a Naturaleza, Flora, Fauna y la ficha de Castaña. Las historias breves y sus fuentes permanecen en Inicio.
- `#selva-biodiversidad-tab-flora` y `#selva-biodiversidad-panel-flora` enlazan con [los registros de Flora](../flora.html#selva-biodiversidad-panel-flora).
- `#selva-biodiversidad-tab-fauna`, `#selva-biodiversidad-panel-fauna`, `#selva-fauna-modal` y `#selva-fauna-modal-titulo` enlazan con [los grupos y fichas de Fauna](../fauna.html#selva-biodiversidad-panel-fauna). Los seis puentes ofrecen un enlace HTML cuando se visita el fragmento con JavaScript desactivado.
- Las consultas históricas de Fauna en `/` y `/index.html` conservan `fauna` y `especie`, con o sin el fragmento `#biodiversidad`. JavaScript lleva a la ficha y enfoca su encabezado. Los enlaces del buscador añaden el fragmento del animal al destino canónico, de modo que el control `details` también se pueda ubicar y abrir manualmente.
- Se conservan las diez rutas canónicas anteriores, los 86 puentes originales de Inicio, los nueve de Territorio y los 21 enlaces regionales.

## Integración y revisión

`herramientas/actualizar_navegacion.py` genera el menú compartido. Las migas conectan las dos lecturas de especies y Castaña con Naturaleza. `busqueda.js` indexa las entradas temáticas y mantiene el modelo original para localizar animales. El sitemap, la verificación estática y el precache incluyen las nuevas rutas. El generador general actualiza Fauna junto con Flora y Castaña.

La [documentación del rediseño](redisenio-flora-fauna-v2.md) registra los alcances de las cifras, los créditos y el esquema de las fichas. La [plantilla de fichas](plantilla-ficha-ecoselva.md) define cómo sumar futuras especies con evidencia revisada.

## Vista local

Desde el worktree `EcoSelva-v2-integracion`, ejecuta `python herramientas/actualizar_sitio.py` y luego `python herramientas/preparar_publicacion.py _site/mi-vista`. Sirve ese directorio con `python -m http.server 8776 --bind 127.0.0.1 --directory _site/mi-vista` y abre `http://127.0.0.1:8776/naturaleza.html`. El destino de preparación debe estar vacío. Para verificar la caché en localhost, abre primero Inicio con `?eco-sw-test=1`.

## Resultado de la revisión local

La revisión dirigida de la Fase 04 queda registrada en `61377bb55fe5336171e7e5bfb2167ad64bcc8745` (`feat: implement regional knowledge and history sections`). La Fase 05 permanece como cambios locales en `integracion/ecoselva-v2`.

| Control | Resultado |
| --- | --- |
| Verificación estática y generación | Aprobadas. Doce rutas, metadatos, sitemap, destinos, IDs, bibliografía, descargas y fragmentos generados. |
| Interacciones, lectura y experiencia | Aprobadas en Chromium. Teclado, foco, búsqueda, consultas históricas, lectura sin JavaScript y enlaces internos. |
| Accesibilidad y reflujo | Axe sin infracciones en los estados revisados. Naturaleza, Flora, Fauna, Castaña e Inicio comprobados a 1440, 820, 390 y 320 px con texto al 200 %. Se corrigió el subrayado de cinco enlaces de Flora durante la revisión y se repitieron las suites. |
| Cartografía | Aprobada en 12 rutas y ocho tamaños. Las geometrías y los siete GeoJSON conservan sus blobs. |
| PWA y caché | Aprobadas la suite unitaria y la actualización de `b8d9d5ee2975` a `da44d66ef70a` en Chromium. Comprobadas las páginas de Naturaleza, Flora, Fauna y Castaña y una consulta histórica de Fauna sin conexión. |
| Reproducibilidad | Dos compilaciones de la versión `da44d66ef70a` contienen 143 archivos idénticos, incluido `.nojekyll`. |
| Fuera de la revisión ejecutada | Firefox, Safari, lector de pantalla y dispositivos físicos. La Fase 10.A rastreó las cifras citadas por CEPLAN. La compilación histórica tiene ámbito departamental, pero el periodo y el método de esos registros y la procedencia exacta de los recuentos de CEPLAN siguen sin confirmarse. [Control documental](control-fauna-ceplan.md). |

`_site/fase-05/publicable/` contiene el artefacto probado. `_site/fase-05/capturas/` reúne primeras pantallas, Naturaleza completa, recorridos de Flora, fichas de los cuatro grupos, niveles de Castaña, la entrada de Inicio, menú y buscador. `_site/fase-05/resumen-visual.jpg` permite comparar los cuatro anchos.
