# Genera generador-licencias.html (PRIVADO) con tu llave privada. NUNCA lo subas.
t=open('gen_tpl.html').read()
t=t.replace('__LIC__',open('lic.js').read()).replace('__PRIV__',open('private_key.json').read().strip())
open('generador-licencias.html','w').write(t);print('generador-licencias.html listo (privado)')
