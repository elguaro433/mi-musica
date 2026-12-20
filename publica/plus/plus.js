
/* ═════ Mi Musiquita Plus: se entra con código ═════════════════════
   Emmanuel crea el código en su app (Ajustes → Amigos) y firma la licencia con su llave privada (ECDSA P-256), que solo está
   en su móvil y en su PC. Aquí va la pública: nadie puede fabricarse una licencia ni alargarse la suya.
   Cada código tiene su sitio en la nube: familias/<PBKDF2 del código>/appdata/licencia y …/aparatos. Sin el código no se encuentra.
   Con internet se comprueba al abrir y cada rato; sin internet vale lo último comprobado durante 7 días. */
var PLUS_PUB = '__PLUS_PUB__';
var PLUS_NUBE = 'https://firestore.googleapis.com/v1/projects/familia-diaz-gonzalez/databases/(default)/documents';
var PLUS_KEY = '__PLUS_KEY__';
var PLUS_SIN_RED = 7 * 864e5;
var PLUS = {abierta:false, lic:null, st:{}, t:0, sonando:[]};
function pl(es, en){ return IDIOMA === 'es' ? es : en; }
try{ PLUS.st = JSON.parse(localStorage.getItem('mmp_plus') || '{}') || {}; }catch(_){ PLUS.st = {}; }
function plusGuardar(x){ for(var k in x) PLUS.st[k] = x[k]; try{ localStorage.setItem('mmp_plus', JSON.stringify(PLUS.st)); }catch(_){} }

/* Nada suena mientras no haya licencia (tampoco desde la pantalla de bloqueo o el coche). */
(function(){
  var play = HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play = function(){
    if(!PLUS.abierta) return Promise.reject(new DOMException('sin licencia', 'NotAllowedError'));
    if(PLUS.sonando.indexOf(this) < 0) PLUS.sonando.push(this);
    return play.apply(this, arguments);
  };
})();

function plusBin(s){ return Uint8Array.from(atob(s), function(c){ return c.charCodeAt(0); }); }
function plusCodigo(t){ return String(t || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 12); }
function plusBonito(c){ return (c.match(/.{1,4}/g) || []).join('-'); }
async function plusSitio(cod){
  var k = await crypto.subtle.importKey('raw', new TextEncoder().encode(cod), 'PBKDF2', false, ['deriveBits']);
  var b = await crypto.subtle.deriveBits({name:'PBKDF2', hash:'SHA-256', salt:new TextEncoder().encode('mi-musiquita-plus/1'), iterations:210000}, k, 256);
  return Array.from(new Uint8Array(b)).map(function(x){ return ('0' + x.toString(16)).slice(-2); }).join('');
}
/* La licencia, o null si no está firmada por Emmanuel o es de otro código. */
async function plusValida(d, f, sitio){
  try{
    var k = await crypto.subtle.importKey('spki', plusBin(PLUS_PUB), {name:'ECDSA', namedCurve:'P-256'}, false, ['verify']);
    if(!await crypto.subtle.verify({name:'ECDSA', hash:'SHA-256'}, k, plusBin(f), new TextEncoder().encode(d))) return null;
    var l = JSON.parse(d);
    return l.a === 'mmp1' && l.c === sitio ? l : null;
  }catch(_){ return null; }
}
function plusFetch(url, o, ms){
  var ct = new AbortController(), t = setTimeout(function(){ ct.abort(); }, ms || 12000);
  o = o || {}; o.signal = ct.signal;
  return fetch(url, o).finally(function(){ clearTimeout(t); });
}
async function plusPedir(sitio){
  var ruta = PLUS_NUBE.slice(PLUS_NUBE.indexOf('projects/')) + '/familias/' + sitio + '/appdata/';
  var r = await plusFetch(PLUS_NUBE + ':batchGet?key=' + PLUS_KEY, {method:'POST', headers:{'Content-Type':'application/json'},
    body:JSON.stringify({documents:[ruta + 'licencia', ruta + 'aparatos']})});
  if(!r.ok) throw new Error('nube HTTP ' + r.status);
  var out = {ahora:Date.now()};
  (await r.json()).forEach(function(x){
    if(x.readTime) out.ahora = Date.parse(x.readTime) || out.ahora;           // la hora buena es la de la nube
    if(x.found) out[x.found.name.split('/').pop()] = x.found.fields || {};
  });
  return out;
}
function plusAparato(){
  if(!PLUS.st.id) plusGuardar({id:'m' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8)});
  return PLUS.st.id;
}
function plusTipoAparato(){ var u = navigator.userAgent; return /iPad/.test(u) ? 'iPad' : /iPhone/.test(u) ? 'iPhone' : /Android/.test(u) ? 'Android' : 'Ordenador'; }
/* Sin internet manda el reloj del teléfono, pero nunca va hacia atrás. */
function plusAhora(){ var n = Math.max(Date.now(), PLUS.st.max || 0); if(n - (PLUS.st.max || 0) > 6e4) plusGuardar({max:n}); return n; }
function plusEstado(l, ahora){ return !l ? 'codigo' : l.on === false ? 'apagada' : l.hasta && ahora > l.hasta ? 'terminada' : 'ok'; }

/* Pregunta a la nube. Devuelve: ok · codigo · apagada · terminada · moviles · red */
async function plusMirar(cod, sitio){
  var n;
  try{ n = await plusPedir(sitio); }catch(err){ anotar('plus', err.message); return {e:'red'}; }
  var f = n.licencia, d = f && f.d && f.d.stringValue, s = f && f.f && f.f.stringValue;
  var l = d && s ? await plusValida(d, s, sitio) : null;
  if(l && PLUS.st.s === sitio && PLUS.st.v > l.v) l = null;                     // una licencia vieja repuesta no vale
  var e = plusEstado(l, n.ahora), id = plusAparato(), ap = n.aparatos || {};
  if(e === 'ok' && !ap[id] && Object.keys(ap).length >= (l.m || 2)) e = 'moviles';
  if(l) plusGuardar({c:cod, s:sitio, d:d, f:s, v:l.v, max:n.ahora, ok:e === 'ok' ? n.ahora : 0, mal:e === 'ok' ? '' : e});
  else if(PLUS.st.s === sitio) plusGuardar({mal:'codigo', ok:0});               // borrado por Emmanuel
  if(e === 'ok'){
    PLUS.desfase = n.ahora - Date.now();
    var hoy = new Date(n.ahora).toISOString().slice(0, 10);
    if(!ap[id] || PLUS.st.dia !== hoy){
      var c = {}; c[id] = {mapValue:{fields:{t:{timestampValue:new Date(n.ahora).toISOString()}, m:{stringValue:plusTipoAparato()}, v:{stringValue:APP_VERSION}}}};
      plusFetch(PLUS_NUBE + '/familias/' + sitio + '/appdata/aparatos?key=' + PLUS_KEY + '&updateMask.fieldPaths=' + id,
        {method:'PATCH', headers:{'Content-Type':'application/json'}, body:JSON.stringify({fields:c})})
        .then(function(r){ if(r.ok) plusGuardar({dia:hoy}); }).catch(function(){});
    }
  }
  return {e:e, l:l};
}
/* Lo último comprobado, para abrir al momento y sin internet. */
async function plusDeMemoria(){
  var s = PLUS.st; if(!s.d || !s.f || !s.s) return {e:'codigo'};
  var l = await plusValida(s.d, s.f, s.s), n = plusAhora(), e = plusEstado(l, n);
  if(e === 'ok' && s.mal) e = s.mal;
  else if(e === 'ok' && n - (s.ok || 0) > PLUS_SIN_RED) e = 'red';
  return {e:e, l:l};
}

/* ── Pantallas ── */
(function(){
  var st = document.createElement('style');
  st.textContent = '#b-letra{display:none!important}#plus{position:fixed;inset:0;z-index:99999;background:var(--bg);display:flex;flex-direction:column;align-items:center;overflow:auto;-webkit-overflow-scrolling:touch;' +
      'padding:calc(env(safe-area-inset-top) + 30px) 24px calc(env(safe-area-inset-bottom) + 24px);text-align:center;color:var(--ink)}' +
    '#plus.oculto{display:none}#plus>div{width:100%;max-width:400px;margin:auto 0}#plus img{width:104px;height:104px;border-radius:26px;margin-bottom:18px}' +
    '#plus h1{font:700 25px/1.2 var(--font-d);letter-spacing:-.02em;margin:0 0 10px}#plus p{font-size:16px;line-height:1.5;color:var(--muted);margin:0 0 20px}#plus p b{color:var(--ink)}' +
    '#plus input{width:100%;box-sizing:border-box;text-align:center;font:600 21px/1 var(--font-b);letter-spacing:.07em;padding:18px 8px;border-radius:18px;border:2px solid transparent;background:var(--s1,#1a1530);color:var(--ink);outline:0;text-transform:uppercase}' +
    '#plus input:focus{border-color:var(--purple)}#plus input::placeholder{color:var(--dim);letter-spacing:.07em}' +
    '#plus .btn{margin:12px 0 0}#plus .mal{color:#ff9bb0;min-height:22px;margin:12px 0 0;font-size:15px}' +
    '#plus ol{list-style:none;margin:0 0 8px;padding:0;text-align:left}#plus li{display:flex;gap:14px;align-items:center;background:var(--s1,#1a1530);border-radius:18px;padding:14px 16px;margin-bottom:8px;font-size:16px;line-height:1.4}' +
    '#plus li i{flex:0 0 30px;height:30px;border-radius:50%;background:var(--velo,#33265a);color:var(--purple);font:700 15px/30px var(--font-b);text-align:center}' +
    '#plus .pie{font-size:13px;color:var(--dim);margin:22px 0 0}#plus .pie a{color:var(--muted)}';
  document.head.appendChild(st);
  var v = document.createElement('div'); v.id = 'plus'; v.setAttribute('role', 'dialog'); v.setAttribute('aria-label', 'Mi Musiquita Plus');
  document.body.appendChild(v);
})();
function plusPie(){ return '<div class="pie"><a href="terminos.html">' + pl('Condiciones', 'Terms') + '</a> &nbsp; <a href="privacidad.html">' + pl('Privacidad', 'Privacy') + '</a></div>'; }
function plusPinta(h){
  var v = $('plus'); v.innerHTML = '<div><img src="icon-192.png" alt="">' + h + plusPie() + '</div>'; v.classList.remove('oculto');
  $('carga').classList.add('oculto');
}
function plusPideCodigo(mal, cod){
  plusPinta('<h1>Mi Musiquita Plus</h1><p>' + pl('Escribe el código que te dio Emmanuel.', 'Enter the code Emmanuel gave you.') + '</p>' +
    '<form id="plus-f"><input id="plus-c" autocomplete="off" autocapitalize="characters" autocorrect="off" spellcheck="false" inputmode="text" maxlength="16" placeholder="XXXX-XXXX-XXXX" aria-label="' +
    pl('Código', 'Code') + '" value="' + esc(plusBonito(plusCodigo(cod))) + '"><div class="mal" id="plus-mal" role="alert">' + (mal || '') + '</div>' +
    '<button class="btn solido" id="plus-ok">' + pl('Entrar', 'Enter') + '</button></form>' +
    (PLUS.abierta ? '<button class="btn" id="plus-vuelve">' + pl('Volver', 'Back') + '</button>' : ''));
}
var PLUS_TXT = {
  codigo: ['Ese código no vale', 'That code is not valid', 'Míralo bien o pídele uno nuevo a Emmanuel.', 'Check it, or ask Emmanuel for a new one.'],
  moviles: ['Este código ya está en otros teléfonos', 'This code is already in use', 'Cada código vale para 2 aparatos. Pídele a Emmanuel que quite el que ya no uses.', 'Each code works on 2 devices. Ask Emmanuel to remove the one you no longer use.'],
  red: ['No hay internet', 'No internet', 'Conéctate un momento para comprobar tu código.', 'Connect for a moment so your code can be checked.'],
  apagada: ['Tu acceso está en pausa', 'Your access is paused', 'Habla con Emmanuel para volver a activarlo.', 'Talk to Emmanuel to turn it back on.'],
  terminada: ['', '', 'Si quieres seguir, habla con Emmanuel.', 'If you want to continue, talk to Emmanuel.']
};
function plusBloquea(e, l){
  PLUS.abierta = false; PLUS.e = e;
  PLUS.sonando.forEach(function(a){ try{ a.pause(); }catch(_){} });
  try{ paradoPorMi = true; }catch(_){}
  var t = PLUS_TXT[e] || PLUS_TXT.red, tit = pl(t[0], t[1]);
  if(e === 'terminada') tit = l && l.t === 'prueba' ? pl('Tu prueba ha terminado', 'Your trial has ended') : pl('Tu membresía ha terminado', 'Your membership has ended');
  var conMusica = e === 'apagada' || e === 'terminada';
  plusPinta('<h1>' + tit + '</h1><p>' + pl(t[2], t[3]) + (conMusica ? '<br>' + pl('Tus canciones siguen guardadas en el teléfono.', 'Your songs are still saved on your phone.') : '') + '</p>' +
    '<button class="btn solido" id="plus-otra">' + pl('Comprobar otra vez', 'Check again') + '</button>' +
    '<button class="btn" id="plus-cambia">' + pl('Usar otro código', 'Use another code') + '</button>');
}
function plusEsIOS(){ return /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1); }
function plusInstalada(){ return matchMedia('(display-mode: standalone)').matches || navigator.standalone === true; }
function plusPonerIcono(cod){
  // En iPhone el icono guarda la dirección: con el código dentro, al abrirla ya entra sola.
  try{ history.replaceState(null, '', location.pathname + '?c=' + cod); }catch(_){}
  plusPinta('<h1>' + pl('Código correcto', 'Code accepted') + '</h1><p>' + pl('Ahora ponla en tu pantalla de inicio. Así no se pierde tu música.', 'Now add it to your Home Screen, so your music is kept.') + '</p><ol>' +
    '<li><i>1</i><span>' + pl('Toca <b>Compartir</b> (el cuadrado con la flecha). Si no lo ves, toca antes los tres puntos.', 'Tap <b>Share</b> (the square with the arrow). If you can’t see it, tap the three dots first.') + '</span></li>' +
    '<li><i>2</i><span>' + pl('Elige <b>Añadir a pantalla de inicio</b>.', 'Choose <b>Add to Home Screen</b>.') + '</span></li>' +
    '<li><i>3</i><span>' + pl('Ábrela siempre desde su icono.', 'Always open it from its icon.') + '</span></li></ol>' +
    '<button class="btn" id="plus-aqui">' + pl('Seguir aquí sin icono', 'Continue here without it') + '</button>');
}

/* ── Entrar ── */
async function plusAbre(l){
  PLUS.lic = l; PLUS.e = 'ok';
  PERSONAS.yo.corto = String(l.n || '').slice(0, 24); PERSONAS.yo.n = PERSONAS.yo.corto || PERSONAS.yo.n;
  if(PERSONAS.yo.corto) PERSONAS.yo.ini = PERSONAS.yo.corto.charAt(0).toUpperCase();
  PLUS.abierta = true; $('plus').classList.add('oculto');
  if(!PLUS.arrancada){ PLUS.arrancada = true; $('carga').classList.remove('oculto'); await arrancar(); plusAvisaFin(); }
  else if(typeof pintarVista === 'function') pintarVista();
}
function plusDias(l){ return Math.max(0, Math.round((new Date(l.hasta).setHours(0, 0, 0, 0) - new Date(Date.now() + (PLUS.desfase || 0)).setHours(0, 0, 0, 0)) / 864e5)); }   // 0 = hoy es el último
function plusQueda(l){ var d = plusDias(l); return d < 1 ? pl('Hoy es el último día', 'Today is the last day') : d === 1 ? pl('Te queda 1 día', '1 day left') : pl('Te quedan ' + d + ' días', d + ' days left'); }
function plusAvisaFin(){
  var l = PLUS.lic, hoy = new Date().toDateString();
  if(!l || !l.hasta || plusDias(l) > 3 || PLUS.st.av === hoy) return;
  plusGuardar({av:hoy});
  setTimeout(function(){ toast(plusQueda(l) + (l.t === 'prueba' ? pl(' de prueba.', ' of your trial.') : pl(' de membresía.', ' of your membership.')), null, 6000); }, 2500);
}
async function plusEntrar(cod){
  cod = plusCodigo(cod);
  if(cod.length !== 12){ plusPideCodigo(pl('Son 12 letras y números.', 'It has 12 letters and numbers.'), cod); return; }
  var b = $('plus-ok'); if(b){ b.disabled = true; b.textContent = pl('Comprobando…', 'Checking…'); }
  var sitio = await plusSitio(cod);
  if(plusEsIOS() && !plusInstalada() && !PLUS.aqui){                            // en Safari solo se mira: el aparato se apunta ya desde el icono
    var l0, n0;
    try{ n0 = await plusPedir(sitio); l0 = n0.licencia && n0.licencia.d ? await plusValida(n0.licencia.d.stringValue, (n0.licencia.f || {}).stringValue || '', sitio) : null; }
    catch(_){ plusPideCodigo(pl('No hay internet. Prueba otra vez.', 'No internet. Try again.'), cod); return; }
    if(plusEstado(l0, n0.ahora) === 'ok'){ PLUS.cod = cod; plusPonerIcono(cod); return; }
  }
  var r = await plusMirar(cod, sitio);
  if(r.e === 'ok') return plusAbre(r.l);
  if(r.e === 'codigo' || r.e === 'red') plusPideCodigo(r.e === 'red' ? pl('No hay internet. Prueba otra vez.', 'No internet. Try again.') : pl('Ese código no vale. Míralo bien.', 'That code is not valid. Check it.'), cod);
  else plusBloquea(r.e, r.l);
}
async function plusRepasar(){                                                   // al volver a la app y cada rato
  if(!PLUS.st.c || PLUS.mirando || Date.now() - PLUS.t < 10 * 6e4) return;
  PLUS.mirando = true; PLUS.t = Date.now();
  var r = navigator.onLine ? await plusMirar(PLUS.st.c, PLUS.st.s) : {e:'red'};
  if(r.e === 'red') r = await plusDeMemoria();
  PLUS.mirando = false;
  if(r.e === 'ok'){ PLUS.lic = r.l; if(!PLUS.abierta) plusAbre(r.l); return; }
  if(!PLUS.abierta){ if(r.e !== PLUS.e) plusBloquea(r.e, r.l); return; }
  var sonando = PLUS.sonando.some(function(a){ return !a.paused; });
  if(sonando && r.e !== 'apagada' && Date.now() - (PLUS.gracia = PLUS.gracia || Date.now()) < 36e5){ PLUS.t = Date.now() - 8 * 6e4; return; }   // no se corta a media canción en el coche
  PLUS.gracia = 0; plusBloquea(r.e, r.l);
}
async function plusInicio(){
  var enUrl = '';
  try{ enUrl = plusCodigo(new URLSearchParams(location.search).get('c')); }catch(_){}
  if(!window.crypto || !crypto.subtle){ plusPideCodigo(pl('Este navegador es muy antiguo.', 'This browser is too old.')); return; }
  if(PLUS.st.c && (!enUrl || enUrl === PLUS.st.c)){
    var r = await plusDeMemoria();
    if(r.e === 'ok'){ plusAbre(r.l); setTimeout(plusRepasar, 1500); return; }
    plusPinta('<h1>Mi Musiquita Plus</h1><p>' + pl('Comprobando tu código…', 'Checking your code…') + '</p>');
    var r2 = await plusMirar(PLUS.st.c, PLUS.st.s);
    PLUS.t = Date.now();
    if(r2.e === 'ok') return plusAbre(r2.l);
    return plusBloquea(r2.e === 'red' && r.e !== 'codigo' ? r.e : r2.e, r2.l || r.l);
  }
  if(enUrl){
    plusPinta('<h1>Mi Musiquita Plus</h1><p>' + pl('Comprobando tu código…', 'Checking your code…') + '</p>');
    return plusEntrar(enUrl);
  }
  plusPideCodigo('');
}
/* La tarjeta de Ajustes */
function tarjetaAvisos(){
  var l = PLUS.lic; if(!l) return '';
  var f = l.hasta ? new Date(l.hasta).toLocaleDateString(IDIOMA === 'es' ? 'es' : 'en', {day:'numeric', month:'long', year:'numeric'}) : '';
  return '<div class="card"><h3>⭐ ' + (l.t === 'prueba' ? pl('Tu prueba', 'Your trial') : pl('Tu membresía', 'Your membership')) + '</h3>' +
    '<div class="kv"><span>' + (l.hasta ? plusQueda(l) + '<br><span class="pista">' + pl('Hasta el ', 'Until ') + f + '</span>' : pl('Sin fecha de fin', 'No end date')) + '</span></div>' +
    '<div class="kv"><span>' + pl('Tu código', 'Your code') + '<br><span class="pista" style="letter-spacing:.06em">' + plusBonito(PLUS.st.c || '') + '</span></span></div>' +
    '<button class="btn" id="plus-cambia2">' + pl('Usar otro código', 'Use another code') + '</button></div>';
}
document.addEventListener('submit', function(ev){ if(ev.target.id === 'plus-f'){ ev.preventDefault(); plusEntrar($('plus-c').value); } });
document.addEventListener('input', function(ev){
  if(ev.target.id !== 'plus-c') return;
  var i = ev.target, fin = i.selectionStart === i.value.length; i.value = plusBonito(plusCodigo(i.value)); if(fin) i.setSelectionRange(i.value.length, i.value.length);
  $('plus-mal').textContent = '';
});
document.addEventListener('click', function(ev){
  var t = ev.target; if(!t.closest) return;
  if(t.closest('#plus-otra')){ t.closest('#plus-otra').textContent = pl('Comprobando…', 'Checking…'); PLUS.e = ''; PLUS.t = 0; if(PLUS.st.c) plusRepasar(); else plusPideCodigo(''); }
  else if(t.closest('#plus-cambia') || t.closest('#plus-cambia2')) plusPideCodigo('');
  else if(t.closest('#plus-vuelve')) $('plus').classList.add('oculto');
  else if(t.closest('#plus-aqui')){ PLUS.aqui = true; plusEntrar(PLUS.cod); }
});
document.addEventListener('visibilitychange', function(){ if(!document.hidden) plusRepasar(); });
window.addEventListener('online', function(){ if(!PLUS.abierta){ PLUS.t = 0; plusRepasar(); } });
setInterval(function(){ if(!document.hidden || PLUS.abierta) plusRepasar(); }, 6e4);
plusInicio();
