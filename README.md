# EMP · Empieza, emprende, empodérate

PWA offline-first (un solo archivo) para microemprendedores que venden por WhatsApp: catálogo, stock, caja, fiados y flyers.
Por Jesús Barrios · Neuroactiva Labs.

## Compilar
1. Crea `secret.txt` con tu clave privada de licencias (NO se sube al repo).
2. `python3 build.py` genera `index.html`.
3. Publica `index.html`, `sw.js`, `manifest.webmanifest` e `icons/` (Cloudflare Pages: emp-neuroactiva).

`generador-licencias.html` (privado) se genera a partir de `gen_tpl.html` y la clave; nunca lo publiques.
