// New Year decorations, loaded by site.js on every page from 26 December to 6 January:
// gold lights, party pennants and streamers, confetti, fireworks behind the page, champagne
// glasses beside the page title and, on the home page, a countdown to midnight in Spain. At midnight every open page counts down the last ten
// seconds and shows «¡Feliz Año Nuevo!» with fireworks; whoever comes later, up to 6
// January, sees them once.
// To try it on any day: add ?anonuevo=20 to the address (midnight in 20 seconds).
(function () {
    // Spain is UTC+1 all winter, so midnight there is 23:00 UTC on the 31st.
    const enEspana = new Date(Date.now() + 3600000);
    const prueba = new URLSearchParams(location.search).get('anonuevo');
    const enero = enEspana.getUTCMonth() === 0;
    const ANO = enEspana.getUTCFullYear() + (enero ? 0 : 1);
    const MEDIANOCHE = prueba === null ? Date.UTC(ANO - 1, 11, 31, 23) : Date.now() + (parseInt(prueba, 10) || 0) * 1000;
    const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const COLORES = ['#ffd98a', '#ffffff', '#00ff99', '#ffb84d', '#c9d6e8'];

    const css = document.createElement('link');
    css.rel = 'stylesheet';
    css.href = 'anonuevo.css?v=2';
    document.head.appendChild(css);
    document.documentElement.classList.add('anonuevo');

    const copas = lado => `<svg class="an-copas ${lado}" viewBox="0 0 48 52" aria-hidden="true">
        <g transform="rotate(14 14 30)"><path d="M8 12h14l-1.5 14a5.5 5.5 0 0 1-11 0z" fill="#fff" fill-opacity=".25" stroke="#fff" stroke-width="1.5"/><path d="M9 18h12l-1 8a4.7 4.7 0 0 1-10 0z" fill="#ffd23f"/><path d="M15 32v13M9 46h12" stroke="#fff" stroke-width="2"/></g>
        <g transform="rotate(-14 34 30)"><path d="M26 12h14l-1.5 14a5.5 5.5 0 0 1-11 0z" fill="#fff" fill-opacity=".25" stroke="#fff" stroke-width="1.5"/><path d="M27 18h12l-1 8a4.7 4.7 0 0 1-10 0z" fill="#ffd23f"/><path d="M33 32v13M27 46h12" stroke="#fff" stroke-width="2"/></g>
        <path d="M24 1v6M17 3l3 5M31 3l-3 5" stroke="#ffd98a" stroke-width="2" stroke-linecap="round"/></svg>`;

    function luces(contenedor, separacion) {
        const tira = document.createElement('div');
        tira.className = 'an-luces';
        tira.setAttribute('aria-hidden', 'true');
        const rellenar = () => {
            const n = Math.max(4, Math.floor(contenedor.clientWidth / separacion));
            if (tira.childElementCount === n) return;
            tira.innerHTML = Array.from({ length: n }, (_, i) =>
                `<i style="--c:${COLORES[i % COLORES.length]};animation-delay:${((i * 0.37) % 2.4).toFixed(2)}s"></i>`).join('');
        };
        contenedor.appendChild(tira);
        rellenar();
        window.addEventListener('resize', rellenar);
    }

    function confeti() {
        const capa = document.createElement('div');
        capa.className = 'an-confeti';
        capa.setAttribute('aria-hidden', 'true');
        capa.innerHTML = Array.from({ length: innerWidth < 700 ? 16 : 34 }, (_, i) =>
            `<i style="left:${(Math.random() * 100).toFixed(1)}%;--c:${COLORES[i % COLORES.length]};--t:${(6 + Math.random() * 6).toFixed(1)}px;` +
            `--d:${(11 + Math.random() * 12).toFixed(1)}s;--r:-${(Math.random() * 23).toFixed(1)}s;--x:${(Math.random() * 120 - 60).toFixed(0)}px"></i>`).join('');
        document.body.appendChild(capa);
    }

    // ---------- pennants on a string and curly streamers, hanging from the top bar ----------
    function guirnalda(header) {
        const el = document.createElement('div');
        el.className = 'an-guirnalda';
        el.setAttribute('aria-hidden', 'true');
        header.after(el);
        const TELAS = ['#ffd98a', '#00c978', '#e4f3ec', '#d79b3c', '#0f7a55'];
        let hecho = 0;
        const colgar = () => {
            const w = el.clientWidth;
            if (w === hecho) return;
            hecho = w;
            const movil = w < 700, tramos = Math.max(2, Math.round(w / (movil ? 130 : 270))), largo = w / tramos;
            const caida = movil ? 12 : 26, porTramo = movil ? 6 : 9, a = movil ? 6 : 9, alto = movil ? 13 : 21;
            let cuerda = 'M0 0', banderas = '', n = 0;
            for (let t = 0; t < tramos; t++) {
                const x0 = t * largo;
                cuerda += ` Q${(x0 + largo / 2).toFixed(1)} ${caida * 2} ${(x0 + largo).toFixed(1)} 0`;
                for (let i = 0; i < porTramo; i++, n++) {
                    const u = (i + 0.5) / porTramo, x = x0 + u * largo, y = 4 * caida * u * (1 - u);
                    const giro = Math.atan2(4 * caida * (1 - 2 * u), largo) * 180 / Math.PI;
                    banderas += `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${giro.toFixed(1)})"><path class="tela" style="animation-delay:-${(n * 0.43 % 3).toFixed(2)}s" d="M-${a} 0H${a}L0 ${alto}z" fill="${TELAS[n % TELAS.length]}"/></g>`;
                }
            }
            el.innerHTML = `<svg width="${w}" height="${caida + alto + 8}">${banderas}<path d="${cuerda}" fill="none" stroke="#f3e3b5" stroke-width="1.6"/></svg>` +
                (w > 1100 ? [[8, 330, 0], [40, 190, 1]].map(([x, l, c]) => serpentina('left', x, l, TELAS[c]) + serpentina('right', x, l * 0.85, TELAS[(c + 1) % 4])).join('') : '');
        };
        colgar();
        window.addEventListener('resize', colgar);
    }

    // A ribbon that coils down: its front turns are bright and the ones behind are darker.
    function serpentina(lado, x, largo, color) {
        const vuelta = 26, r = 11, cinta = 9;
        let detras = '', delante = '';
        for (let y = 0, i = 0; y < largo; y += vuelta / 2, i++) {
            const [de, a] = i % 2 ? [r, -r] : [-r, r], cx = 14;
            const d = `M${cx + de} ${y}C${cx + de} ${y + 8} ${cx + a} ${y + vuelta / 2 - 8} ${cx + a} ${y + vuelta / 2}v${cinta}C${cx + a} ${y + vuelta / 2 + cinta - 8} ${cx + de} ${y + cinta + 8} ${cx + de} ${y + cinta}z`;
            if (i % 2) detras += d; else delante += d;
        }
        return `<svg class="an-serpentina" style="${lado}:${x}px;animation-delay:-${(x % 7) / 2}s" width="28" height="${largo + 30}">` +
            `<path d="${detras}" fill="${color}"/><path d="${detras}" fill="#000" fill-opacity=".45"/><path d="${delante}" fill="${color}"/></svg>`;
    }

    // A few quiet fireworks between the background picture and the page.
    function fuegosDeFondo() {
        const lienzo = document.createElement('canvas');
        lienzo.className = 'an-fondo';
        lienzo.setAttribute('aria-hidden', 'true');
        document.body.appendChild(lienzo);
        fuegos(lienzo, { espera: () => 700 + Math.random() * 1500, chispas: 1.25, tam: 4.5, enPausa: () => !!fiesta });
    }

    // ---------- fireworks: rockets that burst into sparks; returns the way to stop them ----------
    // espera: ms until the next rocket; chispas: sparks per burst (1 = all); tam: their size; enPausa: launch none for now
    function fuegos(lienzo, { espera = () => 180 + Math.random() * 450, chispas: cuantas = 1, tam = 3, enPausa = () => false } = {}) {
        const c = lienzo.getContext('2d');
        let ancho, alto, cohetes = [], chispas = [], siguiente = 0, antes = performance.now(), id, reposo, ultima = 0;
        const medir = () => { ancho = lienzo.width = innerWidth; alto = lienzo.height = innerHeight; };
        medir();
        window.addEventListener('resize', medir);
        const estallar = (x, y) => {
            const color = COLORES[Math.floor(Math.random() * COLORES.length)];
            const n = Math.round((ancho < 700 ? 45 : 80) * cuantas), fuerza = 130 + Math.random() * 170, anillo = Math.random() < 0.3;
            for (let i = 0; i < n && chispas.length < 900; i++) {
                const a = i / n * Math.PI * 2, v = fuerza * (anillo ? 1 : Math.sqrt(Math.random()));
                chispas.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, vida: 1, gasto: 0.45 + Math.random() * 0.35, color: Math.random() < 0.15 ? '#ffffff' : color });
            }
        };
        const paso = ahora => {
            const dt = Math.min(0.05, (ahora - antes) / 1000);
            antes = ahora;
            // fade what's already drawn, so everything leaves a trail
            c.globalCompositeOperation = 'destination-out';
            c.globalAlpha = 1;
            c.fillStyle = `rgba(0,0,0,${Math.min(1, dt * 9)})`;
            c.fillRect(0, 0, ancho, alto);
            c.globalCompositeOperation = 'lighter';
            if (ahora > siguiente && !enPausa()) {
                const meta = alto * (0.12 + Math.random() * 0.38);
                cohetes.push({ x: ancho * (0.08 + Math.random() * 0.84), y: alto, meta, v: (alto - meta) / 0.9 });
                siguiente = ahora + espera();
            }
            cohetes = cohetes.filter(k => {
                k.y -= k.v * dt;
                c.fillStyle = '#ffe9b8';
                c.fillRect(k.x - 1.5, k.y, 3, 10);
                if (k.y > k.meta) return true;
                estallar(k.x, k.y);
                return false;
            });
            chispas = chispas.filter(p => {
                const freno = Math.pow(0.35, dt);
                p.vx *= freno;
                p.vy = p.vy * freno + 90 * dt;
                p.x += p.vx * dt;
                p.y += p.vy * dt;
                p.vida -= p.gasto * dt;
                if (p.vida <= 0) return false;
                c.globalAlpha = p.vida;
                c.fillStyle = p.color;
                c.fillRect(p.x - tam / 2, p.y - tam / 2, tam, tam);
                return true;
            });
            // nothing in the air (and the trails gone): rest until the next rocket
            if (cohetes.length || chispas.length) ultima = ahora;
            if (ahora - ultima > 1200) {
                c.globalCompositeOperation = 'source-over';
                c.clearRect(0, 0, ancho, alto);
                reposo = setTimeout(() => { antes = performance.now(); id = requestAnimationFrame(paso); }, Math.max(300, siguiente - ahora));
            } else id = requestAnimationFrame(paso);
        };
        id = requestAnimationFrame(paso);
        return () => { cancelAnimationFrame(id); clearTimeout(reposo); window.removeEventListener('resize', medir); };
    }

    // ---------- the full-screen party ----------
    let fiesta = null; // the layer on screen, with its .cerrar()
    function capa() {
        const el = document.createElement('div');
        el.className = 'an-fiesta';
        document.body.appendChild(el);
        return el;
    }

    function celebrar() {
        fiesta?.cerrar();
        try { if (prueba === null) localStorage.setItem('anonuevo', ANO); } catch (e) { /* private mode: it's shown again next time */ }
        const el = capa(), foco = document.activeElement;
        el.setAttribute('role', 'dialog');
        el.setAttribute('aria-modal', 'true');
        el.setAttribute('aria-label', `¡Feliz Año Nuevo ${ANO}!`);
        el.innerHTML = `${quieto ? '' : '<canvas aria-hidden="true"></canvas>'}
            <div class="txt"><h2>¡Feliz Año Nuevo!<b>${ANO}</b></h2>
            <p>El Arka Prohibida os desea un año lleno de tameos, desafíos y buena compañía.</p>
            <button type="button" class="btn">¡A por el ${ANO}!</button></div>`;
        const parar = quieto ? () => { } : fuegos(el.querySelector('canvas'));
        const tecla = e => { if (e.key === 'Escape') el.cerrar(); };
        el.cerrar = () => {
            parar();
            el.remove();
            document.removeEventListener('keydown', tecla);
            foco?.focus?.({ preventScroll: true });
            if (fiesta === el) fiesta = null;
        };
        document.addEventListener('keydown', tecla);
        el.addEventListener('click', el.cerrar);
        el.querySelector('button').focus({ preventScroll: true });
        fiesta = el;
    }

    // ---------- countdown ----------
    function cuentaAtras() {
        const stats = document.querySelector('.hero + .stats'); // home page only
        const caja = stats && document.createElement('section');
        if (caja) {
            caja.className = 'an-cuenta panel ticks';
            stats.before(caja);
        }
        const felices = () => {
            document.querySelectorAll('.an-tag span').forEach(t => { t.textContent = `Feliz ${ANO}`; });
            if (!caja) return;
            caja.innerHTML = `<div><span class="mono">// Ya está aquí</span><h2>¡Feliz Año Nuevo ${ANO}!</h2><p>Gracias por sobrevivir con nosotros un año más.</p></div>
                <button type="button" class="btn">Ver los fuegos artificiales</button>`;
            caja.querySelector('button').addEventListener('click', celebrar);
        };
        if (Date.now() >= MEDIANOCHE) {
            felices();
            let visto = false;
            try { visto = prueba === null && localStorage.getItem('anonuevo') === String(ANO); } catch (e) { /* private mode */ }
            if (!visto) celebrar();
            return;
        }

        if (caja) caja.innerHTML = `<div><span class="mono">// Cuenta atrás · hora de España</span><h2>Llega el Año Nuevo ${ANO}</h2></div>
            <div class="an-reloj" role="timer">${['días', 'horas', 'min', 'seg'].map(t => `<div><b>00</b><small>${t}</small></div>`).join('')}</div>`;
        const cifras = caja ? caja.querySelectorAll('.an-reloj b') : [];
        let ultimo = null;
        const tic = () => {
            const s = Math.ceil((MEDIANOCHE - Date.now()) / 1000);
            if (s === ultimo) return;
            ultimo = s;
            if (s <= 0) {
                clearInterval(reloj);
                felices();
                celebrar();
                return;
            }
            [Math.floor(s / 86400), Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60]
                .forEach((n, i) => { if (cifras[i]) cifras[i].textContent = String(n).padStart(2, '0'); });
            if (s <= 10) {
                if (!fiesta) {
                    fiesta = capa();
                    fiesta.cerrar = () => { fiesta.remove(); fiesta = null; };
                }
                fiesta.innerHTML = `<div class="an-numero">${s}</div>`;
            }
        };
        const reloj = setInterval(tic, 200);
        tic();
    }

    function decorar() {
        const header = document.querySelector('header');
        if (header) {
            luces(header, 42);
            guirnalda(header);
        }
        const discord = document.querySelector('.discord-float');
        if (discord) luces(discord, 30);
        const h1 = document.querySelector('.page-head h1');
        if (h1) {
            h1.insertAdjacentHTML('afterbegin', copas('izq'));
            h1.insertAdjacentHTML('beforeend', copas('der'));
        }
        document.querySelector('.hero .tag')?.insertAdjacentHTML('afterend', `<span class="an-tag">${copas('izq')}<span>Felices fiestas</span></span>`);
        if (!quieto) {
            confeti();
            fuegosDeFondo();
        }
        cuentaAtras();
    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', decorar);
    else decorar();
})();
