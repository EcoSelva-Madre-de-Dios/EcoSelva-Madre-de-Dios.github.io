# Hoja de ruta de EcoSelva 2.0

| Fase | Trabajo | Estado |
| --- | --- | --- |
| 00 | Auditoría integral | Completada según el informe entregado |
| 00.1 | Conciliación y seguridad del repositorio | Completada según el informe entregado |
| 00.2 | Integración y estabilización técnica | Aceptada; punto local `9d29b0f` |
| 01 | Arquitectura de información | Aceptada; punto local `47e7ec2` |
| 02 | Identidad visual y sistema de diseño | Aprobada para implementar; punto local `d56706d` |
| 03 | Rediseño de la página de inicio | Aceptada; punto local `838b4b4` |
| 04 | Nuestra región | Cerrada en integración local, punto `61377bb` |
| 05 | Naturaleza y biodiversidad | Cerrada tras la revisión visual, punto local `0958e22` |
| 06 | Atlas interactivo y educación cartográfica | Cerrada tras revisión visual, punto local `161c8d2` |
| 07 | Ambiente y conservación | Cerrada tras revisión visual, punto local `3b2f1a4` |
| 08 | Ciencia y conocimiento | Implementación local para revisión |
| 09 | Aula EcoSelva | Pendiente |
| 10 | Optimización y publicación | Pendiente |

## Criterios de salida de la fase 00.2

- Base verificada y respaldada, con trabajo aislado en `integracion/ecoselva-v2`.
- Prueba de caché integrada y práctica de Territorio disponible con un destino estable y alternativas de lectura.
- Rutas, fuentes y datos cartográficos comprobados contra la línea base.
- Resultados de verificación y limitaciones registrados para revisión del propietario.

Las fases de diseño empiezan tras la revisión de la integración local. La autorización para publicar es independiente. Consulta la [visión](vision-ecoselva-v2.md), el [inventario de rutas](inventario-rutas.md) y las [decisiones](decisiones-arquitectura.md).

## Criterios de salida de la fase 01

- [Arquitectura](arquitectura-informacion-v2.md), [recorridos](recorridos-usuario-v2.md) y [plantillas](plantillas-editoriales-v2.md) aceptados para desarrollo local.
- Cabecera y navegación secundaria comprobadas con destinos existentes en las nueve rutas.
- Puentes, citas, descargas, cartografía y búsqueda preservados en el artefacto local.
- Restauración local en `47e7ec236403471a06577b162380c25268ac1f6d`.

## Criterios de salida de la fase 02

- Dirección artística y sistema visual examinados mediante comparaciones de cabecera, tipografía, color, componentes y portada.
- Galería y capturas locales disponibles en escritorio, tableta y móvil. El artefacto de control conserva las entradas públicas y excluye los prototipos.
- Revisión del propietario de marca, cabecera, fuentes, tokens, aviso y propuestas editoriales antes de aplicar el sistema. La dirección editorial científica amazónica y la cabecera clara se aprobaron para la Fase 03. [Dirección artística](direccion-artistica-v2.md) · [Sistema de diseño](sistema-diseno-v2.md) · [Galería y componentes](componentes-visuales-v2.md)


## Criterios de salida de la fase 03

- Inicio presenta los nueve bloques editoriales, con lecturas, fuentes y enlaces históricos preservados.
- La cabecera, el buscador, el aviso y el pie se comprueban en las nueve rutas.
- El artefacto local y las capturas registran la implementación aceptada. El punto de restauración es `838b4b4ddcb7a35ce36c6b96923084a69517106e`. [Rediseño de Inicio](redisenio-portada-v2.md)

## Criterios de salida de la fase 04

- Nuestra región reúne ubicación, provincias, contexto geográfico y cultural, Historia y accesos educativos. Inicio ofrece cifras, resúmenes y recorridos hacia su detalle.
- Historia aplica el sistema editorial con sus seis capítulos, 17 hitos, cinco fichas de pueblos, filtros, preguntas, documentos, créditos y referencias.
- Los destinos del menú y los enlaces heredados funcionan por teclado, en pantallas pequeñas y con JavaScript desactivado. Los controles provinciales conservan foco y alternativa HTML.
- La vista del mapa en Inicio se comprueba en el navegador. El atlas interactivo conserva sus capas, geometrías y datos para la Fase 06.
- El artefacto y los resultados locales se registran para revisión del propietario. [Nuestra región](nuestra-region-v2.md)

## Criterios de salida de la fase 05

- Naturaleza ofrece una entrada a Flora, Fauna, ecosistemas, fichas y actividades, con sus lecturas completas en los destinos correspondientes.
- Flora conserva seis especies, cinco recorridos de siete etapas y las referencias con el alcance de cada cifra. Fauna ofrece cuatro grupos, doce ejemplos y lectura alternativa sin JavaScript.
- La ficha de castaña mantiene tres niveles, cinco indicadores, nueve referencias, glosario, cita y descargas. La plantilla actualizada orienta las futuras fichas.
- Se comprueban las rutas nuevas y previas, los enlaces parametrizados, el menú, el buscador, la lectura ampliada y la caché. Se preservan los 78 registros bibliográficos y los datos cartográficos.
- El artefacto y las capturas documentan la implementación para revisión. [Naturaleza](naturaleza-v2.md) · [Rediseño de Flora y Fauna](redisenio-flora-fauna-v2.md)

## Criterios de salida de la fase 06

- Cierre de la Fase 05 en `0958e22d6ff4fdf902d352e35db4dd3f342cc585` y correcciones puntuales de fotografías, localizador y consulta de distritos.
- Consulta de las seis capas regionales en `territorio.html`, búsqueda de elementos y dos visores enlazados con sus fuentes y alcances propios.
- Guía breve conectada a la práctica de paisajes, con alcance científico explícito y alternativas estáticas.
- Huellas de conservación de los siete GeoJSON y datos originales, pruebas de los flujos cartográficos y comprobación de actualización offline desde la Fase 05.
- Artefacto, capturas de revisión e informe local. El rediseño editorial de Ambiente y Conservación queda para la Fase 07. Las actividades docentes de alcance amplio quedan para la Fase 09. [Atlas interactivo](atlas-interactivo-v2.md)

## Criterios de salida de la fase 07

- Cierre del Atlas en `161c8d2c1ce68d2654fb34c21a745b39ec769621`. La base local `74448b8fa06e` incorpora los ajustes de capas, leyenda y espacio de lectura de Fauna.
- Ambiente presenta las presiones, métodos y respuestas documentadas, con apartados para áreas protegidas, manejo y actividades. Cada lectura conserva sus referencias y distingue la evidencia disponible y sus límites.
- Áreas protegidas presenta seis fichas nacionales con su ámbito y sus fuentes, además del visor con filtros. Se conservan los criterios de protección de información sensible.
- Inicio enlaza a las lecturas completas en Ambiente, Áreas protegidas y Flora. Los identificadores históricos, las doce rutas, la bibliografía y las fuentes cartográficas siguen accesibles.
- La entrega local reúne el artefacto, las verificaciones, las huellas, el informe y el ZIP con capturas de revisión. [Ambiente y conservación](ambiente-conservacion-v2.md)

## Criterios de salida de la fase 08

- Cierre de Ambiente y conservación en `3b2f1a4fa1a16621ef46964553382d14599ff1a7`. La base corregida `73c36534bfd7` registra doce rutas y 758 identificadores.
- Ciencia ofrece una entrada autónoma a los estudios de Rockwell y Thomas, los métodos, los datos, las fuentes y la colaboración. Las lecturas distinguen evidencia, interpretación y límites, incluida la reutilización de mediciones en el estudio de Thomas.
- Biblioteca conserva los 78 registros, sus URL y anclas. Se comprueban la búsqueda, los filtros combinados, el restablecimiento, las citas parciales, la copia de referencias y el RIS de los dos artículos cotejados.
- Fuentes y metodología conserva sus ocho bloques. La guía de fechas y los accesos a créditos facilitan la lectura de la procedencia de datos, imágenes y mapas.
- La revisión local registra 13 rutas, los identificadores heredados, los datos y geometrías, los dos visores y las descargas de Castaña. Las pruebas incluyen navegación por teclado, lectura sin JavaScript, actualización PWA desde la Fase 07 y generación reproducible. [Ciencia y conocimiento](ciencia-conocimiento-v2.md) · [Biblioteca digital](biblioteca-digital-v2.md)

## Criterios de salida de la fase 09

- Cierre local de Ciencia y Biblioteca en `47bec5a7c5ce8eaa7a64a1539aec32c08bfbde86`, con base corregida `7da2bb2a343b`.
- Aula está integrada en el menú Aprende, el buscador, Inicio y las lecturas temáticas. Reúne siete recorridos, seis actividades, 16 conceptos y tres guías docentes. [Aula EcoSelva](aula-ecoselva-v2.md)
- Cada actividad conserva fuentes y explicaciones, ofrece alternativas sin JavaScript y permite imprimir la práctica desde su enlace directo. [Modelo pedagógico](modelo-pedagogico-v2.md)
- Permanecen pendientes Firefox, Safari, dispositivos físicos, lectores de pantalla y visitantes reales, además del alcance de los recuentos de fauna citados por CEPLAN. Las propuestas de simplificación para la Fase 10 quedan registradas. [Rediseño de portada](redisenio-portada-v2.md)

## Criterios de salida de la fase 10.A

- Aula cerrada en `01c7176adad73efe96921ee52393e4de53b8a949`. El registro de la Fase 09 incluye la importación de los dos RIS y de la descarga conjunta en Zotero 10.0.8.
- Inicio consolida los accesos y traslada contenido institucional a Sobre EcoSelva. Los enlaces antiguos, Biblioteca, Aula, descargas y visores siguen accesibles.
- Los seis diagramas y el índice de Aula se comprueban con teclado, texto ampliado, tableta, móvil, lectura sin JavaScript e impresión.
- La revisión de Fauna acota la atribución de los recuentos a sus publicaciones. Sigue sin documentarse el método y ámbito exacto del recuento citado por CEPLAN. [Control de Fauna](control-fauna-ceplan.md)
- Las verificaciones que no puedan ejecutarse se consignan por separado. La decisión sobre publicación corresponde a la siguiente revisión del propietario.

## Revisión final de la fase 10.A.1

- El candidato local `3b5424810ac0` corrige el contraste de Ciencia y la carga y proporción de las fotografías de Inicio. [Portada](redisenio-portada-v2.md)
- Pasaron las suites locales y la actualización PWA desde la Fase 10.A y la versión pública reproducida. Se conservaron las 15 rutas, los 837 identificadores y la evidencia científica y cartográfica.
- Continúan pendientes Firefox, WebKit, Safari real, dispositivos físicos, lectores de pantalla, visitantes reales y el alcance de los recuentos citados por CEPLAN. La revisión del candidato corresponde al propietario.

## Preparación del piloto · Fase 10.B

- Candidato visual aprobado `3b5424810ac0`. La recompilación local se cotejó con los 145 archivos del artefacto, incluidas las 15 rutas y sus 837 identificadores.
- La revisión manual de teclado detectó el enlace de salto oculto bajo la cabecera de Historia y Áreas protegidas. Se aplicó el componente de salto compartido. El candidato local `25692e6f99ca` cambia únicamente las clases del enlace de salto de esas dos páginas al normalizar los marcadores de versión.
- Se actualizó la referencia de lectura de `origin/main` y se contrastó con el despliegue y el sitio públicos. La publicación propuesta usa un Pull Request revisado y el flujo de GitHub Pages existente. [Procedimiento](../ACTUALIZAR-GITHUB.md)
- El informe de preparación conserva las huellas, los respaldos, los límites de las pruebas y los controles posteriores al despliegue. El lanzamiento está pendiente de autorización expresa.
