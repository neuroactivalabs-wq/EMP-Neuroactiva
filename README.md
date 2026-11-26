# EMP · Empieza, emprende, empodérate

PWA offline-first (un solo archivo) para microemprendedores que venden por WhatsApp: catálogo, stock, caja, fiados y flyers.
Por Jesús Barrios · Neuroactiva Labs.

## Compilar
1. `python3 build.py` genera `dist/` (index.html, sw.js, manifest e iconos). No necesita ninguna clave.
2. Publica la carpeta `dist/` (Cloudflare Pages: emp-neuroactiva). Si se conecta a Git: comando `python3 build.py`, salida `dist`.

## Licencias (firma ECDSA)
- La app solo contiene la llave PÚBLICA (`lic.js`): comprueba códigos, no puede crearlos.
- La llave PRIVADA (`private_key.json`) NO está en el repositorio ni se publica. Con ella, `python3 build_generador.py` crea `generador-licencias.html` (privado).
