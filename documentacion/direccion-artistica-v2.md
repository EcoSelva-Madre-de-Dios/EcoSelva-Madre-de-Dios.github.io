# Dirección artística de EcoSelva Madre de Dios 2.0

**Fase 02 · Editorial científico amazónico · Propuesta para revisión local**

EcoSelva presenta Madre de Dios como un territorio que se puede observar, estudiar y comprender. La portada toma de una revista de naturaleza el protagonismo de la fotografía, de un museo de historia natural la claridad de la explicación, de una publicación científica la visibilidad de las fuentes y del atlas el acceso directo a la cartografía. El nombre del territorio aparece en la marca y en el encabezado de entrada.

## Diagnóstico y respuesta visual

| Observación en las capturas de la Fase 01 | Decisión de la propuesta |
| --- | --- |
| Marca pequeña y difícil de leer | Componer el símbolo original junto a «EcoSelva» y «Madre de Dios» en texto. |
| Mucho espacio entre marca y navegación | Compartir una fila en escritorio, con búsqueda junto a la marca y categorías distribuidas a continuación. |
| Verde oscuro dominante | Usar blanco, papel y verde bosque como acento. Conservar una variante de cabecera oscura para comparar. |
| Recuadros e iconos repetidos | Separar los contenidos con márgenes, cambios de superficie y líneas puntuales. El menú usa nombres, descripciones y un único indicador de apertura por tema. |
| Aviso de etapa piloto dominante | Presentar una línea breve y desplegar el comunicado completo por iniciativa del lector. |
| Fotografía principal oscurecida | Darle una columna propia, con texto sobre papel y crédito visible bajo el encuadre. |
| Jerarquía editorial y funcional demasiado parecida | Probar titulares con serif y mantener la tipografía de interfaz en controles, tablas y metadatos. |
| Navegación compacta densa | Mostrar marca, búsqueda y menú en la primera fila. Los temas y el acceso institucional aparecen en un panel desplazable cuando hace falta. |

## Cabeceras comparables

| Criterio | A · Clara | B · Verde profunda |
| --- | --- | --- |
| Superficie | Blanco, texto bosque, línea niebla. | Bosque profundo, texto blanco y secundario niebla. |
| Desplegables | Blanco, nombres bosque y descripciones tinta secundaria. | El mismo panel claro al abrir un tema, con estados de cabecera inversos. |
| Marca | El símbolo conserva su superficie de papel y el texto territorial acompaña el nombre. | La misma placa clara protege el símbolo y el nombre se lee en blanco. |
| Efecto en portada | La vista pasa de los temas a la fotografía y a la entrada editorial con poco peso en la cabecera. | La cabecera se percibe primero y define un límite más pronunciado sobre la portada. |
| Uso propuesto | Cabecera principal del portal, sujeta a aprobación. | Alternativa a evaluar para contextos institucionales. El pie muestra cómo funciona el tratamiento oscuro en un bloque de cierre. |

La composición, los destinos, la foto y el comunicado permanecen idénticos durante la comparación. La adaptación compacta usa los mismos seis temas, 25 destinos temáticos, Sobre EcoSelva y el buscador global. Los desplegables mantienen nombres y descripciones, apertura por teclado y cierre con Escape. El menú y sus destinos se pueden consultar con controles HTML nativos. [Galería local](prototipos-fase-02/index.html)

## Composición de marca

- **Cabecera clara.** Muestra el símbolo de la versión web original de 256 px y recompone en texto el nombre y el identificador territorial. El encuadre CSS presenta la parte superior del archivo con su escala proporcional.
- **Cabecera oscura.** Conserva el símbolo sobre papel claro. El texto adopta blanco y niebla según su función.
- **Móvil.** Compacta el símbolo y los interlineados. Mantiene el nombre territorial junto a los accesos de búsqueda y menú.
- **Pie.** Usa la composición con el lema «Educar para preservar». Los enlaces institucionales y metodológicos se reúnen junto a la marca.
- **Fotografía.** Sitúa una placa opaca de papel en el área de la imagen que tenga menor información visual. El crédito se presenta en otra superficie. La muestra utiliza el mismo paisaje acreditado de la propuesta de portada.

Se conservan el PNG original y la versión web existentes. El recorte de presentación mantiene su forma y color. La lectura a tamaños pequeños depende del nombre compuesto en texto y de un nombre accesible para el enlace. Las proporciones y el uso de placa requieren aprobación.

## Fotografía e ilustración

- **Proporciones.** Portada horizontal próxima a 3:2, relatos de paisaje de 4:3 o 3:2 según el encuadre, y fotogramas o secuencias de 16:9 cuando el medio lo pida. Muestra figuras científicas y láminas con su proporción de origen si recortarlas ocultaría parte de la evidencia.
- **Punto focal.** Define el punto de interés por imagen y comprueba el encuadre móvil. En Sandoval se preservan orilla, palmeras, agua y reflejos con un punto focal de 52 % horizontal y 55 % vertical. La portada coloca la tipografía sobre papel. Sobre fotos, reserva placa opaca o una banda local cuya combinación de contraste se pueda comprobar.
- **Atribución.** Presenta en el pie el lugar y la fecha cuando estén documentados, autor, fuente, licencia enlazada y adaptaciones. Conserva el original y su procedencia. La ubicación de la fotografía del fruto de Castaña queda sin atribución territorial porque el archivo carece de ese dato. [Auditoría de imágenes](auditoria-imagenes.md)
- **Alternativa textual.** Describe la información visual que aporta la figura. En fotografías decorativas usa alternativa vacía. El pie conserva autor, licencia, fecha y propósito. Para mapas o figuras complejas ofrece una descripción o lectura equivalente.
- **Carga y compresión.** Declara dimensiones y ofrece `srcset` y `sizes` cuando ya existan copias adecuadas. La foto de portada usa prioridad alta y versiones de 768 y 1280 px, de 74 324 y 279 662 bytes respectivamente. Otras figuras pueden cargar de forma diferida. Verifica color, nitidez y detalle antes de aprobar una recompresión. Conserva los créditos al generar archivos adaptados.
- **Evidencia e ilustración.** Identifica como documental una fotografía con procedencia verificable y describe sus límites. Un esquema o ilustración conceptual lleva una identificación visible en el pie. Si se usa IA en una ilustración, declara ese origen y su alcance educativo. Ninguna imagen generada representa por sí misma un lugar, fecha o registro de campo.

La muestra de portada usa el lago Sandoval fotografiado por Carine06 en 2010. La práctica usa el río Tambopata fotografiado por Andreas König en 2017. Los dos archivos y sus licencias ya están documentados. [Lago Sandoval](foto-lago-sandoval.md) · [Imágenes educativas de Territorio](imagenes-territorio-educativas.md)

## Prototipos y aprobación

La galería incluye la portada conceptual «Descubre Madre de Dios.» con accesos a ubicación y atlas, la ficha de Castaña, un paso de la práctica de Territorio, una lectura metodológica y muestras de marca y componentes. La ficha vincula la evidencia original y la actividad enlaza sus tres pasos en Territorio.

Se recomienda revisar y aprobar **cabecera clara, jerarquía con serif editorial, fotografía a color en columna independiente y aviso desplegable**. Quedan por aprobar la composición de marca y el uso de su lema, los emparejamientos tipográficos con archivos reales, los tokens y retícula para una futura integración y la redacción y selección fotográfica definitivas de Inicio. La comparación tipográfica actual es provisional. [Sistema de diseño](sistema-diseno-v2.md) · [Biblioteca de componentes](componentes-visuales-v2.md)

La Fase 01 se registró en `47e7ec236403471a06577b162380c25268ac1f6d`. El concepto de la Fase 02 se abre desde la raíz del worktree de integración con un servidor HTTP local. Las capturas y el artefacto de control se encuentran en `_site/fase-02/`. Las instrucciones de revisión y el inventario de los prototipos se recogen en la guía de componentes.
