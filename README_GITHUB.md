> **Edición de GitHub:** conserva juntos el index.html y Build de este repositorio. Los bloques de 7,5 MB son distintos a la distribución local anterior, aunque los bytes del motor y los datos reconstruidos son idénticos. No mezcles las dos divisiones.

## Privacidad de Lucas
La foto ahora está integrada directamente en index.html. Antes de publicar
este archivo, confirma el permiso del padre, madre o tutor de Lucas.
La publicación haría visible su foto para quienes accedan al sitio.
No se ha publicado ningún archivo.

# Preparación para GitHub Pages

El lanzador utiliza únicamente rutas relativas a `./Build/`. No requiere
un servidor Python al publicarse en Pages. Conserva todos los archivos de
Build de tu instalación original 3.8.1, sin cambiar sus nombres ni unir las
partes. El juego completo ocupa aproximadamente 610 MB y cada archivo
dividido ocupa como máximo 15 MB. La primera carga puede ser pesada; la
compatibilidad depende de la memoria, WebGL y almacenamiento del dispositivo.

**Permisos:** esta es una adaptación de la instalación que ya tienes.
El archivo CREDITOS.txt identifica las traducciones comunitarias y su
licencia. No se ha acreditado permiso de redistribución pública de todos
los archivos del juego. Publica el Build y la adaptación únicamente si
tienes autorización para hacerlo. Que un archivo esté en GitHub no significa
que su licencia permita redistribuirlo. No se ha publicado nada por ti.

## Preparación local

Sigue LEEME.txt y comprueba el guardado tras terminar un nivel y reiniciar
el navegador. Comprueba la ventana de novedades, las descripciones,
la ayuda, el almanac y los modos de juego disponibles. Si la traducción
o un icono sigue fallando, conserva una captura y el nombre de la pantalla.

## Publicación (cuando tengas autorización y hayas completado la prueba)

1. Crea un repositorio en GitHub. Conserva los créditos del juego y el puerto.
2. Coloca a nivel raíz los archivos index.html, .nojekyll, .gitignore,
   CREDITOS.txt y tu carpeta Build (con todas sus partes).
   No subas el ZIP entero, el iniciador de Windows ni copias de tus partidas.
3. Sube y confirma los archivos en la rama main. Puedes subir las partes
   por grupos desde Add file > Upload files o usar Git/GitHub Desktop.
4. Settings > Pages > Build and deployment > Deploy from a branch.
   Selecciona main y /(root), y pulsa Save.
5. Cuando GitHub termine de desplegar, abre el enlace que muestra Pages,
   normalmente https://TU-USUARIO.github.io/TU-REPOSITORIO/.
6. Para migrar tu avance local, exporta desde la instalación antigua y
   abre el enlace publicado añadiendo ?importar=1. Elige el JSON exportado
   y confirma. Termina un nivel y vuelve a comprobar que se conserva.

El guardado depende del navegador, el perfil, el dominio y la ruta del
juego. Es local, no un servicio de sincronización en la nube ni un commit
a GitHub. Si cambias de dispositivo debes usar la copia de seguridad.
Nunca publiques el JSON de tu partida. Sigue disfrutando del juego
desde el enlace, no desde la vista de archivos del repositorio.

Documentación oficial:
- https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
- https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits
- https://docs.github.com/en/repositories/working-with-files/managing-files/adding-a-file-to-a-repository
