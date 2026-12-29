# Publicar en GitHub Pages

El build ya genera las páginas estáticas, `sitemap.xml`, `robots.txt`, `404.html` y `.nojekyll`.

## Qué hace falta

1. El repositorio tiene que estar en GitHub.
2. En GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. El workflow `.github/workflows/deploy-pages.yml` se ejecuta al hacer push a `main`.

## Valores

Por defecto no hace falta configurar nada más. El workflow usa la URL que devuelve GitHub Pages.

Si quieres fijarla a mano, crea estas variables en **Settings → Secrets and variables → Actions → Variables**:

| Caso | `SITE_URL` | `BASE_PATH` |
| --- | --- | --- |
| Proyecto en subruta | `https://USUARIO.github.io/REPO` | `/REPO/` |
| Usuario u organización en raíz | `https://USUARIO.github.io` | `/` |
| Dominio propio, por ejemplo `.es` | `https://www.ejemplo.es` | `/` |

`SITE_URL` va sin barra final. `BASE_PATH` empieza y termina en `/`.

Para un dominio propio, añade también el dominio en **Settings → Pages → Custom domain** y el registro DNS que indique GitHub.

## Build local

```bash
SITE_URL=https://guia-azul.apps.grok.bot BASE_PATH=/ npm run build
```

Para una subruta:

```bash
SITE_URL=https://USUARIO.github.io/REPO BASE_PATH=/REPO/ npm run build
```
