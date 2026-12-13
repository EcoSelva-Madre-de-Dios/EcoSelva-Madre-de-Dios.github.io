# Actualizar EcoSelva

La publicación requiere autorización expresa del propietario. Revisa los cambios en la rama de integración y abre una revisión a `main` solo al recibirla. Actualizar `main` en GitHub activa el evento `push` del flujo **Verificar y publicar EcoSelva**. La ejecución del flujo en un Pull Request comprueba el sitio sin desplegarlo.

GitHub Pages usa **GitHub Actions** con el flujo `.github/workflows/publicar.yml`. El trabajo de verificación en Ubuntu genera las páginas y los recursos agrupados, valida datos, rutas, privacidad y cartografía, y ejecuta pruebas de navegador. Después de una verificación satisfactoria, el trabajo de publicación usa el entorno `github-pages`. La ejecución manual también puede desplegar según las reglas vigentes del entorno. Para el piloto, usa el flujo de revisión por Pull Request.

Edita los archivos fuente, como `index.html`, `style.css`, `ecoselva.css`, `flora.css` y `territorio.css`. `assets/` contiene las versiones agrupadas que genera el flujo. El registro editorial principal es `datos/fuentes.json`; `datos/biblioteca/documentos.json` se genera desde ese registro. Los conjuntos científicos conservan su procedencia y sus fechas propias.

Los enlaces del menú y del pie de las lecturas se editan en `herramientas/actualizar_navegacion.py`. `dialogos.js` gestiona las ventanas y `navegacion.css` controla el bloqueo del fondo. Las páginas editoriales usan sus paquetes ligeros; la portada y las lecturas del mapa conservan sus estilos específicos.

Para generar y revisar los cambios localmente, abre PowerShell en la raíz del repositorio. El generador necesita Python 3:

```text
python herramientas/actualizar_sitio.py
```

Si `python` no funciona, usa `python3 herramientas/actualizar_sitio.py` o `py -3 herramientas/actualizar_sitio.py`. En Windows, el verificador prueba esas tres variantes, descarta el alias de Microsoft Store si no puede ejecutar código y configura la consola para trabajar en UTF-8:

```powershell
.\herramientas\verificar-publicacion.ps1
```

Si Windows impide ejecutar scripts por la política local, usa una excepción limitada a esa ejecución:

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File .\herramientas\verificar-publicacion.ps1
```

En otros sistemas puedes ejecutar directamente `python3 herramientas/verificar_sitio.py`.

Las suites de navegador requieren Node.js, Playwright y, para las pruebas automatizadas de accesibilidad, `@axe-core/playwright`. Con las dependencias disponibles, genera el artefacto en un directorio vacío y sirve únicamente ese directorio en localhost.

```text
python herramientas/preparar_publicacion.py _site/revision-local
python -m http.server 8765 --bind 127.0.0.1 --directory _site/revision-local
```

Si corresponde, sustituye `python` por `python3` o `py -3`. En otra terminal, también desde la raíz, ejecuta las pruebas que necesites:

```text
node herramientas/verificar_lectura.cjs
node herramientas/verificar_interacciones.cjs
node herramientas/verificar_atlas.cjs
```

Los scripts aceptan otra URL base como primer argumento. El flujo de GitHub también ejecuta `herramientas/verificar_experiencia.cjs` y comprueba la caché con `herramientas/verificar_cache.cjs`.

La publicación añade una versión a CSS, JavaScript y las solicitudes de datos, para que una actualización use los recursos correspondientes. Las herramientas, los archivos de recuperación y los originales sin referencias quedan fuera del artefacto. El inventario cartográfico forma parte de la publicación por estar enlazado como fuente. El identificador del artefacto depende de las rutas y bytes de la plataforma de compilación. Registra el identificador del artefacto de Actions y coteja su contenido con el candidato revisado.

Sitio: [EcoSelva Madre de Dios](https://ecoselva-madre-de-dios.github.io/).

## Integración y reversión del piloto

- Registra la referencia de producción y comprueba que coincida con la base de la revisión. Conserva el respaldo Git verificado y las huellas publicables, fuera del artefacto.
- Usa un commit de merge del Pull Request como punto de reversión si el repositorio admite esa opción. Antes de integrar, verifica que el árbol propuesto conserve el código revisado y que pasen los controles del Pull Request.
- Tras la integración autorizada, comprueba el commit servido, las rutas y enlaces históricos, las fotografías de Inicio, ambos visores, Biblioteca, Aula y las actualizaciones de caché en un origen con historial y otro limpio.
- Si hay pérdida de datos o rutas, exposición de archivos internos, bloqueo de teclado o degradación crítica de la PWA, detén la publicación o prepara un Pull Request de reversión. Revierte el cambio de integración y usa un identificador de caché nuevo para la reversión. Verifica la migración desde el trabajador que esté publicado. Conserva el historial y las cachés ajenas.
