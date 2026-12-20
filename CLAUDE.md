# 🎵 Mi Música — dónde quedamos

> **Para el futuro Claude:** lee `README.md` primero (qué es, qué tiene, cómo
> publicarla). Esto es solo lo que NO se ve en el código. La historia completa
> versión a versión está en `git log` (y la versión larga de este fichero,
> en el commit anterior al 11/10/2026).
> El usuario es **Emmanuel Díaz** (estudiante de ing. informática, vive en
> Andorra, venezolano). Habla en español, tono cercano y honesto, sin sermones.
> **Nunca digas "robar" ideas; se dice "copiar/inspirarse".** Sus apps llevan
> crédito "Familia Díaz González · Creador: Emmanuel Díaz" y firma
> "Emmanuel Díaz". **Escribe por voz**: confirmar nombres dudosos.

## Estado (25/10/2026, v2.14)

- Publicada, la usan él (iPhone 14 Pro, 393×852) y Elibel (iPhone 16 Pro Max,
  440×956), ambos iOS 18.7. Coche: Dacia con CarPlay. Escucha reggaetón,
  salsa, bachata.
- Versión **X.Y**; subir SIEMPRE `APP_VERSION` (index.html) y `VERSION` (sw.js)
  juntos. `buscarActualizacion` compara por desigualdad de texto.
- **11/10/2026: retoma la App Store** (estaba en pausa desde el 4/10). Ver
  «App Store» abajo.
- Informes del 11/10 de los dos móviles con la 2.5: sin fallos nuevos. La 2.6
  solo apunta `orden de iOS: ▶/pausa/parar` en la línea de tiempo.

- **v2.39 (20/12/2026)** — no encontraba el enlace: botón «Compartir el enlace de la app» en Ajustes → Amigos y en la lista, y compartir en cada amigo.
- **v2.38 (20/12/2026) — «Amigos»: membresías de Mi Musiquita Plus.** Solo en el perfil de Emmanuel (Ajustes → Amigos, `hayAmigos()`): crea
  códigos, da días (7, 15, 1 mes, 1 año, sin fin o los que escriba), alarga, activa/desactiva, marca prueba o miembro, ve en qué teléfonos se usa
  y lo borra. **Él cobra por su cuenta**; la app no lleva pagos.
  - **Mi Musiquita Plus** = https://elguaro433.github.io/musiquita-plus/ (carpeta `musiquita-plus` del repo `elguaro433.github.io`). Se genera con
    `publica/crear_publica.py` y después `publica/crear_plus.py <carpeta>`; lo suyo está en `publica/plus/`. No tocar «Mi Musiquita» (Google Play, gratis).
  - Al ser de pago NO lleva YouTube, Deezer, avances ni carátulas de Apple, ni letras: sus normas no dejan cobrar. Tampoco «Descargar».
  - Licencia = JSON firmado (ECDSA P-256) en `familias/<PBKDF2 del código>/appdata/licencia`; los aparatos, en `…/aparatos` (2 por código). La app de
    los amigos comprueba la firma con `publica/plus/llave_publica.txt`, al abrir y cada 10 min; sin internet vale 7 días.
  - La llave privada está SOLO en el PC (`MiCasa\.miembros_llave.json`, fuera de git) y en su iPhone (`mm_miembros_llave`), adonde llega cifrada por
    `appdata/musica-miembros-llave.<id del móvil>` con la clave `k` de ese móvil. Móvil nuevo o datos borrados: hay que volver a ponérsela desde el PC.
  - Límite: es una app web; alguien que sepa programar podría saltarse el bloqueo en su propio teléfono. No puede fabricar códigos ni tocar los de otros.
- **v2.37 (20/12/2026) — lo mismo en las apps de los niños** (lo pidió él: «haz todo esto en la app de Emiliano y en la de Emmanuel»,
  que es `alejandro`). `hayWeb()` ya es para los cuatro; la versión pública sigue sin este bloque. Diferencias con `esNino()`:
  (1) «Descargar»: primero la lista de sus vídeos con ❤️ (`pintarElige`, clase `.elige`); al tocar uno se copia y sale la casilla.
  Sin «Ver la web entera» ni «Abrir aparte». Ojo: la casilla es de otra web y admite cualquier enlace que peguen. (2) La ficha no
  propone nada explícito. (3) Avisos: siguen a los canales con 2 ❤️ o más (no tienen MP3), el PC no les manda nada explícito y solo
  de 10:00 a 20:00. (4) «Nuevo en YouTube» pasa por `sanos()` = `PALABRAS_NO` + `quitarExplicitas(…, estricto)`; máximo 4 por canal.
  `PALABRAS_NO` lleva ya palabras en portugués (escuchan phonk y funk de Brasil). Las tabletas miden 1334×800 CSS (dpr 1,5).
- **v2.36 (20/12/2026) — (1) «Descargar» con solo la casilla y los botones.** La web de fuera se pinta a 357 px, se agranda
  (`--k`) y se recorta desde y=355 (`#web-caja`); al tocar dentro se alarga para ver el progreso. «Pegar otro enlace» la recarga.
  Si ellos cambian su página el recorte se descoloca: ajustar los 355/143/291 px o usar «Ver la web entera». Comprobado con un
  vídeo libre (Big Buck Bunny) en Chrome: la descarga sale sola desde el marco (no siempre: entonces, «Download»); a veces baja M4A en vez de MP3.
  **(2) «Nuevo en YouTube» en Inicio** (`estanteYT`, `cargarYTNuevo`): últimos vídeos de los canales de sus cantantes. Los busca el
  PC (`..\MiCasa\musica.py`, RSS oficial de YouTube, cada 2 h) y los deja cifrados con una clave de cada móvil (`claveMovil`) en
  `appdata/musica-youtube-<persona>`. Solo sale en móviles con los avisos puestos. No usa su cuenta de YouTube.
- **v2.35 (20/12/2026) — aspecto nuevo.** Pidió algo más moderno, bonito y llamativo pero simple. Todo en un bloque al final del
  `<style>` («Aspecto v2.35»): sin marcos, un solo botón en degradado por pantalla (`--marca`), lo elegido en claro, y todos los
  colores salen del tema (antes «Color» dejaba botones morados). Inicio: saludo + nombre y la tarjeta «Toda mi música» con
  las carátulas propias (`tarjetaTodo`). Fuera «Buscar cualquier emisora del mundo» (solo llevaba a la casilla de arriba).
  Se mantiene lo cerrado: neón morado/rosa por defecto y la barra de abajo.
  Además: «Varios» ya no cuenta como cantante, y `subirInforme()` apunta la copia como hecha al terminar (antes al empezar: si la
  app se recargaba al actualizarse, la copia se perdía y no se repetía en 3 h; pasó en el iPhone de Emmanuel el 20/12).
- **v2.34 (20/12/2026) — avisos de canciones nuevas (notificaciones de verdad).** Solo emmanuel y elibel; tarjeta «Avisos de
  canciones nuevas» en Ajustes (`tarjetaAvisos`, `activarAvisos`, `subirAvisos`, `repasarAvisos`). Los manda el PC de casa:
  `..\MiCasa\musica.py`, un hilo de `casa.py`, con el `push.py` y la clave VAPID de Mi Casa (`VAPID_PUB` es la misma).
  Nube: `appdata/musica-avisos-<persona>` → `moviles.<id>.cifrado` (llave `INFORME_PUB`; dentro: dirección del aviso y cantantes) y
  `musica-avisos-pc` (lo escribe el PC: `revision`, `prueba`, `pruebaOk`). Mira Apple cada 8 h de 10:00 a 22:00; lo que ya
  estaba publicado al empezar a seguir a alguien no avisa. Seguidos = `cantantesSeguidos()` (los de `mm_sigue_`, más los 8 con más
  canciones, menos `mm_nosigue_`). Al tocar el aviso con la app abierta NO se recarga (`ABRIR` por postMessage): cortaría la música.
  «Reparar la app» quita el service worker y con él los avisos: `repasarAvisos()` los vuelve a poner al abrir.
  Probado entero con servicios simulados; FALTA verlo en un iPhone de verdad.
- **v2.33 (20/12/2026) — ficha de lo descargado y repaso de toda la app.** (1) «Añadir el MP3 descargado» pasa por una
  ficha (`abrirFichas` → `siguienteFicha` → `pintarFicha` → `guardarFicha`, hasta 10 archivos, uno a uno): `limpiarDescarga()`
  quita la basura del nombre, `opcionesFicha()` busca en Apple y, si no encaja nada, también en Deezer; `notaFicha()` compara
  palabras y duración (nivel 2 = segura, 1 = «creo que es esta», 0 = solo sugerencia). La carátula se guarda DENTRO de la canción.
  Si ya la tiene, avisa con los kbps de las dos. El mismo archivo otra vez = corrige los datos. Solo emmanuel y elibel; el
  botón de Biblioteca sigue entrando directo. (2) Copiar enlace → aviso con botón «Ir a Descargar» y recordatorio allí
  (`mm_yt_copiado`); a la web de fuera NO se le puede poner el enlace (otro dominio; probado `?url=`, `?v=`, `#`…).
  Él pidió la descarga automática dentro de la app: se le dijo que NO (bajar audio de YouTube desde la app).
  (3) Arreglos: filas de Inicio metidas hacia dentro y cortadas; ▶ y «modo coche» sin nada puesto no hacían nada
  (`nadaQueRetomar`); el aviso tapaba el ▶ en modo coche; restaurar dos veces duplicaba las listas; a Elibel le salía «Elibel
  tiene las suyas»; «Ocupa en el teléfono» decía 9 MB (iOS no cuenta los MP3): ahora suma los archivos. `sw.js` ya no guarda
  las 6 pantallas de arranque (6 MB por móvil y por versión). Probado en WebKit y Chrome; FALTA en iPhone de verdad.
- **v2.32 (20/12/2026) — (1) pestaña «Descargar»** (5.º botón, solo emmanuel y elibel) con `cnvmp3.dev` en un iframe
  con sandbox. La pidió él el 20/12 tras avisarle de que el dominio es nuevo y sin confirmar (el conocido era cnvmp3.com,
  caído desde el 12/12). Cambia lo que ponía en «Decisiones CERRADAS». Para quitarla o cambiar de web: `WEB_DENTRO`.
  SIN PROBAR en iPhone: si la descarga sale dentro de la app; si no, «Abrir aparte». La pública no la lleva.
  Los vídeos de YouTube con ❤️ llevan al lado un botón de copiar el enlace (`btnEnlaceYT`), solo ellos dos.
  **(2) `aparatoVacio()`:** un navegador sin música ya no tapa la copia/informe buenos (el 20/12 la app abierta en el PC
  dejó la copia de Emmanuel en 0 canciones). No abrir versiones viejas en el PC con `?p=`.
- **v2.31 (13/12/2026) — copia automática en la nube.** `datosCopia()` (lo mismo que la copia manual de Ajustes,
  sin MP3) sube cifrada a `appdata/musica-copia-<persona>` junto con el informe (como mucho cada 3 h). Sacarla:
  `node ../../_utiles/copia_musica.js [persona]` → `Escritorio\Copias Mi Música\MiMusica-<persona>-<fecha>.json`;
  se manda al teléfono y en la app Ajustes → «Restaurar una copia». En la pública no sube nada (el bloque se quita).
- **v2.30 (13/12/2026) — informes CIFRADOS.** El id de `familias/e286…52ef` y la key van en el código público y
  esa ruta deja leer, listar y escribir a cualquiera (comprobado). Ahora `subirInforme()` sube el campo `cifrado`
  (`v1.<llave RSA-OAEP>.<iv>.<AES-GCM>`, función `cifrarInforme()`, llave pública `INFORME_PUB`) en vez de `texto`.
  La privada SOLO en el PC: `Familia/.informes_clave_privada.pem` (fuera de git; si se pierde, ya no se leen los
  informes nuevos: crear otra con node y cambiar `INFORME_PUB`). Leer: `node ../../_utiles/informes_nube.js
  musica-informe-<persona>` (también usan eso `leer_informes_musica.sh` y `resumen_informes_musica.py`).
  La pública (Mi Musiquita) no cambia: `crear_publica.py` quita todo ese bloque. Aventura Espacial sigue sin cifrar.
- **Repaso del 12/12/2026 (informes con la 2.29 de los 4: Emmanuel 11/12, Elibel 8/12, Alejandro 6/12, Emiliano 12/12): sin fallos nuevos.**
  Elibel y los niños: solo cortes de red. Emmanuel: radio en el coche bien (pausas de iOS al bajarse y vuelta al abrir); los «fantasmas»
  se arreglaron solos (`play() aceptado`). Las «pausas por otra app» llevan `stalled` 3-4 s DESPUÉS de la pausa: eso es normal
  (un directo en pausa deja de leer), no prueba un corte de red; no tocar. Ningún mix largo sonó: `cargado hasta` (v2.29) sigue sin ver.

- **v2.29 (01/12) — mixes largos que se paraban solos con la pantalla apagada (informe 1/12 y días antes):**
  con mixes de 35-113 MB (álbum «Mezclas»), de fondo llegaban `pause` sin orden de nadie a los 9-15 min
  (t=536, 613, 763, 900) con `stalled` justo antes o 3 s después. Sospecha (SIN CONFIRMAR): de fondo iOS deja de
  leer el blob y se acaba lo cargado. (1) `stalled` de canción apunta `canción: atasco de carga · en X · cargado hasta Y`
  (`cargado()`); (2) pausa con atasco < 3 min, o atasco < 15 s después de la pausa → `seguirTrasAtasco()` (un `play()`
  cada 20 s; si lo rechaza, rescate/▶ como antes); (3) `emptied` sin cambio de fuente propio (`tFuentePropia`) →
  vuelve a `posCancion` (a las 07:47 el mix de 1 h volvió al segundo 0); `repararCancion` también conserva el punto.
  Probado en Chrome simulando los eventos. **Mirar en el próximo informe** `cargado hasta`: si es ≈ el punto donde
  se paró, se confirma el blob; entonces la solución de verdad sería otra (p. ej. trocear o servir el mix de otra forma).

- **v2.28 (28/11) — «Alegre del mundo»:** 9 emisoras nuevas en `EMISORAS` (`ciudad:'Alegre'`, grupo
  `['Alegre','🌴','Alegre del mundo']` en `CIUDADES`): Z 92 Miami, La Mega Medellín 92.9, Top Urbano, Latina Reggaeton,
  Top Salsa Radio, Colombia Salsa Dura, Latina Bachata, FieraMix, Top Merengue Radio. Elegidas por votos en Radio Browser
  (salsa/reggaetón/bachata/merengue), solo https y sin enlaces con token (zeno/surfernetwork caducan); las 9 sonaron en
  Chrome. Descartadas: rautemusik Salsa (404) y las de StreamTheWorld de Medellín (no se pueden comprobar desde el PC:
  STW corta a 32 KB a curl incluso con LOS40 España, que sí va). `marcarAlegres()` (en `cargarDatos`) las pone ❤️ UNA vez
  y solo con `yo==='emmanuel'` (`mm_fav_alegres`); aviso `emisoras alegres marcadas como favoritas: N` en el informe.

- **v2.27 (28/11) — radio que se quedaba muda al pasar de emisora con la pantalla apagada (informe del 27/11, 18:27–18:30):**
  ⏭ a una emisora que no conectaba (sin cobertura, 3,5 min «conectando»); al pulsar ⏭ otra vez, el `play()` colgado
  de la anterior se canceló (AbortError) y su `catch` lanzó `programarReconexion()` de la NUEVA (Planeta 105.3), que
  cambió `audio.src` de fondo → iOS la pausó y quedó muda. (1) `tocarRadio` lleva `turnoRadio`: un `play()` de otro
  turno o un AbortError no reconecta (`radio: el play() de antes se canceló`). (2) El temporizador de
  `programarReconexion` con `document.hidden` NO cambia la fuente: solo `play()`; si iOS lo rechaza,
  `quedarEnPausaVisible()` (`radio: reintento de fondo sin cambiar la fuente` / `play() de fondo aceptado/rechazado`).
  Probado en Chrome con una copia sin subida de informes. Límite que sigue: de fondo, una emisora que no conecta no
  puede saltar sola a otra (iOS no deja cambiar la fuente sin un toque); ⏭ sí.
  Ojo: `index.html` y `sw.js` están ahora en **LF** (no CRLF): parchear conservando `newline=''`.

- **v2.19/2.20 (19/11) — lista de canciones:** `subirInforme` sube también `musica-canciones-<yo>` (título | cantante | álbum | género | año | duración | tamaño | veces | fav | añadida | avisos: sin duración/cantante/carátula, archivo < 50 KB). Leer: `TIPO=canciones sh ../../_utiles/leer_informes_musica.sh`. La 2.19 salió rota ~3 min (saltos de línea reales dentro de un texto JS al parchear con Python): **comprobar la consola tras publicar**.

- **v2.18 (19/11) — informe automático:** `subirInforme()` manda `textoInforme()` a Firestore (`familias/e286dfd7…52ef/appdata/musica-informe-<yo>`, REST sin SDK, como mucho cada 3 h, al abrir y al salir). Leer con `sh ../../_utiles/leer_informes_musica.sh [persona]`. El aviso «Hacer copia» de Inicio ya no sale (la copia manual sigue en Ajustes). Ojo: el id va en el código público; el informe no lleva nada sensible.

- **v2.17 (02/11) — informe directo:** «Enviar informe» abre `whatsapp://send?phone=376644516` (su número, lo pidió él; si no se abre, `wa.me` al mismo chat) con el texto, y además lo copia en el mismo toque (ClipboardItem con promesa) por si WhatsApp no recibe el texto entero (el informe real ronda 12.000 caracteres). Antes: hoja de compartir. Sin probar en iPhone.

- **v2.16 (02/11) — informe del 2/11 con la 2.15:** «apple · Load failed (×2)» + «descanso para itunes.apple.com» en cada apertura. Causa: con user-agent de iPhone, `itunes.apple.com/search` con `media=music` responde 301 a `musics://…` (abre la app Música) y `fetch` falla; en Android/Mac da 200. Quitado `&media=music` (con `entity=song` basta) en las 4 búsquedas (portadas, novedades, búsqueda, YouTube niños). Pendiente igual en `publica/web/index.html`. Resto del informe sin fallos (pasos de canción con pantalla apagada y vuelta tras otra app OK).

- **v2.7 (15/10) — rutina del día a día:** (1) «Lo de siempre» arriba en Inicio
  (`tarjetaRutina`/`loDeSiempre`): cada `playing` apunta en `mm_rutina_<yo>`
  la emisora (`r:<url>`) o tu música (`m`), una vez cada 45 min; propone lo que
  más DÍAS distintos pusiste a esta hora (±75 min, primero mismo tipo de día
  laborable/finde), mínimo 3 días en 30. Se esconde si ya suena eso.
  (2) Temporizador para dormir en la privada: luna en «Sonando ahora»
  (`hojaDormir`, `ponerDormir(-1)` = al acabar esta canción, usa `pausarYo`).
  Quitado de `publica/mejoras.js` (ahora lo hereda). (3) `?accion=rutina` para
  el Atajo de CarPlay (si no hay rutina aún, sigue el ajuste «Al abrir»).
  Probado en Chrome a 393 y 440 con datos simulados.

- **v2.8 (15/10) — informe más útil:** su informe de la 2.7 sin fallos (el paso
  de canción con pantalla apagada va bien). Línea de tiempo de 70 → 250 líneas
  (70 cubrían ~4 h y un fantasma de las 15:23 quedó sin detalle), fuera
  `audio:suspend`, «iOS dice: undefined» ya no llena los avisos, se apuntan ⏭/⏮
  de iOS y cada `pausarYo()`, y «app abierta» dice el tipo de carga
  (navigate/reload) y si iOS la había cerrado o abrió en segundo plano (a las
  16:19 la página se recargó sola en segundo plano con la música en pausa).

- **v2.9 (15/10) — Compartir:** botón «Compartir» junto a «Letra» en «Sonando
  ahora» (canciones, radio, Audius). 1er toque dibuja una imagen 1080×1920
  (`tarjetaCompartir`: carátula, título, cantante, «Mi Música») y abre hoja;
  2º toque `navigator.share({files})` (iOS exige el toque justo antes). «Solo el
  texto y el enlace» (canción → búsqueda de YouTube; radio → solo texto). Logos
  sin CORS → `images.weserv.nl` (añadido a la privacidad pública). En YouTube,
  «Compartir vídeo» manda `https://youtu.be/<id>` directo. Él eligió: WhatsApp
  (chat y estado), Telegram, Instagram = menú de compartir de iOS. NO se manda el
  MP3 (es música comprada/de otros). Falta probar en iPhone.

- **v2.10 (16/10) — arreglo del informe:** su informe de la 2.9 sin fallos (a
  las 11:49 la radio se paró por orden de iOS, 19 min después de salir: coche/
  auriculares; bien). Pero la 2.8 guardaba 250 líneas y el informe solo
  imprimía `LINEA.slice(-45)`: ahora salen todas. `iOS audioSession:undefined`
  solo se apunta si algo suena. Aún no había probado Compartir.

- **v2.11 (23/10) — radio en el coche, del informe del 22-23/10:** (1) la red se cortó con
  la pantalla apagada e iOS dio el directo por terminado (`pause`+`ended`): nadie hacía nada,
  35 min muda. Ahora `ended` de radio: delante → reconecta; de fondo → `play()` y si no, ▶ visible.
  `playPause()` reconecta la radio si `audio.ended`/`networkState 3`. (2) `pause` de radio a los
  pocos s de un `stalled`/`waiting` (`tAtasco` < 30 s) NO es otra app: se prueba `play()`; si
  falla, se espera como siempre. (3) Al abrir, volvía sola y su toque en el ▶ (aún visible) la
  paraba: un toque < 2 s tras una vuelta automática (`tAutoVuelta`) no la para. (4) `pausarYo()`
  borra `interrumpida` y los temporizadores de rescate/reanudar (quedaba una de 40 min «pendiente»).
  (5) Dos reconexiones de radio se pisaban al volver (AbortError): las vueltas automáticas
  cancelan el `reintento` en cola y `programarReconexion` no cambia la fuente si hubo una hace < 3 s.

- **v2.12 (24/10) — informe del 24/10 con la 2.11:** CONFIRMADO en iPhone: `radio: el directo se cortó (ended)
  [en segundo plano]` → `play() tras el corte aceptado` (10:01) y «Lo de siempre» al abrir (07:48 y 10:12).
  (1) 09:07:13: el reenganche del fantasma (`reengancharAudio`) y un reintento de radio se pisaron (AbortError,
  6 s en pausa): el reenganche de radio cancela `reintento`, marca `tAutoVuelta` y no hace `load()` + `src`
  (dos cargas); si su `play()` falla con la app delante, reconecta por `programarReconexion` en vez de
  `pausaLimpia`. (2) 12:19:52: una canción nunca llegó a `playing` (38 min «conectando»; el vigilante solo
  mira lo que ya sonó). Plazo de arranque en `tocarCancion`: a 7 s apunta `canción: 7 s sin arrancar · rs ns
  err KB precargada/de fondo` y prueba `play()`; delante → +5 s la relee del teléfono; de fondo → la relee al
  volver (`cancionAtascada`). Una sola relectura por canción (`yaReleida`).

- **v2.13 (24/10) — apps de los niños:** Emiliano y Emmanuel Alejandro, **cada uno con su tablet Lenovo
  Android**, con YouTube (lo eligió él). Perfiles `emiliano` y `alejandro` en `PERSONAS` (nombre del
  segundo: «Emmanuel Alejandro»), enlaces `emiliano.html` / `alejandro.html` (`?p=…`), `manifest-<perfil>.json`
  con `id` propio (en Android cada uno es una app). En Android: aviso de instalar desde el menú ⋮ de Chrome
  (en vez del de Safari) y `accept="audio/*,…"` en «Añadir música». En el iPhone no cambia nada.
- **v2.14 (25/10) — aspecto para los niños:** tablet = Lenovo Tab M10 Plus 3.ª gen (TB125FU, 10,6", unos
  1000×560 CSS en horizontal). `html.nino` (perfiles emiliano/alejandro): letra «Muy grande» por defecto
  (`letraDefecto()`, se cambia en Ajustes) y, desde 700 px de ancho, portadas de 176 px y barra de abajo más
  alta con iconos de 36 px. `ES_ANDROID`: «la música de la tablet» en vez de «Archivos o iCloud Drive».
  Probado en Chrome a 1000×560 (niño) y 393 (Emmanuel sin cambios).

- **v2.15 (30/10) — biblioteca ordenada, apagar la radio, YouTube de los niños:**
  (1) Biblioteca: Todas · **Cantantes** · **Mezclas** · Géneros (fuera «Álbumes»). `esMezcla` = álbum
  «Mezclas»/«mix», ≥ 12 min o ≥ 25 MB sin duración; «Todas», «Toda mi música» y las listas por género
  no las llevan. Cantantes: `cantantesDe` parte «A & B», «feat.», «x»; página propia (`cantanteAbierto`).
  Mezclas agrupadas por el género TAL CUAL de la etiqueta. Sus MP3 de `OneDrive\Music\Mezclas` llevan
  ya género y álbum «Mezclas» (ordenados el 30/10). (2) ⏹ con radio = `apagarRadio()`: suelta, borra la
  ficha de iOS, esconde la barrita y olvida `mm_ultimo` (antes ⏹ = pausa y el volante/«Al abrir» la
  devolvían). Botón «Apagar la radio» en Sonando ahora. Informe de la tablet de Alejandro del 30/10: la
  pausa sí paraba, pero quedaba «RNA (en pausa)». (3) `esNino()`: YouTube con `filter=music_videos`,
  `PALABRAS_NO` (incluye «mix»), `quitarExplicitas` (Apple esconde las explícitas y marca «cleaned» las
  que tienen versión censurada; si Apple conoce al cantante y no la canción, fuera), sin pegar enlaces,
  sin «Éxitos de hoy», sugerencias `ARTISTAS_NINOS`. No es 100 %: Family Link para el resto.

### SIN CONFIRMAR en iPhone (buscar en la línea de tiempo del informe)
- v2.15: `radio apagada (⏹)`, `youtube niños: «…» N → M vídeos`.
- v2.12: `canción: 7 s sin arrancar` (¿qué rs/ns/err da en el iPhone?), `fantasma: la radio se reconecta por el camino normal`.
- v2.11 radio con cortes de red (el `ended` de fondo ya CONFIRMADO el 24/10): `radio: el directo se cortó (ended)`, `radio: la pausa vino tras un corte de red`, `play() tras el corte aceptado/rechazado`, `toque justo cuando ya volvía sola`.
- v2.9 Compartir: `compartido con imagen/texto/vídeo`; ¿sale «Mi estado» en WhatsApp y la historia en Instagram?
- v2.7 `?accion=rutina` (el Atajo). «Lo de siempre» al abrir ya CONFIRMADO el 24/10.
- v2.5 radio que reconecta: `fantasma: no, aún está conectando`, `radio: 15 s conectando`.
- v1.37.10 fin de canción sin `ended`: `fin: llegó la pausa de final` (ya visto funcionando el 10/10).
- v2.2/2.3 gestos con el dedo en iPhone real.
- Atajo de Siri «Pon Mi Música» (¿`webapp://` abre la app instalada?).
- Copias de volumen igualado (`OneDrive\Music\Canciones (volumen igualado)`): ¿las pasó?, ¿suenan mejor?

## Cómo trabaja él, y cómo responderle

- Manda **informes de Ajustes** (texto) y **capturas** del iPhone y del coche.
  Leerlos con calma: traen fallos que no menciona. Cuando conteste algo que no
  está en las opciones, dejar de preguntar y ponerse a buscar.
- **Fallos que solo pasan en su móvil: instrumentar la app** (línea de tiempo
  `linea()`, `anotar()`), nunca arreglar a ciegas. Él lo dijo: «¿por qué
  arreglas a ciegas si te dije qué teléfono uso?».
- Antes de acusar a iOS, mirar el registro: la primera prueba del coche falló
  por culpa nuestra (el vigilante cortaba la radio).
- Quiere que **le propongas ideas modernas sin pedirlas**, menos pestañas y
  ruido, letra no pequeña, cuidado con los datos móviles. **Prioridad: SOLIDEZ.**
- Verificar en Chrome (393 y 440) y publicar.

## Decisiones CERRADAS (no volver a ofrecer ni discutir)

- Color neón oscuro morado/rosa. NO dorado.
- Barra de 4: Inicio · Buscar · Radio · Biblioteca (desde la 2.32, Emmanuel y Elibel tienen además «Descargar»). Buscar = Música · YouTube.
- Un enlace por persona, perfil bloqueado (`mm_bloqueado`). Sin PIN ni login. Personas: emmanuel, elibel,
  emiliano y alejandro (Emmanuel Alejandro); los niños en sus tablets Android.
- Emisoras del teléfono (las ven los dos); ❤️ de cada uno.
- **NO:** bajar audio de YouTube a MP3 desde la propia app (la web de la pestaña «Descargar» la pidió él el 20/12), vistas
  previas de 30 s, sugerir Apple Music/Spotify como «solución», Sideloadly o
  firma de 7 días, crossfade/mezcla/Web Audio (deja la app muda con la pantalla
  apagada; quitado en v1.37.3), modo «Mezclar» (`ambient`).
- El menú ⋯ de una canción solo tiene **Eliminar**. ⏮ ⏹ ⏭ en la barrita.
- Traspaso de MP3: Telegram/WhatsApp como Documento → Archivos → Añadir música
  (`guia.html`). OneDrive→iPhone le gastó los datos: no.

## Verdades incómodas ya aceptadas (no contradecirlas)

- **Sin icono en CarPlay** ni Siri «pon X» a secas: solo apps nativas (CarPlay
  además pide permiso a Apple). Lo que hay: «Ahora suena» + volante + Atajo.
- **YouTube se para al bloquear.** Sin solución legal.
- Tiene que abrirse **desde el icono** (Safari borra datos a los 7 días).
- Una web instalada **no puede despertarse sola** tras un audio de WhatsApp si
  iOS no la avisa. La vía de verdad es la app nativa.
- Emisoras `http://` no suenan. Barquisimeto está mal cubierto.
- «Load failed» a itunes.apple.com en los dos iPhone es de su red (Relay
  privado/bloqueadores); Apple contesta bien.
- El sonido «fatal» a todo volumen no es la app: sus MP3 son de 96 kbps y
  saturan (medido con ffmpeg). Solución: copias normalizadas o comprar en 320.

## Audio en iOS: reglas aprendidas a golpes

- **Nunca `audio.pause()` a pelo**: `pausarYo()` pone `pausaMia`/`paradoPorMi`
  y NADA la reenciende. Los mandos de Media Session usan `pausarYo()`.
- **Con `document.hidden` no tocar `audio.src`** (ni recargar ni recrear el
  `<audio>`): iOS no deja arrancar una fuente nueva de fondo → `AbortError`,
  `NotAllowedError`. Como mucho `play()`.
- El vigilante: radio 12 s, canción 4 s (8 s de fondo), solo si `readyState < 3`,
  descarta medidas que llegan tarde (timers congelados).
- Pausa a <3,5 s de salir de la app (blur/hidden/pagehide, en cualquier orden)
  = iOS al salir → seguir (`seguirTrasSalir`). Pausa más tarde = otra app →
  esperar (`trasInterrupcion`) y reanudar con `statechange` de audioSession
  (`navigator.audioSession.state` es `undefined` en iOS 18.7, el evento sí llega).
- Rescate a 45 s y 3 min si no llega aviso de fin; si un reintento llega >5 s
  tarde, la página estuvo dormida → dejar ▶ visible.
- «Fantasma» (`paused=false` pero el tiempo no avanza): `revisarFantasma`;
  no aplica hasta que la fuente ha sonado (`yaSono`).
- Fin de canción: `alAcabarCancion()` desde `ended` Y desde `pause` con
  `audio.ended` (iOS a veces duerme la página antes de `ended`).
- Radio parada = se suelta el `src` (no gasta datos); `playPause()` reconecta.
- `guardar()` con la pantalla apagada falla con blobs («Error preparing
  Blob/File»): se guarda al volver. Carátulas perdidas: `repararCaratulas()`.
- Sin `seekbackward/seekforward` en Media Session (si no, CarPlay pinta ±10 s).
- Carátula para CarPlay: data: JPEG 512 px o https (iOS no carga `blob:`).
- `status-bar-style: black` (no `black-translucent`): con translucent sobraban
  59 px abajo que ningún CSS alcanza.

## Código: cosas que conviene saber

- `index.html` autocontenido, **en CRLF**. Parchear con Python:
  `io.open(p, encoding='utf-8')`, escribir con `newline='\r\n'` **a un temporal
  y `os.replace`** (un `open(p,'w')` que falla deja el fichero en 0 bytes).
  Ojo con `\b` en strings normales de Python dentro de regex (es retroceso).
- En este PC hay `git` y `python`. **No hay `node` ni `gh`.** Servidor local:
  `.claude/launch.json` → `python -m http.server 8770`.
- Iconos: `ICONOS` + `cambiarEmojis` (MutationObserver) cambia cada emoji
  conocido por SVG. **Emoji nuevo en la interfaz → añadirlo a `ICONOS.M`.**
- Gestos: `gestoBajar(o)`, `volverAtras`/`hayAtras`; ponen `window.__swipe`.
  Un `.click()` propio tras un gesto debe poner antes `window.__swipe = 0`.
  `.sw` es el interruptor de Ajustes; las filas deslizables son `.row.desl`.
- Lector ID3 propio (v2.2/2.3/2.4, APIC/PIC). Huella de dedupe = primeros 2 MB +
  tamaño (incluye etiquetas: un MP3 re-etiquetado entra como nuevo). Al añadir
  uno con el mismo título+cantante, `anadirFicheros` sustituye el audio y
  conserva id, ❤️, veces y listas.
- `eliminarCanciones()` borra el audio solo si nadie más lo usa (los perfiles
  comparten blobs). `sw.js` nunca toca IndexedDB.
- `traerConLimite`: descanso por servidor tras 3 fallos, peticiones idénticas unidas.
- Inicio: `reconciliar()` repinta solo bloques cambiados (evita parpadeo).
- `autoReparar()` al entrar; `arrancar()` reintenta 6 veces si IndexedDB no
  abre («Unable to open database file»).
- Siri/enlaces: `?accion=aleatorio`, `?cancion=<texto>` → `ponerLoQuePides()`.
- Los logos de emisora se buscaron **exigiendo que coincida el país** (sin eso,
  a Hit FM le tocaba uno ucraniano). No aflojar ese filtro.
- `logo.png` y splash salen del logo «Emmanuel & Elibel 2004» (original fuera
  del repo). iOS solo coge una pantalla de arranque nueva al volver a añadir el icono.

## App Store (retomada el 11/10/2026)

> Cuentas de Apple y Google (para todas sus apps): `..\..\Tiendas de apps\LEEME.md`.

- **La app de su móvil y la de Elibel NO SE TOCAN.** La de la tienda es una
  copia aparte en `publica/web/`, que se GENERA con
  `python publica/crear_publica.py` (quita perfiles, créditos, YouTube/Piped,
  fuentes de Google, avisos de PWA y autoactualización; falla en voz alta si
  una sustitución ya no encaja). Regenerada a la 2.6 el 11/10. A mano:
  `manifest.json`, `sw.js`, `guia.html`, `privacidad.html` (huecos [FECHA],
  [CORREO], [NOMBRE], [PAÍS] que rellena él), iconos genéricos PROVISIONALES.
- Nativa: `native/` (Capacitor 8.5.2, Node 22, `macos-26`/Xcode 26 en GitHub
  Actions; no hay Mac). `MiAudio.swift` (AVAudioSession playback +
  interrupciones → `window.mmNativo`), `PrivacyInfo.xcprivacy`. Workflows:
  `ios.yml` (2 apps privadas sin firmar, release `ios-latest`),
  `ios-publica.yml` (release `ios-publica-latest`, bundle
  `com.familiadiazgonzalez.mimusica`, él decide el definitivo),
  `testflight.yml` (SIN PROBAR; secrets APPLE_TEAM_ID, ASC_KEY_ID,
  ASC_ISSUER_ID, ASC_KEY_P8 — **nunca por chat**).
- **11/10/2026 — versión pública 1.0 «mejorada full»** (numeración propia:
  `VERSION_PUBLICA` en el script y `publica/web/sw.js`). Lo que solo lleva la
  pública vive en `publica/mejoras.js` y `publica/i18n.js`, que el script mete
  al final del guion principal (sustituye funciones POR ASIGNACIÓN):
  · mundial: país del teléfono (o elegido en una hoja con buscador, 211 regiones
    con `Intl.DisplayNames`); éxitos de Apple sin `genre=12` (`publica/paises_apple.txt`:
    tiendas con lista; si no, EE. UU.); Radio = «Las más escuchadas en <país>»
    (Radio Browser) en vez de las 30 de casa (`EMISORAS = []`).
  · sin YouTube (`abrirVideoId` es un aviso). Temporizador de dormir (luna en
    «Sonando ahora», usa `pausarYo`). «Tu resumen» (top cantantes/canciones/emisoras).
  · **inglés**: si el iPhone no está en español. Traductor de nodos de texto +
    placeholder/aria-label (MutationObserver), tabla `publica/en.json`
    (textos exactos + patrones). Texto nuevo en la app → añadirlo a `en.json`.
    `localStorage.mm_idioma = 'en'|'es'` lo fuerza (para probar).
  · Firma: «Creada por Emmanuel Díaz» (`publica/creador.txt`, la misma para
    todas sus apps; él quiso salir como creador).
  · `privacidad.html`, `terminos.html` (nuevo, remite al EULA estándar de Apple,
    ley de Andorra) y `guia.html`: bilingües. Falta **[CORREO DE CONTACTO]**.
  · Capturas 1320×2868 (6,9") en `apple/capturas/es` y `/en`.
  · OJO: escanear las 676 tiendas de Apple seguidas da 403 un rato (bloqueo temporal).
- Nombre: en la tienda «Mi Música» seguro que choca. Libres en búsqueda:
  «Guaro Music», «Musiquita», «Mi Música Díaz» (guaro = de Barquisimeto, como
  su usuario elguaro433). Solo App Store Connect confirma. Logo: pendiente
  de que elija nombre.
- Requisitos completos en `apple/REQUISITOS.md`.
- Cuenta: 99 €/año la paga y verifica él. Vive en Andorra (AD500), pero **Andorra
  NO tiene App Store** (no sale en support.apple.com/118205; itunes lookup country=ad
  da 0): el Apple ID se queda en España (11/10/2026). App gratis → sin NIE ni
  datos fiscales; en la UE declararse «no comerciante» (DSA) para no publicar
  dirección/teléfono.
- **11/10/2026 — inscripción BLOQUEADA** (su Apple ID,
  Individual): la web da «error desconocido» tras aceptar el acuerdo, y la app
  Apple Developer dice «not available for this Apple Account». El formulario fija
  la región en España y exige que coincida con la residencia. Escrito a soporte
  de Apple (nº de caso en Firestore `appdata/notas-claude`, campo `mimusica_tienda`). Aún no ha pagado nada. Esperar su respuesta.
- Plan B mirado el 11/10: Google Play SÍ admite desarrolladores de Andorra (25 $ una vez,
  DNI/pasaporte + tarjeta a su nombre; cuenta personal = prueba cerrada con 12
  testers 14 días). `native/` solo tiene iOS: Android habría que montarlo (audio de fondo).
  **YA TIENE cuenta de Play Console pagada**: «Emmanuel Díaz», cuenta personal, ID en `appdata/notas-claude` (con otra cuenta de Google, no la de siempre). Le faltan
  dos pasos obligatorios: verificar un móvil Android real (app Play Console) y el
  teléfono de contacto (tras verificar identidad). No tiene móvil Android propio.
- Pendiente de la pública: fuentes locales (Sora, DM Sans, Caveat), nombre único
  en la tienda, icono 1024 propio, capturas, ficha, probar en iPhone.
- Lotería, Trading y BuySell365 (de `Proyectos\Familia`) probablemente NO
  son publicables por un particular.

## Ideas propuestas y NO hechas

- Reordenar la cola a mano. Guía de comprar MP3 dentro de la app.
- «Tu año en música», dedicar canción.
- Seguir cantantes con página propia; lista «Por comprar».
