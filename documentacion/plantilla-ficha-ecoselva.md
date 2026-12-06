# Plantilla de ficha científica EcoSelva

La [ficha de castaña amazónica](../fichas/castana.html) aplica tres niveles de lectura continua. Sus anclas se pueden compartir y el HTML contiene la lectura, las citas y los registros sin depender de JavaScript. Esta fase aplica la plantilla a la ficha existente.

## Campos y criterios

| Bloque | Contenido y evidencia |
| --- | --- |
| Identificación taxonómica | Nombre común, nombre científico en cursiva y rango taxonómico cuando la fuente lo respalda. Verificar nombres y sinónimos antes de incluirlos. |
| Ámbito y tipo | Lugar al que se refiere la ficha y grupo al que pertenece. Si se conoce la distribución, distinguirla del ámbito de los registros consultados. |
| Características | Rasgos útiles para reconocer y comprender el organismo, con fuente consultable. |
| Distribución y hábitat | Vincular la especie con ambientes documentados. Una capa de vegetación, un registro de presencia y un mapa de distribución responden a preguntas distintas. |
| Ecología | Procesos y relaciones que pueden explicarse con la evidencia disponible. Identificar lugar, periodo y límites cuando se cite un estudio. |
| Personas, usos y economía | Usos documentados e importancia social o económica si corresponde. Atribuir el conocimiento y contextualizar las cifras. |
| Conservación | Presentar diagnósticos, presiones y respuestas cuando exista evidencia, con fecha y ámbito. Identificar las recomendaciones como tales. |
| Figura | Fotografía o ilustración documentada con autoría, fuente, licencia, modificaciones, descripción alternativa y dimensiones. |
| Datos y referencias | Unidad, periodo, ámbito, fuente y limitaciones de cada registro. Para los documentos, indicar autoría, título, año, tipo, alcance, uso y enlace original. |
| Revisión y cita | Responsabilidad editorial de EcoSelva, fecha real de revisión y cita reproducible con el campo `[fecha de consulta del lector]`. |

Omitir los módulos sin respaldo o explicar la limitación que condiciona la lectura. En una futura ficha de fauna, usar conservación, conducta, alimentación o relaciones con el hábitat solo donde aporten evidencia. En una futura ficha de flora, aprovechar módulos de ciclo, aprovechamiento o regeneración cuando el caso lo justifique. La estructura admite una especie con evidencia cualitativa y sin serie numérica.

## Composición y niveles

1. **Cabecera editorial.** Migas, identificación y descripción breve. Usar Source Serif 4 para los títulos, Inter para la lectura, paleta y foco de los tokens compartidos. En escritorio, disponer texto y figura en una proporción aproximada 58/42. En móvil, conservar el título, la identificación y la figura en ese orden. En Castaña el pie declara la reconstrucción parcial del fruto de la fotografía.
2. **Descubre.** Mantener `#lo-esencial` en la castaña. Orientar con tres ideas breves y accesos a la explicación y la evidencia. Puede incluir un dato destacado cuando sea verificable o una clave de lectura que prevenga una interpretación errónea.
3. **Comprende.** Mantener `#para-entender`. Alternar texto, procesos, figuras y relaciones, con glosario al alcance del lector. La castaña conserva el ciclo, los estudios de Brasil identificados como tales, los castañales regionales, la zafra, el caso local, las concesiones y el manejo.
4. **Profundiza.** Mantener `#datos-evidencia`, su alias histórico `#datos-fuentes`, y destinos de cada dato y referencia. Presentar la tabla, el contexto de los registros, la descarga, los documentos y las limitaciones. Mantener numeración estable en las citas. La castaña conserva cinco indicadores y nueve documentos ordenados en fuentes regionales y lecturas complementarias.
5. **Rutas relacionadas y cita.** Vincular la lectura principal del hábitat, otros recursos educativos, la Biblioteca y el método. Conservar los destinos estables hacia la evidencia.

Los estilos de composición están en `fichas/ficha.css` y la mejora progresiva en `fichas/ficha.js`. El glosario mantiene enlaces a las definiciones estáticas y usa el diálogo compartido cuando hay JavaScript. Las referencias incluyen acceso al original. Los indicadores pueden ampliar su contexto mediante los paneles existentes.

## Rigor de fuentes y cifras

Priorizar documentos oficiales y artículos originales. Toda afirmación factual debe tener una referencia rastreable. Mantener separados el **periodo del dato**, el **año de publicación** y la **fecha de revisión EcoSelva**. Presentar el caso local de 2012 publicado en 2017 como antecedente histórico. Para añadir normativa, verificar su texto oficial y vigencia antes de incorporarla.

Preservar la precisión original y mantener separados los valores regionales y nacionales, y la castaña con cáscara de la pelada. Las diferencias entre documentos requieren una explicación respaldada. Un CSV puede distribuir los registros seleccionados con procedencia. Un gráfico requiere al menos cuatro observaciones comparables de una misma variable, unidad y ámbito, y revisión de métodos y universos. Los tres registros regionales de esta selección permanecen en tabla.

## Mantener el piloto y preparar futuras fichas

La fuente editable del piloto es `datos/fichas/castana.json`. Contiene los cinco registros, la selección `tarjetas`, las referencias en `documentos` y la revisión. El HTML enlaza el JSON para consulta y el CSV para descarga.

1. Revisar la fuente original, localizador, precisión, periodo, territorio, metodología y límites. Actualizar el registro y su procedencia, y cambiar la fecha de revisión solo si se hizo esa revisión.
2. Ejecutar `python herramientas/actualizar_ficha_castana.py`, `python herramientas/actualizar_ficha_castana.py --check` y `python herramientas/verificar_sitio.py`. El generador actualiza únicamente los bloques `<!-- ficha:… -->` y el CSV. Editar los textos educativos fuera de esos bloques.
3. Para otra ficha de flora o fauna, evaluar qué campos del modelo se pueden reutilizar e incorporar al verificador. Mantener el modelo de cada especie independiente e introducir un generador común cuando exista una segunda ficha con datos equivalentes.
4. Revisar el diff y comprobar móvil, texto ampliado, teclado, glosario, anclas, citas, lectura sin JavaScript, SEO y generación reproducible. Probar comprensión rápida con público general, lectura de procesos con estudiantes y trazabilidad con personas que usan los datos.
5. Aplicar el flujo de revisión y publicación del proyecto según `AGENTS.md` y `ACTUALIZAR-GITHUB.md`. La publicación requiere autorización del propietario.
