# Flora, Fauna y Castaña · Rediseño de la Fase 05

## Flora

[Flora](../flora.html) conserva las seis especies destacadas y sus fuentes, y da a cada una un fragmento `#flora-especie-…`. Los cinco [recorridos](../flora.html#flora-recorrido) conservan sus siete pasos, sus referencias y la alternativa de lectura sin JavaScript. Los usos forestales, las relaciones ecológicas, el manejo y las referencias se mantienen en la misma página. `herramientas/actualizar_flora.py` sigue generando los fragmentos a partir del modelo existente.

- **486 especies maderables.** Registros de Madre de Dios en el catálogo de Vásquez Martínez y Rojas Gonzáles de 2022.
- **69 especies documentadas.** Registros de la guía de productos forestales no maderables de SERFOR de 2019, según su metodología.
- Las cifras provienen de ámbitos y métodos distintos. Las categorías medicinales y alimenticias siguen sin un total regional consolidado comparable. [Referencias de Flora](../flora.html#flora-fuentes).
- La foto principal muestra aguaje junto al río Comté, Guayana Francesa. Su pie identifica la localidad, la adaptación de la copia y la licencia. [Bernard Dupont, Wikimedia Commons, CC BY-SA 2.0](https://commons.wikimedia.org/wiki/File:Moriche_Palms_(Mauritia_flexuosa)_on_Comt%C3%A9_River_..._(25055479137).jpg).

## Fauna

[Fauna](../fauna.html) conserva mamíferos, aves, reptiles y anfibios, con doce ejemplos, nombres científicos, lugares, fuentes y cuatro fotografías. `herramientas/actualizar_fauna.py` genera los grupos y fichas HTML desde `datos/fauna/fichas.json`, incluidos los lugares y enlaces específicos de cada ejemplo cuando están registrados. Cada ficha usa un `details` nativo y un identificador legible, como `#fauna-aguila-harpia`. `fauna.js` abre y enfoca la ficha cuando recibe su fragmento o la consulta histórica de grupo y especie. La lectura manual funciona con HTML.

- **214 mamíferos, 755 aves, 132 reptiles y 124 anfibios.** Son recuentos citados por CEPLAN en diciembre de 2024 al describir áreas naturales protegidas. El alcance geográfico exacto, el periodo y el método quedan pendientes de revisión científica. La longitud de cada barra es relativa al mayor de los cuatro valores citados. [CEPLAN, Madre de Dios: Información para el Planeamiento con enfoque territorial, p. 23](https://cdn.www.gob.pe/uploads/document/file/7432540/6332224-19-madre-de-dios_informacion-para-el-planeamiento-con-enfoque-territorial_dic2024.pdf?v=1735362686#page=23).
- Las imágenes conservan sus créditos y ubicaciones según el registro. El jaguar de Los Amigos está documentado en Madre de Dios. Guacamayo y caimán son fotografías de referencia de Costa Rica y Brasil, respectivamente. Para la rana se indica que la ubicación fotográfica no está documentada. Las fichas distinguen la ubicación de la fotografía del ámbito de los registros.
- Los cuatro grupos ofrecen una selección educativa. Ampliar la cobertura requiere registros documentados y revisión editorial.

## Castaña

La [ficha científica](../fichas/castana.html) mantiene Descubre, Comprende y Profundiza, cinco indicadores, nueve referencias, glosario y fórmula de cita. Los indicadores, el CSV y el JSON conservan sus valores y procedencia. La ficha distingue la identificación taxonómica, el hábitat, la ecología, los usos, la importancia social y económica y la evidencia disponible sobre conservación. [Plantilla reutilizable](plantilla-ficha-ecoselva.md).

## Controles de conservación

La comparación con `61377bb` mantiene los 78 registros bibliográficos, los 43 archivos de datos y los siete GeoJSON. Conserva los 674 identificadores anteriores de las diez páginas canónicas. Las verificaciones de generación comparan Flora, Fauna y Castaña con sus fuentes estructuradas y comprueban la validez de los destinos y fragmentos HTML.
