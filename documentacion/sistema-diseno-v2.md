# Sistema de diseño de EcoSelva 2.0

Inicio y la interfaz compartida aplican los tokens de la Fase 03. La galería conserva las muestras de la Fase 02. [Tokens candidatos](prototipos-fase-02/tokens.css)

## Fundamentos cromáticos

El bosque profundo evoluciona de `#102E22` a `#123D30` y el papel de `#F3F0E6` a `#F7F5EF`. El blanco se conserva. La tinta y el verde natural mantienen su papel editorial con valores próximos a los actuales. Tierra y azul dejan su función de texto a variantes más oscuras. Las paletas científicas de los visores siguen su propia metodología y procedencia. [Tokens vigentes](../tokens.css) · [Inventario cartográfico](inventario-cartografico.md)

| Nombre | Valor | Aplicación |
| --- | --- | --- |
| Bosque profundo | `#123D30` | Titular, acción principal, cabecera B y pie. |
| Verde natural | `#477657` | Acento botánico e información secundaria en combinaciones comprobadas. |
| Salvia | `#A7B89B` | Muestras y superficie secundaria con texto tinta. |
| Papel natural | `#F7F5EF` | Fondo de lectura editorial. |
| Blanco | `#FFFFFF` | Cabecera A, paneles y documentos. |
| Tierra | `#A57845` | Acento y marcas decorativas. |
| Azul fluvial | `#4F8190` | Acento temático, filete de cita. |
| Tinta | `#202B25` | Cuerpo de lectura. |
| Niebla | `#DCE3D8` | Referencia clara e información secundaria inversa. |

| Función | Tokens y valores |
| --- | --- |
| Fondo y superficies | `--fondo #F7F5EF`, `--superficie #FFFFFF`, `--superficie-suave #EFF2E9` |
| Texto y títulos | `--texto #202B25`, `--texto-secundario #4A5950`, `--titulo #123D30`, `--texto-inverso #FFFFFF` |
| Enlaces | `--enlace #235767`, `--enlace-visitado #654660`, subrayado visible |
| Acciones | `--accion #123D30`, `--accion-hover #245746`, acción secundaria con delineado |
| Bordes | `--borde #CED7CA` para separación editorial, `--borde-control #65766B` cuando delimita un control |
| Foco y selección | `--foco #195C74`, `--foco-inverso #FFE193`, `--activo #E2EBDC` junto a texto, subrayado o estado accesible |
| Información | `--info #244F61`, `--info-fondo #E8F1F4` |
| Advertencia | `--aviso #65461D`, `--aviso-fondo #F3ECD9` |
| Error | `--error #8F3030`, `--error-fondo #FAEFEC` |
| Éxito | `--exito #28583A`, `--exito-fondo #E8F0E4` |
| Interfaz cartográfica | `--mapa-control #FFFFFF`, `--mapa-icono #123D30`, `--mapa-leyenda #EFF2E9`, `--mapa-borde #65766B` |

### Contraste de las combinaciones documentadas

Cálculo a partir de luminancia relativa sRGB. Se exigen 4,5:1 para texto normal, 3:1 para texto grande y 3:1 cuando el contraste es necesario para identificar un componente, su estado o un gráfico informativo. Los avisos incluyen el nombre del estado o una instrucción y los enlaces en lectura van subrayados. El contorno de foco de la propuesta es de 3 px. [WCAG 2.2](https://www.w3.org/TR/WCAG22/)

| Combinación | Contraste |
| --- | ---: |
| Texto en papel / sobre blanco | 13,44:1 / 14,65:1 |
| Texto secundario en papel / superficie suave | 6,79:1 / 6,54:1 |
| Enlace en papel / superficie suave | 7,32:1 / 7,05:1 |
| Enlace visitado en papel | 7,41:1 |
| Bosque en blanco / blanco en bosque | 12,10:1 / 12,10:1 |
| Blanco en acción al pasar el puntero | 8,31:1 |
| Niebla en bosque | 9,23:1 |
| Borde de control en papel / blanco | 4,42:1 / 4,82:1 |
| Foco en papel / blanco | 6,82:1 / 7,44:1 |
| Foco inverso en bosque | 9,47:1 |
| Bosque en fondo activo | 9,88:1 |
| Texto de información, aviso, error y éxito en su superficie | 7,74:1 · 7,28:1 · 7,07:1 · 7,07:1 |
| Verde natural, salvia, tierra y azul fluvial en papel | 4,82:1 · 1,93:1 · 3,59:1 · 3,95:1 |

La salvia, la tierra y el azul fluvial de base se reservan para superficies o acentos en la galería. Los textos y controles emplean las variantes semánticas indicadas. El filete de cita acompaña a una cita estructurada y acreditada.

## Tipografía

| Combinación | Lectura, personalidad y continuidad | Rendimiento y variantes |
| --- | --- | --- |
| Source Serif 4 + Inter | La serif distingue títulos, entradillas y citas de la consulta funcional. Inter sostiene lectura, navegación, datos, mapas y controles en una sola familia. | Source Serif 4 ofrece seis pesos, cinco tamaños ópticos, redonda y cursiva y repertorio Adobe Latin-4. Inter dispone de pesos 100–900, tamaños ópticos, cursiva real y cifras tabulares. La prueba final debe medir el peso WOFF2 y los cambios de métricas. |
| Manrope + Inter | Mantiene el ritmo de la cabecera y del sistema anterior. La similitud de género entre ambas familias produce una jerarquía más homogénea. | La variante usada por Google Fonts ofrece eje de peso y cobertura latina. El portal ya la solicita junto a Inter en algunas páginas. La presencia de variantes depende de los archivos concretos que se usen. |

La galería de la Fase 02 utiliza Georgia para la familia serif y Segoe UI para ambas apariencias sans en las capturas de Windows. La comparación usa el mismo texto, estilos y anchos por viewport. La sustitución sans aproxima el contraste entre serif y sans. La anchura, el espaciado, el peso y las cursivas reales de Source Serif 4, Inter y Manrope quedan por comprobar. [Source Serif 4](https://adobe-fonts.github.io/source-serif/) · [Inter](https://rsms.me/inter/) · [Manrope en Google Fonts](https://github.com/google/fonts/tree/main/ofl/manrope)

La Fase 03 implementa **Source Serif 4 + Inter** con archivos locales de procedencia y licencia verificadas. La validación final debe comprobar ñ, tildes, diéresis, apertura de interrogación y exclamación, símbolo decimal y combinaciones de cursiva, pesos y cifras tabulares. Medir bytes y solicitudes por plantilla, cambio de diseño al cargar y lectura con la red interrumpida. Considerar WOFF2 variable limitado a los rangos efectivamente usados, `font-display: swap` y precarga solo del archivo que afecte a la primera pantalla. La galería actual carga cero archivos de fuentes.

| Rol | Tamaño inicial con raíz de 16 px | Interlineado o criterio |
| --- | --- | --- |
| H1 | 32–64 px | 1,02. Un H1 semántico por documento, titular editorial. |
| H2 | 28–48 px | 1,10. Inicio de capítulo o sección. |
| H3 | 22–32 px | 1,18. Subtema o ficha breve. |
| H4 | 20 px | 1,25. Subnivel funcional en Inter. |
| H5 | 18 px | 1,30. Metadatos agrupados o detalle. |
| H6 | 16 px | 1,35. Último nivel semántico cuando corresponde. |
| Entradilla | 19–24 px | Serif, 1,45. Una idea principal. |
| Texto de lectura | 16–18 px | Inter, 1,58. Columna editorial medida. |
| Texto introductorio | 17–20 px | Inter, párrafo breve de orientación. |
| Leyendas y créditos | 14 px | Inter, 1,50. Descripción, autor, fuente, licencia y adaptación. |
| Nota metodológica | Cuerpo 16–18 px, metadatos 15 px | Inter. Fecha, escala, alcance y limitaciones. |
| Cita | 19–24 px | Serif, 1,45. Fuente cercana, Inter 15 px. |
| Etiquetas | 13 px | Inter, uso breve y peso 750. |
| Botones y navegación | 14–15 px | Inter, peso 650–675 y altura mínima de 44 px a escala normal. |
| Datos destacados | 30–56 px | Inter con cifras tabulares. Unidad, fecha, área y fuente visibles. |

## Retícula y espaciado

| Elemento | Propuesta reproducida |
| --- | --- |
| Contenedor general | Hasta 81 rem, 1296 px con raíz de 16 px. Márgenes entre 18 y 64 px, con centro a partir del ancho máximo. |
| Lectura | Hasta 68 ch y 46 rem, según medida tipográfica disponible. |
| Composición | Dos columnas contiguas en portada, ficha y comparaciones. Relación aproximada 38/62 en portada de escritorio, 44/56 en tableta y 58/42 en ficha. Lectura científica centrada en una columna. |
| Medianil | 16–32 px en muestras, ampliable cuando la fotografía sea protagonista. |
| Adaptación | Menú compacto hasta 1180 px, composición de una columna hasta 680 px y ajustes finos hasta 360 px. Los cambios de composición responden al espacio del contenido. |
| Ritmo | Pasos de 4, 8, 12, 16, 24, 32, 48 y 64 px a escala normal. |
| Secciones | 48–112 px de separación fluida, según ancho y tipo de composición. |
| Espacios internos | 8–16 px en controles, 16–32 px en notas o grupos y hasta 40 px en la comparación tipográfica. |

Los tamaños en rem conservan el ajuste de texto del navegador. Las fotografías pueden ocupar dos columnas y los mapas cuentan con desplazamiento local cuando lo requieren. El foco y el estado activo mantienen indicios visibles que acompañan al color. [Biblioteca de componentes](componentes-visuales-v2.md)

## Aplicación

Los tokens con prefijo `--eco-` definen color, estados, retícula y ritmo de Inicio y la interfaz común. `--font-body` y `--font-heading` sirven Inter a la interfaz y las lecturas. `--font-editorial` aplica Source Serif 4 a titulares seleccionados de Inicio. La altura del título y de su banda depende del contenido. [Tokens fuente](../tokens.css) · [Composición y tipografías](redisenio-portada-v2.md)
