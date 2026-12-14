[English](README.md) | **Español**

<div align="center">

# Personal Website

**Un portfolio que puedes explorar como un escritorio de Windows 98.**

La web personal de Guillem Arcos: Ingeniería Multimedia, productos con
inteligencia artificial y una trayectoria en baloncesto profesional, dentro de
una interfaz de escritorio nostálgica.

**[Explorar la web →](https://guillemarcos.com)**

[![Web publicada](https://img.shields.io/badge/web-guillemarcos.com-008080)](https://guillemarcos.com)
[![Comprobaciones](https://github.com/guillemarcos14/Personal-Website/actions/workflows/ci.yml/badge.svg)](https://github.com/guillemarcos14/Personal-Website/actions/workflows/ci.yml)
[![Licencia del código: MIT](https://img.shields.io/badge/código-MIT-000080)](LICENSE)

</div>

![Escritorio real del portfolio con fondo mediterráneo, iconos clásicos y barra de tareas.](docs/images/desktop.jpg)

*Captura real de la web. La interfaz está disponible en español e inglés.*

## Qué puedes explorar

- **Arranque BIOS y bienvenida.** El recorrido conduce al escritorio; `/desktop` permite acceder directamente.
- **Carpeta «Sobre mí».** Agrupa Mi perfil, Portfolio y Contacto en ventanas con estética clásica.
- **Proyectos y trayectoria.** Blankmind AI, Civitas AI y [Anonymizer](https://github.com/guillemarcos14/Anonymizer), junto a la experiencia del autor.
- **Selector ES / EN.** Traducciones revisadas y elección de idioma persistente entre páginas y recargas.
- **Detalles de época.** Iconos pixelados, ventanas con relieve, sonidos y barra de tareas, con adaptación a pantallas estrechas.

## Imágenes de la web

![Ventana real del portfolio con las tarjetas ilustradas de los proyectos.](docs/images/portfolio.jpg)

*Las portadas son ilustraciones conceptuales; no representan capturas de las aplicaciones.*

<p align="center">
  <img src="docs/images/mobile.jpg" alt="Portfolio real en una pantalla móvil de 390 píxeles, con tarjetas de proyectos y selector de idioma." width="300">
</p>

![Detalle real del proyecto Anonymizer dentro de la ventana del portfolio.](docs/images/anonymizer.jpg)

## Qué se publica como código abierto

La **capa de personalización propia tiene licencia MIT**: JavaScript, estilos,
contenido y traducciones, herramientas Python, servidor local Node.js y adaptador
para Cloudflare Pages.

La web adapta [Retro '98 Portfolio](https://retro98.framer.ai/). **La plantilla y
su runtime de terceros no se incluyen.** Para construir la web completa se
necesita una copia local cuyo uso esté autorizado. Las comprobaciones de código y
pruebas del servidor funcionan desde una clonación limpia. Las imágenes y demás
recursos personales quedan fuera de MIT; consulta las
[atribuciones y el alcance](THIRD_PARTY_NOTICES.md).

## Carpetas

```text
src/          Comportamiento, estilos, contenido de ventanas e iconos SVG
content/      Textos, diccionario inglés y sustituciones de imágenes
assets/       Ilustraciones seleccionadas y capturas de proyectos
scripts/      Construcción, traducciones, validación y despliegue
docs/         Capturas y guías de desarrollo, arquitectura y publicación
tests/        Pruebas del servidor local y de los rangos CMS
server.mjs    Servidor de previsualización sin dependencias npm
```

La salida generada, la plantilla local, los CV y la música opcionales no se
versionan. El repositorio excluye las candidaturas, copias de seguridad y
documentación privada del espacio de trabajo original.

## Empezar

**Requisitos:** Node.js 22+ y Python 3.11+. No hacen falta paquetes npm.

```sh
git clone https://github.com/guillemarcos14/Personal-Website.git
cd Personal-Website
npm run check
npm test
```

Para construir la web completa, sigue la [guía de desarrollo](docs/development.md):
instala las dependencias Python e importa tu copia local autorizada de la base.
Después ejecuta:

```sh
npm run build
npm start
```

Abre [localhost:3000](http://localhost:3000) o [el escritorio](http://localhost:3000/desktop).
Los enlaces a CV, imágenes deportivas o música opcionales requieren aportar esos recursos localmente.

## Tecnologías y documentación

**JavaScript · CSS · HTML · Python · Node.js · Cloudflare Pages**

Las guías técnicas están en inglés. Explican cómo se integra el código propio con
el runtime original, cómo se conserva la navegación y cómo se sirven las lecturas
parciales del CMS.

| Guía | Contenido |
| --- | --- |
| [Desarrollo](docs/development.md) | Preparación local, archivos editables y comprobaciones |
| [Arquitectura](docs/architecture.md) | Construcción, traducciones, rutas y CMS |
| [Publicación](docs/deployment.md) | Preparación del paquete para Cloudflare Pages |
| [Contribuir](CONTRIBUTING.md) | Cambios y validación |
| [Atribuciones](THIRD_PARTY_NOTICES.md) | Alcance de MIT y recursos excluidos |
