#!/usr/bin/env python3
"""Genera «Mi Musiquita Plus» (la de los amigos, con código) a partir de la pública.

  1) python publica/crear_publica.py      → la pública de siempre (Mi Musiquita)
  2) python publica/crear_plus.py <carpeta de salida>     p. ej. la carpeta musiquita-plus del repo elguaro433.github.io

Es de pago, así que NO lleva nada de terceros que prohíba cobrar (20/12/2026): ni YouTube, ni Deezer (pide acuerdo comercial),
ni avances o carátulas de Apple (solo para promocionar su tienda), ni letras. Sí: música propia, radio y género de las canciones.
"""
import io, os, re, shutil, sys
RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PUB = os.path.join(RAIZ, '..', '..', 'Apps Android', 'mi-musica', 'web')
AQUI = os.path.join(RAIZ, 'publica', 'plus')
SALIDA = sys.argv[1] if len(sys.argv) > 1 else os.path.join(RAIZ, '..', '..', 'Apps Android', 'elguaro433.github.io', 'musiquita-plus')
VERSION = '1.0'
leer = lambda *p: io.open(os.path.join(*p), encoding='utf-8').read()
s = leer(PUB, 'index.html')

def cambiar(a, b, n=1):
    global s
    if s.count(a) != n: sys.exit('NO ENCAJA (%d veces, esperaba %d): %s' % (s.count(a), n, a[:90].replace('\n', '↵')))
    s = s.replace(a, b)

# 1 · Nombre, versión y sus propios cajones (misma dirección que las otras apps: en Android compartirían los datos)
s = s.replace('Mi Musiquita', 'Mi Musiquita Plus').replace('MI MUSIQUITA', 'MI MUSIQUITA PLUS')
s = re.sub(r"var APP_VERSION = '[\d.]+';", "var APP_VERSION = '%s';" % VERSION, s, count=1)
s = s.replace("'mm_", "'mmp_")
cambiar("DB_NOMBRE = 'mimusica'", "DB_NOMBRE = 'musiquitaplus'")
# 2 · En iPhone no hay manifiesto: así el icono guarda la dirección con el código y entra sola
cambiar("""document.write('<link rel="manifest" href="manifest.json">');""",
        """if(!/iPhone|iPad|iPod/.test(navigator.userAgent) && !(navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)) document.write('<link rel="manifest" href="manifest.json">');""")
# 3 · Fuera lo que no deja cobrar
cambiar("function jsonp(url, ms){\n", "function jsonp(url, ms){\n  return Promise.reject(new Error('sin Deezer'));\n")
cambiar("async function traerPortada(c){\n", "async function traerPortada(c){\n  return '';            // las carátulas de Apple son solo para promocionar su tienda\n")
cambiar("async function cargarLetra(){\n", "async function cargarLetra(){\n  return;\n")
s = re.sub(r"https://lrclib\.net/api/search", "about:blank", s)
# 4 · No arranca hasta que hay código
if s.count('\narrancar();\n') != 1: sys.exit('NO ENCAJA: arrancar()')
s = s.replace('\narrancar();\n', '\n/* arrancar() lo llama plus.js cuando la licencia vale */\n')
m = re.search(r"var INFORME_KEY = '([^']+)'", leer(RAIZ, 'index.html'))
plus = leer(AQUI, 'plus.js').replace('__PLUS_PUB__', leer(AQUI, 'llave_publica.txt').strip()).replace('__PLUS_KEY__', m.group(1))
fin = s.rfind('\n</script>\n</body>')
if fin < 0: sys.exit('NO ENCAJA: final')
s = s[:fin] + '\n' + plus + s[fin:]

os.makedirs(SALIDA, exist_ok=True)
def escribir(n, t): io.open(os.path.join(SALIDA, n), 'w', encoding='utf-8', newline='\n').write(t)
escribir('index.html', s)
for n in ('privacidad.html', 'terminos.html', 'guia.html', 'manifest.json'): escribir(n, leer(AQUI, n))
escribir('sw.js', leer(AQUI, 'sw.js').replace('__VERSION__', VERSION + '.0'))
for n in ('icon-180.png', 'icon-192.png', 'icon-512.png', 'icon-32.png', 'logo.png', 'favicon.ico'):
    shutil.copy(os.path.join(AQUI if os.path.exists(os.path.join(AQUI, n)) else PUB, n), os.path.join(SALIDA, n))
for mal in ('cnvmp3', 'lrclib', 'Elibel', 'emiliano@', 'e286dfd7', 'PRIVATE'):
    if mal in s: sys.exit('¡OJO! queda «%s»' % mal)
print('Escrito', SALIDA, '· versión', VERSION)
