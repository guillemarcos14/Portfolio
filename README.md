**English** | [Español](README.es.md)

<div align="center">

# Personal Website

**A portfolio you can explore like a Windows 98 desktop.**

Guillem Arcos's personal website: multimedia engineering, AI products and a
professional basketball career, presented through a nostalgic desktop interface.

**[Explore the live website →](https://guillemarcos.com)**

[![Live website](https://img.shields.io/badge/website-guillemarcos.com-008080)](https://guillemarcos.com)
[![Source checks](https://github.com/guillemarcos14/Personal-Website/actions/workflows/ci.yml/badge.svg)](https://github.com/guillemarcos14/Personal-Website/actions/workflows/ci.yml)
[![Code license: MIT](https://img.shields.io/badge/code-MIT-000080)](LICENSE)

[Features](#explore-the-portfolio) · [Screenshots](#a-closer-look) · [Development](docs/development.md) · [Architecture](docs/architecture.md)

</div>

![The actual portfolio desktop, with a Mediterranean wallpaper, classic icons and a Windows-style taskbar.](docs/images/desktop.jpg)

*The real website, captured at desktop width. The interface is available in Spanish and English.*

## Explore the portfolio

- **Start at the BIOS.** A boot sequence and welcome screen lead into the desktop; `/desktop` opens it directly.
- **Open “About me”.** A native-style folder groups the profile, portfolio and contact windows.
- **Browse the projects.** Read about Blankmind AI, Civitas AI and [Anonymizer](https://github.com/guillemarcos14/Anonymizer), alongside the author's background.
- **Switch ES / EN.** Reviewed translations, project content and navigation retain your language choice across routes and reloads.
- **Enjoy the details.** Pixel icons, beveled windows, startup sounds, a taskbar and layouts adapted to narrow screens.

## A closer look

![The portfolio window showing illustrated project cards in the Windows 98 inspired interface.](docs/images/portfolio.jpg)

*Real portfolio screenshot. The project cover illustrations are conceptual artwork, not screenshots of the products.*

<p align="center">
  <img src="docs/images/mobile.jpg" alt="The actual portfolio on a 390-pixel mobile viewport, with project cards and the language selector." width="300">
</p>

*The same portfolio on a narrow screen.*

![The Anonymizer project page, with its description and links inside the retro window shell.](docs/images/anonymizer.jpg)

## What is open source here?

This repository publishes the **original customization layer under MIT**:
browser scripts, styles, translation/content files, the Python build, local
Node.js server and Cloudflare Pages adapter.

The live website adapts [Retro '98 Portfolio](https://retro98.framer.ai/).
**Its third-party template/runtime is not included.** Building the complete
website requires an authorized local reference kit. A fresh clone can run source
checks and runtime tests without that kit. Personal media and documentation
images are outside the MIT grant; see [attributions and scope](THIRD_PARTY_NOTICES.md).

## Project structure

```text
src/          Browser behavior, styles, window content and SVG icons
content/      Spanish copy, English dictionary and image mapping
assets/       Selected portfolio illustrations and project screenshots
scripts/      Build, translation, validation and deployment tooling
docs/         Screenshots, development, architecture and deployment guides
tests/        Local preview and Cloudflare CMS byte-range checks
server.mjs    Dependency-free local preview server
```

Generated output, the third-party reference kit and optional CV/music files stay
outside version control. The original workspace's job applications, backups and
personal documents are not part of this repository.

## Get started

**Requirements:** Node.js 22+ and Python 3.11+. No npm packages are required.

```sh
git clone https://github.com/guillemarcos14/Personal-Website.git
cd Personal-Website
npm run check
npm test
```

To build and preview the full website, follow [the development guide](docs/development.md)
to install the Python dependencies and import your authorized local reference kit,
then run:

```sh
npm run build
npm start
```

Open [localhost:3000](http://localhost:3000) or [the desktop directly](http://localhost:3000/desktop).
Missing optional CV, sports images and music remain unavailable until supplied locally.

## Built with

**JavaScript · CSS · HTML · Python · Node.js · Cloudflare Pages**

The custom browser scripts extend the original Framer/React runtime. The build
keeps the existing page router and CMS format, adds local content and routes, and
creates a static deployment artifact. The preview server and Pages worker preserve
the CMS's query-based byte reads. See [architecture](docs/architecture.md) for the details.

| Guide | Contents |
| --- | --- |
| [Development](docs/development.md) | Local inputs, setup, editing and checks |
| [Architecture](docs/architecture.md) | Build, localization, routing and CMS behavior |
| [Deployment](docs/deployment.md) | Cloudflare Pages artifact preparation |
| [Contributing](CONTRIBUTING.md) | Focused changes and validation |
| [Attributions](THIRD_PARTY_NOTICES.md) | MIT scope, template and media exclusions |
