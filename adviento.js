// =========================================================
// Calendario de adviento · J & P
//
// EDITA AQUÍ EL CONTENIDO DE CADA DÍA.
// Tipos disponibles:
//   { tipo: 'frase',  titulo: '...', texto: '...' }
//   { tipo: 'imagen', titulo: '...', src: 'imagenes/adviento/dia-1.jpeg', alt: '...', texto: '...' }
//   { tipo: 'video',  titulo: '...', src: 'imagenes/adviento/dia-1.mp4', texto: '...' }
//   { tipo: 'cupon',  titulo: '...', texto: '...' }
// (texto es opcional en imagen y video)
//
// Cada día se abre a las 00:00 de su fecha, hora del centro de México.
// La hora se toma del servidor (no del teléfono), así que adelantar
// la fecha del celular no desbloquea nada.
// Si se pasa un día, se queda pendiente y se puede abrir después.
// =========================================================
const ANIO = 2026;
const UTC_OFFSET_HORAS = 6; // Centro de México = UTC-6 (sin horario de verano desde 2022)

// Prueba: cambia a true para desbloquear los 24 días; vuelve a false para activar fechas reales.
const DESBLOQUEAR_TODOS = false;

const DIAS = [
    // primeros días bien configurados
    { dia: 1, tipo: 'frase', titulo: 'Empieza la cuenta', texto: 'Veinticuatro puertas, veinticuatro razones para sonreír. Esta es la primera de muchas Navidades que quiero pasar contigo.' },
    { dia: 2, tipo: 'cupon', titulo: 'Una cita sorpresa', texto: 'Válido por una cita planeada por mí de principio a fin. Tú solo llegas.' },
    { dia: 3, tipo: 'imagen', titulo: 'Recuerdo!', src: 'imagenes/adviento/img1.jpg', alt: 'Recuerdo del primer dibujo que hice para ti', texto: 'Un pequeño dibujo donde queria gritar que me gustabas' },
    { dia: 4, tipo: 'cupon', titulo: 'Pregunta sorpresa', texto: 'Válido para que me hagas una pregunta sobre lo que sea, no puedo mentir.' },
    { dia: 5, tipo: 'video', titulo: 'Video divertido', src: 'imagenes/adviento/video1.mp4', texto: 'Video divertido para alegrarte el día' },
    { dia: 6, tipo: 'frase', titulo: 'Te amo', texto: 'Eres lo más importante para mi y lo mejor que me paso este año. Amo cada momento a tu lado asi sean 5 minutos o un dia entero.' },
    { dia: 7, tipo: 'cupon', titulo: 'Abrazo ilimitado', texto: 'Válido por un abrazo largo, sin prisa y sin soltarte.' },
    { dia: 8, tipo: 'imagen', titulo: 'Recordatorio', src: 'imagenes/adviento/img2.jpg', alt: 'Nuestra mascota', texto: 'Recordatorio de que ya se nos ha perdido la criatura muchas veces JAJAJA' },
    { dia: 9, tipo: 'frase', titulo: 'Even when Im not with you, its only you', texto: 'Incluso cuando no estoy contigo, solo existes tú. Porque no importa qué tan ocupado esté mi día, siempre encuentro un momento para pensarte y recordar lo afortunado que soy de tenerte en mi vida.' },
    { dia: 10, tipo: 'imagen', titulo: 'Recuerdo', src: 'imagenes/adviento/img3.jpeg', alt: 'Recuerdo de nuestra primera salida juntos con tus amigos', texto: 'Recuerdo mucho ese dia porque fue el dia en el que confirme que no importa si me encuentro raro con gente que no conozco, con estar contigo me da tanta tranquilidad.' },
    {
        dia: 11, tipo: 'lista', titulo: 'Mi persona favorita',
        texto: 'Podría hacer una lista infinita, pero empiezo por estas cinco:',
        items: [
            'Tus mensajes de buenas noches me hacen dormir con una sonrisa.',
            'Tus mimos y abrazos me hacen sentir seguro y amado.',
            'Los pequeños gestos que haces, como animarme cuando estoy raro, me hacen sentir especial.',
            'La confianza que me das para ser yo mismo, incluso cuando me siento vulnerable.',
            'Tu, simplemente tú, con todas tus virtudes y defectos, me haces sentir completo y feliz.'
        ],
        cierre: 'Y todo lo demás que todavía me falta descubrir de ti.'
    },
    { dia: 12, tipo: 'cupon', titulo: 'Maruchan con elote', texto: 'Válido por una marucha con elote preparada bien picosa.' },
    { dia: 13, tipo: 'cupon', titulo: 'Maratón de películas', texto: 'Válido por una noche de películas. Tú eliges todas.' },
    { dia: 14, tipo: 'frase', titulo: 'Confesion', texto: 'Confiezo que cuando me dijiste Te amo por primera vez, me emocione mucho, porque yo tamien ya queria decirlo hace ya tiempo.' },

    // ajustar, no solo cupones
    { dia: 15, tipo: 'cupon', titulo: 'Tú mandas', texto: 'Válido por un día en el que tú decides qué hacemos.' },
    { dia: 16, tipo: 'cupon', titulo: 'Fotos', texto: 'Válido por una sesión de fotos juntos.' },
    { dia: 17, tipo: 'cupon', titulo: 'Desayuno sorpresa', texto: 'Válido por un desayuno sorpresa.' },
    { dia: 18, tipo: 'cupon', titulo: 'Cita divertida', texto: 'Valido para ir a la pista de hielo.' },

    // faltan de configurar
    { dia: 19, tipo: 'frase', titulo: 'Escribe aquí', texto: 'Cambia este texto por una frase para el día 19.' },  // ejemplo de frase pendiente
    { dia: 18, tipo: 'imagen', titulo: 'Escribe aquí', src: 'imagenes/adviento/img4.jpg', alt: 'Recuerdo del tercer dibujo que hice para ti', texto: 'Cambia este texto por una frase para el día 18.' },
    { dia: 19, tipo: 'frase', titulo: 'Escribe aquí', texto: 'Cambia este texto por una frase para el día 19.' },
    { dia: 20, tipo: 'frase', titulo: 'Escribe aquí', texto: 'Cambia este texto por una frase para el día 20.' },
    { dia: 21, tipo: 'frase', titulo: 'Escribe aquí', texto: 'Cambia este texto por una frase para el día 21.' },

    // últimos días
    { dia: 22, tipo: 'cupon', titulo: 'Paseo de luces', texto: 'Válido por un paseo para ver las luces navideñas de la ciudad.' },
    { dia: 23, tipo: 'frase', titulo: 'ya casi es navidad', texto: 'Solo para recordarte que ya casi es navidad. Y que quiero que sea la primera navidad de muchas más.' },
    { dia: 24, tipo: 'frase', titulo: 'Nochebuena', texto: 'La última puerta, pero no el último capítulo. Feliz Navidad, mi amor.' }
];

// Orden en que aparecen las puertas en la cuadrícula (revuelto, como un calendario real)
const ORDEN = [7, 18, 2, 23, 11, 5, 14, 20, 1, 9, 16, 24, 4, 12, 21, 8, 3, 19, 13, 6, 22, 10, 17, 15];

const ICONOS = { frase: '❝', imagen: '✿', video: '▶', cupon: '✂', lista: '❦' };
const KEY_ABIERTOS = 'jp-adviento-abiertos';
const KEY_CANJEADOS = 'jp-adviento-canjeados';
const DIA_MS = 86400000;

document.addEventListener('DOMContentLoaded', () => {
    const grid = document.getElementById('advent-grid');
    const status = document.getElementById('advent-status');
    const toast = document.getElementById('advent-toast');
    const dialog = document.getElementById('advent-dialog');
    const dialogDay = document.getElementById('advent-dialog-day');
    const dialogBody = document.getElementById('advent-dialog-body');
    const closeBtn = document.getElementById('advent-close');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    const leer = (key) => {
        try { return new Set(JSON.parse(localStorage.getItem(key)) || []); } catch { return new Set(); }
    };
    const guardar = (key, set) => {
        try { localStorage.setItem(key, JSON.stringify([...set])); } catch { /* modo privado: no se guarda */ }
    };
    const abiertos = leer(KEY_ABIERTOS);
    const canjeados = leer(KEY_CANJEADOS);

    // ---------- Reloj confiable ----------
    // Se pide la hora al servidor (cabecera Date de la respuesta) y luego se
    // avanza con performance.now(), que no cambia aunque muevan el reloj del teléfono.
    let horaBase = null;   // ms UTC que dio el servidor
    let perfBase = 0;      // performance.now() en ese momento

    async function sincronizarHora() {
        try {
            const url = `${location.pathname}?hora=${Math.random().toString(36).slice(2)}`;
            const res = await fetch(url, { method: 'HEAD', cache: 'no-store' });
            const fecha = Date.parse(res.headers.get('Date'));
            if (Number.isNaN(fecha)) throw new Error('Sin cabecera Date');
            horaBase = fecha;
            perfBase = performance.now();
        } catch {
            // Sin conexión: se conserva la última hora buena (si la hay)
        }
        pintarEstados();
    }

    const ahora = () => (horaBase === null ? null : horaBase + (performance.now() - perfBase));
    const inicioDe = (dia) => Date.UTC(ANIO, 11, dia, UTC_OFFSET_HORAS);
    const disponible = (dia) => {
        if (DESBLOQUEAR_TODOS) return true;
        const t = ahora();
        return t !== null && t >= inicioDe(dia);
    };
    const esHoy = (dia) => {
        const t = ahora();
        return t !== null && t >= inicioDe(dia) && t < inicioDe(dia + 1);
    };

    // ---------- Puertas ----------
    const puertas = new Map();

    ORDEN.forEach((dia) => {
        const info = DIAS.find((d) => d.dia === dia);
        if (!info) return;

        const door = document.createElement('button');
        door.type = 'button';
        door.className = 'door';
        const slot = ORDEN.indexOf(dia) + 1;
        door.classList.add(`door-slot-${slot}`);
        if ([1, 3, 5, 7, 9, 11, 13, 16, 18, 19, 21, 24].includes(slot)) {
            door.classList.add('door-wide');
        }
        door.setAttribute('role', 'listitem');
        door.dataset.dia = dia;
        door.innerHTML = `
      <span class="door-inside" aria-hidden="true">
        <span class="door-icon"></span>
        <span class="door-inside-num">${dia}</span>
      </span>
      <span class="door-leaf" aria-hidden="true">
        <span class="door-num">${dia}</span>
        <span class="door-lock">🔒︎</span>
      </span>`;
        door.addEventListener('click', () => alPulsar(dia, door));
        grid.appendChild(door);
        puertas.set(dia, door);
    });

    function pintarEstados() {
        let pendientes = 0;
        puertas.forEach((door, dia) => {
            const libre = disponible(dia);
            // Una puerta de un día futuro nunca se muestra abierta (aunque quede guardada de alguna prueba)
            const abierto = libre && abiertos.has(dia);
            if (libre && !abierto) pendientes++;

            // El ícono (cupón, frase, foto…) solo existe en la página cuando la puerta ya se abrió,
            // así no se asoma ni se puede adivinar qué hay detrás.
            const info = DIAS.find((d) => d.dia === dia);
            door.querySelector('.door-icon').textContent = abierto ? (ICONOS[info.tipo] || '✦') + '︎' : '';

            door.classList.toggle('is-locked', !libre);
            door.classList.toggle('is-open', abierto);
            door.classList.toggle('is-pending', libre && !abierto);
            door.classList.toggle('is-today', esHoy(dia) && !abierto);
            door.querySelector('.door-lock').hidden = libre;

            const estado = !libre ? 'bloqueado' : abierto ? 'abierto' : 'listo para abrir';
            door.setAttribute('aria-label', `Día ${dia}, ${estado}`);
        });

        const t = ahora();
        if (t === null && !DESBLOQUEAR_TODOS) {
            status.textContent = 'Conectando con el reloj de las estrellas…';
        } else if (t !== null && t < inicioDe(1) && !DESBLOQUEAR_TODOS) {
            const faltan = Math.ceil((inicioDe(1) - t) / DIA_MS);
            status.textContent = `La primera puerta se abre en ${faltan} ${faltan === 1 ? 'día' : 'días'}`;
        } else if (pendientes === 0) {
            status.textContent = abiertos.size >= DIAS.length ? '¡Feliz Navidad! ✦ Abriste todas las puertas' : 'Vuelve mañana por una nueva puerta';
        } else {
            status.textContent = `${pendientes} ${pendientes === 1 ? 'puerta te espera' : 'puertas te esperan'}`;
        }
    }

    // ---------- Al pulsar una puerta ----------
    let toastTimer = 0;
    function avisar(texto) {
        toast.textContent = texto;
        toast.classList.add('is-visible');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2800);
    }

    function alPulsar(dia, door) {
        // Se vuelve a comprobar la fecha en cada clic (por si la página lleva horas abierta)
        if (!disponible(dia)) {
            const t = ahora();
            const faltan = t === null ? 0 : Math.ceil((inicioDe(dia) - t) / DIA_MS);
            avisar(t === null
                ? 'Necesitas conexión a internet para abrir las puertas'
                : faltan <= 1
                ? `Paciencia… la puerta ${dia} se abre mañana`
                : `Paciencia… faltan ${faltan} días para abrir la puerta ${dia}`);
            door.classList.remove('is-shaking');
            void door.offsetWidth;
            door.classList.add('is-shaking');
            return;
        }

        if (abiertos.has(dia)) {
            mostrar(dia);
            return;
        }

        abiertos.add(dia);
        guardar(KEY_ABIERTOS, abiertos);
        pintarEstados();
        setTimeout(() => mostrar(dia), reducedMotion.matches ? 0 : 650);
    }

    // ---------- Contenido del día ----------
    const el = (tag, className, text) => {
        const node = document.createElement(tag);
        if (className) node.className = className;
        if (text) node.textContent = text;
        return node;
    };

    function mostrar(dia) {
        const info = DIAS.find((d) => d.dia === dia);
        dialogDay.textContent = `Día ${dia} · Diciembre`;
        dialogBody.replaceChildren();

        if (info.tipo === 'cupon') {
            const coupon = el('div', 'advent-coupon');
            coupon.append(
                el('p', 'advent-coupon-label', 'Cupón válido por'),
                el('p', 'advent-coupon-title', info.titulo),
                el('p', '', info.texto),
                el('span', 'advent-coupon-code', `J&P · ${String(dia).padStart(2, '0')} · ${ANIO}`)
            );
            const boton = el('button', 'btn');
            boton.type = 'button';
            const sync = () => {
                const usado = canjeados.has(dia);
                coupon.classList.toggle('is-used', usado);
                boton.textContent = usado ? 'Canjeado' : 'Marcar como canjeado';
                boton.disabled = usado;
            };
            boton.addEventListener('click', () => {
                if (canjeados.has(dia)) return;
                canjeados.add(dia);
                guardar(KEY_CANJEADOS, canjeados);
                sync();
            });
            sync();
            dialogBody.append(coupon, boton);
        } else {
            if (info.titulo) dialogBody.append(el('h2', '', info.titulo));

            if (info.tipo === 'imagen' || info.tipo === 'video') {
                const figure = el('figure', 'advent-media');
                const media = el(info.tipo === 'imagen' ? 'img' : 'video');
                media.src = info.src;
                if (info.tipo === 'imagen') {
                    const descripcion = info.alt || info.titulo || `Recuerdo del día ${dia}`;
                    media.alt = descripcion;
                    const caption = el('figcaption', 'advent-media-caption', descripcion);
                    caption.setAttribute('aria-hidden', 'true');
                    figure.append(caption);
                } else {
                    media.controls = true;
                    media.playsInline = true;
                    media.preload = 'metadata';
                }
                media.addEventListener('error', () => {
                    media.replaceWith(el('p', 'advent-media-missing', 'Aquí va un recuerdo especial'));
                }, { once: true });
                figure.prepend(media);
                dialogBody.append(figure);
                if (info.texto) dialogBody.append(el('p', '', info.texto));
            } else if (info.tipo === 'lista') {
                if (info.texto) dialogBody.append(el('p', 'advent-quote', info.texto));
                const lista = el('ol', 'advent-list');
                (info.items || []).forEach((item) => lista.append(el('li', '', item)));
                dialogBody.append(lista);
                if (info.cierre) dialogBody.append(el('p', 'advent-list-close', info.cierre));
            } else {
                dialogBody.append(el('p', 'advent-quote', info.texto));
            }
        }

        if (typeof dialog.showModal === 'function') dialog.showModal();
        else dialog.setAttribute('open', '');

        if (dia === 24) celebrarNavidad();
    }

    // ---------- Nochebuena: lluvia de copos y confeti ----------
    // Va dentro del <dialog> para quedar por encima del fondo oscuro.
    function celebrarNavidad() {
        if (reducedMotion.matches || !document.body.animate) return;

        dialog.querySelector('.advent-celebration')?.remove();
        const capa = el('div', 'advent-celebration');
        capa.setAttribute('aria-hidden', 'true');
        dialog.prepend(capa);

        const colores = ['#c8323c', '#2f8a5b', '#c9a978', '#f6ead8', '#f28dbb', '#e0b54a'];
        const copos = ['❄', '❅', '❆', '✦'];
        const ancho = window.innerWidth;
        const alto = window.innerHeight;
        const total = ancho < 640 ? 70 : 120;
        let pendientes = total;

        for (let i = 0; i < total; i++) {
            const esCopo = i % 3 === 0;
            const pieza = el('span', esCopo ? 'celebration-flake' : 'celebration-confetti', esCopo ? copos[i % copos.length] : '');
            const color = colores[Math.floor(Math.random() * colores.length)];
            if (esCopo) {
                pieza.style.color = i % 2 ? '#f6ead8' : '#c9a978';
                pieza.style.fontSize = `${0.9 + Math.random() * 1.1}rem`;
            } else {
                pieza.style.background = color;
                pieza.style.width = `${6 + Math.random() * 6}px`;
                pieza.style.height = `${10 + Math.random() * 10}px`;
                if (Math.random() < 0.3) pieza.style.borderRadius = '50%';
            }
            pieza.style.left = `${Math.random() * ancho}px`;
            capa.append(pieza);

            const deriva = (Math.random() - 0.5) * 220;
            const giro = (Math.random() - 0.5) * (esCopo ? 360 : 1440);
            const duracion = (esCopo ? 5200 : 3400) + Math.random() * 2600;
            const anim = pieza.animate([
                { transform: 'translate(0, -40px) rotate(0deg)', opacity: 0 },
                { opacity: 1, offset: 0.08 },
                { opacity: 1, offset: 0.85 },
                { transform: `translate(${deriva}px, ${alto + 60}px) rotate(${giro}deg)`, opacity: 0 }
            ], {
                duration: duracion,
                delay: Math.random() * 1800,
                easing: esCopo ? 'linear' : 'cubic-bezier(.25, .4, .45, 1)',
                fill: 'both'
            });
            anim.onfinish = () => {
                pieza.remove();
                if (--pendientes === 0) capa.remove();
            };
        }
    }

    function cerrar() {
        dialog.querySelectorAll('video').forEach((v) => v.pause());
        if (dialog.open) dialog.close();
    }
    closeBtn.addEventListener('click', cerrar);
    dialog.addEventListener('click', (event) => { if (event.target === dialog) cerrar(); });
    dialog.addEventListener('close', () => dialog.querySelectorAll('video').forEach((v) => v.pause()));

    // ---------- Nieve dorada ----------
    const snow = document.querySelector('.advent-snow');
    if (snow && !reducedMotion.matches) {
        const copos = ['✦', '❄', '·', '✧'];
        const colores = ['#f6ead8', '#c9a978', '#e3d2f7', '#f28dbb'];
        for (let i = 0; i < 28; i++) {
            const s = document.createElement('span');
            s.textContent = copos[i % copos.length];
            s.style.left = `${Math.random() * 100}%`;
            s.style.setProperty('--size', `${0.5 + Math.random() * 0.9}rem`);
            s.style.setProperty('--dur', `${10 + Math.random() * 12}s`);
            s.style.setProperty('--delay', `${-Math.random() * 20}s`);
            s.style.setProperty('--drift', `${(Math.random() - 0.5) * 8}rem`);
            s.style.setProperty('--alpha', `${0.25 + Math.random() * 0.5}`);
            s.style.setProperty('--copo', colores[i % colores.length]);
            snow.appendChild(s);
        }
    }

    // Revisa cada minuto si ya cambió el día (a medianoche se desbloquea la siguiente)
    // y vuelve a pedir la hora al servidor al regresar a la pestaña
    // (el teléfono pudo dormirse y pausar el reloj interno).
    pintarEstados();
    sincronizarHora();
    setInterval(pintarEstados, 60000);
    setInterval(sincronizarHora, 10 * 60000);
    document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') sincronizarHora();
    });
});
