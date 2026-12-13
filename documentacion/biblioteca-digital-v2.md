# Biblioteca digital · Fase 08

La [Biblioteca](../biblioteca.html) permite combinar texto, tema y tipo documental, ordenar por publicación o título, y restablecer el catálogo. El conteo responde a los filtros. Las fichas mantienen título, autor o institución, ámbito, uso, enlaces originales, contextos y las siete miniaturas documentadas. El catálogo y los originales están disponibles sin JavaScript.

## Fuente editable y clasificación

`datos/fuentes.json` sigue siendo el registro editable. `herramientas/actualizar_biblioteca.py` genera el catálogo de `datos/biblioteca/documentos.json` y su representación HTML. Los 78 registros conservan sus IDs, títulos, URL originales y fuentes. Tema y tipo son filtros distintos. El filtro de temas puede leer más de una etiqueta si se han incorporado al registro con evidencia. En los datos existentes se conserva solo la clasificación respaldada.

## Referencias y RIS

La ficha muestra la referencia registrada o su versión ampliada con metadatos cotejados para los dos artículos de PLOS ONE. Avisa si faltan campos verificados. El botón Copiar utiliza el portapapeles cuando está disponible y ofrece selección manual del texto si el navegador bloquea la operación.

La exportación individual y por selección en RIS se limita a los dos artículos con autoría, revista, fecha, volumen, número, localizador de artículo y DOI cotejados. Los campos se acompañan de la URL original del catálogo. Los otros 76 registros conservan su referencia y su acceso original. La exportación de esos registros requiere enriquecerlos con sus publicaciones primarias. [Rockwell et al., 2015](https://doi.org/10.1371/journal.pone.0135464) · [Thomas et al., 2017](https://doi.org/10.1371/journal.pone.0183743).

Los controles funcionan sobre el catálogo HTML generado. La previsualización compatible se solicita al elegirla. Para el contexto de los estudios consulta [Ciencia](../ciencia.html#investigaciones-destacadas) y para la procedencia de los registros consulta [Fuentes y metodología](../fuentes-metodologia.html).

## Ajustes de cierre

El acceso «Ir al buscador bibliográfico» lleva a la búsqueda. En móvil, los filtros secundarios se pueden plegar y su encabezado indica cuántos están activos. El visor mantiene el cierre y el enlace al original durante el desplazamiento. El estado vacío explica la ausencia de coincidencias y permite restablecer los filtros. La exportación indica qué registros disponen de RIS y cuántos están seleccionados.

La verificación en Chromium comprobó las siete previsualizaciones, el catálogo de 78 registros, los dos RIS individuales y la descarga conjunta, incluida su estructura y codificación UTF-8. Se probó la interacción a 320, 390, 820 y 1440 px, con teclado, texto al 200 % y lectura sin JavaScript. El importador nativo de Zotero 10.0.8 guardó una referencia por cada RIS individual y dos desde la descarga conjunta, en un perfil aislado. Se cotejaron los DOI, la autoría completa y los caracteres acentuados. EndNote no se detectó en el entorno.
