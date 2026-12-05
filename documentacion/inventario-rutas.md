# Inventario de rutas y enlaces históricos

Versión de referencia de producción `c0ad648`, con los destinos de la integración local. Los cambios de destino deben conservar un contenido equivalente y probarse al cargar la página y al cambiar su fragmento.

## Rutas canónicas

| Ruta | Contenido |
| --- | --- |
| `/` | Inicio, Conoce Madre de Dios, biodiversidad y ciencia |
| `/territorio.html` | Atlas, lecturas territoriales y práctica |
| `/flora.html` | Flora y recorridos |
| `/historia.html` | Historia regional |
| `/ambiente.html` | Presiones, monitoreo y conservación |
| `/areas-protegidas.html` | Visor de conservación y fichas |
| `/biblioteca.html` | Catálogo y fuentes originales |
| `/fuentes-metodologia.html` | Evidencia editorial y cartográfica |
| `/fichas/castana.html` | Ficha, indicadores y fuentes de la castaña |

`/index.html` sirve el mismo Inicio que `/`. Conservar `/#ambiente`, `/#programas`, `/#biblioteca` y `/#explora-madre-de-dios`. Los fragmentos `#conoce-fuentes-ubicacion` y `#conoce-fuentes-provincias` identifican el bloque compartido de fuentes de ubicación y provincias. Los enlaces a fauna pueden incluir `?fauna=mamiferos&especie=Jaguar#biodiversidad`. La ficha de Castaña enlaza `/datos/fichas/castana-indicadores.csv` y `/datos/fichas/castana.json`.

## Revisión de los veinte destinos que diferían

| ID en Inicio | Rama auditada | Main | Integración local |
| --- | --- | --- | --- |
| `#conoce-fuentes-geografia` | `territorio.html#conoce-fuentes-geografia` | `fuentes-metodologia.html#metodologia-conoce` | `territorio.html#conoce-fuentes-geografia` |
| `#conoce-fuentes-personas` | `territorio.html#conoce-fuentes-personas` | `historia.html#fuentes` | `territorio.html#conoce-fuentes-personas` |
| `#territorio-actividades` | `territorio.html#territorio-actividades` | `index.html#investigaciones` | `territorio.html#territorio-actividades` |
| `#territorio-actividades-titulo` | `territorio.html#territorio-actividades-titulo` | `index.html#investigaciones` | `territorio.html#territorio-actividades-titulo` |
| `#territorio-beneficios` | `territorio.html#territorio-beneficios` | `territorio.html#territorio-humedales` | `territorio.html#territorio-beneficios` |
| `#territorio-beneficios-titulo` | `territorio.html#territorio-beneficios-titulo` | `territorio.html#territorio-humedales` | `territorio.html#territorio-beneficios-titulo` |
| `#territorio-cambios` | `territorio.html#territorio-cambios` | `ambiente.html#presiones` | `ambiente.html#presiones` |
| `#territorio-cambios-titulo` | `territorio.html#territorio-cambios-titulo` | `ambiente.html#presiones` | `ambiente.html#presiones` |
| `#territorio-ciencia` | `territorio.html#territorio-ciencia` | `ambiente.html#monitoreo` | `ambiente.html#monitoreo` |
| `#territorio-ciencia-titulo` | `territorio.html#territorio-ciencia-titulo` | `ambiente.html#monitoreo` | `ambiente.html#monitoreo` |
| `#territorio-conexiones` | `territorio.html#territorio-conexiones` | `territorio.html#territorio-humedales` | `territorio.html#territorio-conexiones` |
| `#territorio-conexiones-titulo` | `territorio.html#territorio-conexiones-titulo` | `territorio.html#territorio-humedales` | `territorio.html#territorio-conexiones-titulo` |
| `#territorio-fuente-cincia` | `territorio.html#territorio-fuente-cincia` | `ambiente.html#fuente-cincia` | `ambiente.html#fuente-cincia` |
| `#territorio-fuente-geobosques` | `territorio.html#territorio-fuente-geobosques` | `ambiente.html#fuente-geobosques` | `ambiente.html#fuente-geobosques` |
| `#territorio-fuente-incendios` | `territorio.html#territorio-fuente-incendios` | `ambiente.html#fuente-incendios` | `ambiente.html#fuente-incendios` |
| `#territorio-fuente-mercurio` | `territorio.html#territorio-fuente-mercurio` | `ambiente.html#fuente-mercurio` | `ambiente.html#fuente-mercurio` |
| `#territorio-fuente-satelites` | `territorio.html#territorio-fuente-satelites` | `ambiente.html#fuente-satelites` | `ambiente.html#fuente-satelites` |
| `#territorio-funcion-bosque` | `territorio.html#territorio-funcion-bosque` | `territorio.html#territorio-bosques` | `territorio.html#territorio-funcion-bosque` |
| `#territorio-funcion-humedal` | `territorio.html#territorio-funcion-humedal` | `territorio.html#territorio-humedales` | `territorio.html#territorio-funcion-humedal` |
| `#territorio-funcion-rio` | `territorio.html#territorio-funcion-rio` | `territorio.html#territorio-rios` | `territorio.html#territorio-funcion-rio` |

## Fragmentos directos de Territorio recuperados

| Enlace histórico | Destino |
| --- | --- |
| `territorio.html#conoce-fuentes-geografia` | Contenido o control en Territorio |
| `territorio.html#conoce-fuentes-personas` | Contenido o control en Territorio |
| `territorio.html#conoce-geografia` | Contenido o control en Territorio |
| `territorio.html#conoce-geografia-titulo` | Contenido o control en Territorio |
| `territorio.html#conoce-personas` | Contenido o control en Territorio |
| `territorio.html#conoce-personas-titulo` | Contenido o control en Territorio |
| `territorio.html#territorio-actividades` | Contenido o control en Territorio |
| `territorio.html#territorio-actividades-titulo` | Contenido o control en Territorio |
| `territorio.html#territorio-beneficios` | Contenido o control en Territorio |
| `territorio.html#territorio-beneficios-titulo` | Contenido o control en Territorio |
| `territorio.html#territorio-cambios` | `ambiente.html#presiones` |
| `territorio.html#territorio-cambios-titulo` | `ambiente.html#presiones` |
| `territorio.html#territorio-ciencia` | `ambiente.html#monitoreo` |
| `territorio.html#territorio-ciencia-titulo` | `ambiente.html#monitoreo` |
| `territorio.html#territorio-conexiones` | Contenido o control en Territorio |
| `territorio.html#territorio-conexiones-titulo` | Contenido o control en Territorio |
| `territorio.html#territorio-fuente-cincia` | `ambiente.html#fuente-cincia` |
| `territorio.html#territorio-fuente-geobosques` | `ambiente.html#fuente-geobosques` |
| `territorio.html#territorio-fuente-incendios` | `ambiente.html#fuente-incendios` |
| `territorio.html#territorio-fuente-mercurio` | `ambiente.html#fuente-mercurio` |
| `territorio.html#territorio-fuente-satelites` | `ambiente.html#fuente-satelites` |
| `territorio.html#territorio-funcion-bosque` | Contenido o control en Territorio |
| `territorio.html#territorio-funcion-humedal` | Contenido o control en Territorio |
| `territorio.html#territorio-funcion-rio` | Contenido o control en Territorio |

Las redirecciones a Ambiente admiten un enlace manual si JavaScript no está disponible. Los tres fragmentos de funciones de la práctica llevan al paso 2. El destino para empezar es `/territorio.html#territorio-actividades`.

## Los 86 puentes de Inicio

Se conservan los IDs del HTML de Inicio. Los destinos son relativos a su raíz y también están en el atributo `data-eco-destino`.

| Fragmento en Inicio | Destino en integración |
| --- | --- |
| `#conoce-fuentes-geografia` | `territorio.html#conoce-fuentes-geografia` |
| `#conoce-fuentes-personas` | `territorio.html#conoce-fuentes-personas` |
| `#flora-alimentos` | `flora.html#flora-alimentos` |
| `#flora-alimentos-titulo` | `flora.html#flora-alimentos-titulo` |
| `#flora-caso-aguaje` | `flora.html#flora-caso-aguaje` |
| `#flora-caso-aguaje-titulo` | `flora.html#flora-caso-aguaje-titulo` |
| `#flora-caso-castana` | `flora.html#flora-caso-castana` |
| `#flora-caso-castana-titulo` | `flora.html#flora-caso-castana-titulo` |
| `#flora-caso-madera` | `flora.html#flora-caso-madera` |
| `#flora-caso-madera-titulo` | `flora.html#flora-caso-madera-titulo` |
| `#flora-caso-medicinal` | `flora.html#flora-caso-medicinal` |
| `#flora-caso-medicinal-titulo` | `flora.html#flora-caso-medicinal-titulo` |
| `#flora-caso-paca` | `flora.html#flora-caso-paca` |
| `#flora-caso-paca-titulo` | `flora.html#flora-caso-paca-titulo` |
| `#flora-castana-titulo` | `flora.html#flora-castana-titulo` |
| `#flora-cifras-titulo` | `flora.html#flora-cifras-titulo` |
| `#flora-cultura` | `flora.html#flora-cultura` |
| `#flora-cultura-titulo` | `flora.html#flora-cultura-titulo` |
| `#flora-economia` | `flora.html#flora-economia` |
| `#flora-economia-titulo` | `flora.html#flora-economia-titulo` |
| `#flora-especies-maderables` | `flora.html#flora-especies-maderables` |
| `#flora-especies-no-maderables` | `flora.html#flora-especies-no-maderables` |
| `#flora-fuente-aguaje` | `flora.html#flora-fuente-aguaje` |
| `#flora-fuente-bambu` | `flora.html#flora-fuente-bambu` |
| `#flora-fuente-bdpi` | `flora.html#flora-fuente-bdpi` |
| `#flora-fuente-catalogo` | `flora.html#flora-fuente-catalogo` |
| `#flora-fuente-cesteria` | `flora.html#flora-fuente-cesteria` |
| `#flora-fuente-cobertura` | `flora.html#flora-fuente-cobertura` |
| `#flora-fuente-dispersion` | `flora.html#flora-fuente-dispersion` |
| `#flora-fuente-manejo` | `flora.html#flora-fuente-manejo` |
| `#flora-fuente-osinfor` | `flora.html#flora-fuente-osinfor` |
| `#flora-fuente-pfnm` | `flora.html#flora-fuente-pfnm` |
| `#flora-fuente-rockwell` | `flora.html#flora-fuente-rockwell` |
| `#flora-fuentes` | `flora.html#flora-fuentes` |
| `#flora-fuentes-titulo` | `flora.html#flora-fuentes-titulo` |
| `#flora-maderables` | `flora.html#flora-maderables` |
| `#flora-maderables-titulo` | `flora.html#flora-maderables-titulo` |
| `#flora-manejo` | `flora.html#flora-manejo` |
| `#flora-manejo-titulo` | `flora.html#flora-manejo-titulo` |
| `#flora-medicinales` | `flora.html#flora-medicinales` |
| `#flora-medicinales-titulo` | `flora.html#flora-medicinales-titulo` |
| `#flora-no-maderables` | `flora.html#flora-no-maderables` |
| `#flora-no-maderables-titulo` | `flora.html#flora-no-maderables-titulo` |
| `#flora-productos-usos` | `flora.html#flora-productos-usos` |
| `#flora-recorrido` | `flora.html#flora-recorrido` |
| `#flora-recorrido-titulo` | `flora.html#flora-recorrido-titulo` |
| `#flora-relaciones` | `flora.html#flora-relaciones` |
| `#flora-relaciones-titulo` | `flora.html#flora-relaciones-titulo` |
| `#flora-seguir` | `flora.html#flora-seguir` |
| `#flora-seguir-titulo` | `flora.html#flora-seguir-titulo` |
| `#selva-territorio-fuentes-modal` | `territorio.html#selva-territorio-fuentes-modal` |
| `#selva-territorio-fuentes-titulo` | `territorio.html#selva-territorio-fuentes-titulo` |
| `#territorio-actividades` | `territorio.html#territorio-actividades` |
| `#territorio-actividades-titulo` | `territorio.html#territorio-actividades-titulo` |
| `#territorio-aguajales` | `territorio.html#territorio-aguajales` |
| `#territorio-beneficios` | `territorio.html#territorio-beneficios` |
| `#territorio-beneficios-titulo` | `territorio.html#territorio-beneficios-titulo` |
| `#territorio-bosques` | `territorio.html#territorio-bosques` |
| `#territorio-bosques-titulo` | `territorio.html#territorio-bosques-titulo` |
| `#territorio-cambios` | `ambiente.html#presiones` |
| `#territorio-cambios-titulo` | `ambiente.html#presiones` |
| `#territorio-castanales` | `territorio.html#territorio-castanales` |
| `#territorio-ciencia` | `ambiente.html#monitoreo` |
| `#territorio-ciencia-titulo` | `ambiente.html#monitoreo` |
| `#territorio-conexiones` | `territorio.html#territorio-conexiones` |
| `#territorio-conexiones-titulo` | `territorio.html#territorio-conexiones-titulo` |
| `#territorio-fuente-aguaje` | `territorio.html#territorio-fuente-aguaje` |
| `#territorio-fuente-anp` | `territorio.html#territorio-fuente-anp` |
| `#territorio-fuente-cincia` | `ambiente.html#fuente-cincia` |
| `#territorio-fuente-cobertura` | `territorio.html#territorio-fuente-cobertura` |
| `#territorio-fuente-ecosistemas` | `territorio.html#territorio-fuente-ecosistemas` |
| `#territorio-fuente-geobosques` | `ambiente.html#fuente-geobosques` |
| `#territorio-fuente-incendios` | `ambiente.html#fuente-incendios` |
| `#territorio-fuente-mercurio` | `ambiente.html#fuente-mercurio` |
| `#territorio-fuente-satelites` | `ambiente.html#fuente-satelites` |
| `#territorio-funcion-bosque` | `territorio.html#territorio-funcion-bosque` |
| `#territorio-funcion-humedal` | `territorio.html#territorio-funcion-humedal` |
| `#territorio-funcion-rio` | `territorio.html#territorio-funcion-rio` |
| `#territorio-humedales` | `territorio.html#territorio-humedales` |
| `#territorio-humedales-titulo` | `territorio.html#territorio-humedales-titulo` |
| `#territorio-metodologia` | `territorio.html#territorio-metodologia` |
| `#territorio-metodologia-titulo` | `territorio.html#territorio-metodologia-titulo` |
| `#territorio-panel` | `territorio.html#territorio-panel` |
| `#territorio-provincias` | `territorio.html#territorio-provincias` |
| `#territorio-rios` | `territorio.html#territorio-rios` |
| `#territorio-rios-titulo` | `territorio.html#territorio-rios-titulo` |
