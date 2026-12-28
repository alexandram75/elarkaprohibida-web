// Top Tribus and Top Jugadores in the home page's hero (GET /public/tops, from the bot).
(function () {
    const API = 'https://arka-bot.taila5bb06.ts.net';
    const cajaTribus = document.getElementById('topTribus');
    const cajaJugadores = document.getElementById('topJugadores');
    if (!cajaTribus || !cajaJugadores) return;

    const esc = t => String(t ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    const num = n => String(Math.round(Number(n) || 0)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
    const horas = h => (h >= 10 ? num(h) : String(h).replace('.', ',')) + ' h';

    const cabecera = (sub, titulo) => `<div class="top-cabecera"><span class="mono">// ${esc(sub)}</span><b>${esc(titulo)}</b></div>`;
    const filas = (lista, valor) => `<ol class="top-lista">${lista.map((x, i) => `
        <li class="p${i + 1}"><i>${i + 1}</i><span title="${esc(x.nombre)}">${esc(x.nombre)}</span><em>${valor(x)}</em></li>`).join('')}</ol>`;
    const nada = t => `<p class="top-nada">${esc(t)}</p>`;
    const medalla = (clase, n, que) => (n ? `<u class="${clase}" title="${n} ${que}">${n}</u>` : '');

    function pintarTribus(d) {
        const mes = d && MESES[Number(d.mes.slice(5)) - 1];
        cajaTribus.innerHTML = cabecera(mes ? `Horas jugadas · ${mes}` : 'Horas jugadas', 'Top tribus') +
            (!d ? nada('No disponible ahora mismo.')
                : d.lista.length ? filas(d.lista, t => horas(t.horas))
                    : nada('Acabamos de empezar a contar las horas. ¡Entra a jugar y pon a tu tribu en lo más alto!')) +
            '<p class="top-pie">Suma de las horas de todos sus miembros este mes.</p>'.replace('este mes', mes ? `en ${mes}` : 'este mes');
    }

    let datos = {};
    let vista = 'desafios';
    function pintarJugadores() {
        const l = datos[vista];
        const boton = (v, t) => `<button type="button" data-vista="${v}" aria-pressed="${vista === v}">${t}</button>`;
        cajaJugadores.innerHTML = cabecera(vista === 'desafios' ? 'Podios en desafíos' : 'Más Arkoins', 'Top jugadores') +
            `<div class="top-pestanas">${boton('desafios', 'Desafíos')}${boton('arkoins', 'Arkoins')}</div>` +
            (!l ? nada('No disponible ahora mismo.') : !l.length ? nada('Todavía no hay nadie en la lista.')
                : vista === 'desafios'
                    ? filas(l, j => medalla('oro', j.oro, 'primeros puestos') + medalla('plata', j.plata, 'segundos puestos') + medalla('bronce', j.bronce, 'terceros puestos'))
                    : filas(l, j => num(j.arkoins))) +
            (vista === 'desafios' ? '<a class="cal-todo mono" href="hall-of-fame.html">Ver el salón de la fama →</a>' : '<p class="top-pie">Se ganan en Discord con !work y los juegos.</p>');
    }
    cajaJugadores.addEventListener('click', e => {
        const b = e.target.closest('[data-vista]');
        if (!b) return;
        vista = b.dataset.vista;
        pintarJugadores();
        cajaJugadores.querySelector(`[data-vista="${vista}"]`).focus();
    });

    fetch(`${API}/public/tops`, { cache: 'no-store' })
        .then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
        .then(d => { datos = d; pintarTribus(d.tribus); })
        .catch(() => pintarTribus(null))
        .finally(() => { pintarJugadores(); cajaTribus.hidden = cajaJugadores.hidden = false; });
})();
