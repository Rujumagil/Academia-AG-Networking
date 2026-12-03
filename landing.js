(() => {
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#main-nav');
  menuButton?.addEventListener('click', () => {
    const open = nav.classList.toggle('is-open');
    menuButton.setAttribute('aria-expanded', String(open));
  });
  nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('is-open');
    menuButton?.setAttribute('aria-expanded', 'false');
  }));

  const yearNode = document.querySelector('#year');
  if (yearNode) yearNode.textContent = new Date().getFullYear();

  const reveal = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        reveal.unobserve(entry.target);
      }
    });
  }, { threshold: .12 });
  document.querySelectorAll('.reveal').forEach(el => reveal.observe(el));

  // Eventos publicados y confirmados por sus carteles. La integración dinámica con Supabase queda como siguiente mejora.
  const events = [
    {
  "date": "2026-12-12",
  "title": "Posada Navideña",
  "poster": "https://drive.google.com/thumbnail?id=1YgATA7r0mj60H-o-vK-SCwNsthvjOWor&sz=w1200",
  "posterLink": "https://drive.google.com/file/d/1YgATA7r0mj60H-o-vK-SCwNsthvjOWor/view",
  "alt": "Cartel oficial Posada Navideña de Angélica Gallardo",
  "category": "Evento familiar · 12 diciembre · 5:00 p. m.",
  "description": "Brincolines, Santa, piñatas, comida, juguetes y música. Una tarde de celebración para toda la familia.",
  "place": "VIP Event Center · 1845 S 300 W, Salt Lake City, UT 84115",
  "url": "registro-posada-navidad-2026.html",
  "ctaLabel": "Registrar a mi familia →"
},
    {
      date: '2026-12-01',
      title: 'Noche de Cine · EVENTO AGOTADO',
      poster: 'https://static.wixstatic.com/media/11f124_31e6a60e8af64f608631e7340af0203a~mv2.jpg',
      posterLink: 'https://static.wixstatic.com/media/11f124_31e6a60e8af64f608631e7340af0203a~mv2.jpg',
      alt: 'Invitación a función especial de cine de Angélica Gallardo, martes 1 de diciembre de 2026 a las 6:30 p. m. en Sandy, Utah',
      category: 'AGOTADO · 1 diciembre · 6:30 p. m.',
      description: 'Inscripciones cerradas. Gracias a todas las personas que se registraron.',
      place: 'Megaplex Sandy at Jordan Commons · Sandy, Utah',
      url: 'registro-cine-diciembre-2026.html',
      ctaLabel: 'Evento agotado · Ver información →',
      soldOut: true
    },
    {
      date: '2026-11-13',
      title: 'Liderazgo de Jóvenes',
      poster: 'https://drive.google.com/thumbnail?id=1eGzsa36zNM4Y9R872PwHPoA4N_MLaqHl&sz=w1200',
      posterLink: 'https://drive.google.com/file/d/1eGzsa36zNM4Y9R872PwHPoA4N_MLaqHl/view',
      alt: 'Cartel original del evento Liderazgo de Jóvenes, Angélica Gallardo y Lilian Juárez, 13 de noviembre de 2026',
      category: 'Conferencia · Liderazgo juvenil',
      description: 'Un espacio para inspirar, conectar y desarrollar el potencial de las nuevas generaciones. Coach invitada: Lilian Juárez. Organiza: Angélica Gallardo. Horario: 6:30 p. m. – 9:00 p. m.',
      place: '9980 S 300 W #400, Sandy, UT 84070',
      url: 'registro-liderazgo-jovenes.html',
      ctaLabel: 'Solicitar registro →'
    },
    {
      date: '2026-11-14',
      title: '¡Aprende a conocer tu auto!',
      url: 'registro-taller-auto.html',
      ctaLabel: 'Inscribirme gratis →',
      poster: 'https://drive.google.com/thumbnail?id=1fRckJ8jxjdD3CCQwtBFi4jLPyWLRT87a&sz=w1200',
      posterLink: 'https://drive.google.com/file/d/1fRckJ8jxjdD3CCQwtBFi4jLPyWLRT87a/view',
      alt: 'Cartel original del taller de mecánica gratis de Angelica Gallardo y Optimus, 14 de noviembre de 2026',
      category: 'Taller de mecánica gratuito',
      description: 'Consejos sobre el cuidado y mantenimiento del auto y qué hacer en caso de accidente automovilístico. A partir de las 11:00 a. m. Organizan Angelica Gallardo y Optimus Auto Sales & Collision Care.',
      place: '3578 S 1950 W, Unit 1, West Valley City, UT 84119'
    }
  ];

  const title = document.querySelector('#calendar-title');
  const days = document.querySelector('#calendar-days');
  const list = document.querySelector('#event-list');
  const monthNames = ['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'];
  let cursor = new Date();
  cursor = new Date(cursor.getFullYear(), cursor.getMonth(), 1);

  function isoDate(date) {
    const y = date.getFullYear();
    const m = String(date.getMonth()+1).padStart(2,'0');
    const d = String(date.getDate()).padStart(2,'0');
    return `${y}-${m}-${d}`;
  }

  function renderCalendar() {
    if (!title || !days || !list) return;
    const year = cursor.getFullYear();
    const month = cursor.getMonth();
    title.textContent = `${monthNames[month]} ${year}`;

    const first = new Date(year, month, 1);
    const start = new Date(year, month, 1 - first.getDay());
    const todayIso = isoDate(new Date());
    days.innerHTML = '';

    for (let i = 0; i < 42; i++) {
      const date = new Date(start);
      date.setDate(start.getDate()+i);
      const iso = isoDate(date);
      const dayEvents = events.filter(event => event.date === iso);
      const cell = document.createElement('div');
      cell.className = 'calendar-day';
      if (date.getMonth() !== month) cell.classList.add('is-muted');
      if (iso === todayIso) cell.classList.add('is-today');
      cell.innerHTML = `<span class="day-number">${date.getDate()}</span>${dayEvents.map(event => `<span class="event-dot">${event.title}</span>`).join('')}`;
      days.appendChild(cell);
    }

    const upcoming = events
      .filter(event => event.date >= isoDate(new Date()))
      .sort((a,b) => a.date.localeCompare(b.date))
      .slice(0,4);

    list.innerHTML = upcoming.length
      ? upcoming.map(event => `<article class="event-card"><time datetime="${event.date}">${event.date}</time><h4>${event.title}</h4><p>${event.place || 'Ubicación por confirmar'}</p>${event.url ? `<a href="${event.url}">Ver detalles del evento →</a>` : ''}</article>`).join('')
      : '<div class="empty-events"><strong>Próximamente.</strong><br>Las fechas presenciales confirmadas se publicarán aquí. La estructura ya está lista para alimentarse desde Supabase.</div>';
  }

  document.querySelector('[data-cal-prev]')?.addEventListener('click', () => {
    cursor = new Date(cursor.getFullYear(), cursor.getMonth()-1, 1);
    renderCalendar();
  });
  document.querySelector('[data-cal-next]')?.addEventListener('click', () => {
    cursor = new Date(cursor.getFullYear(), cursor.getMonth()+1, 1);
    renderCalendar();
  });
  document.querySelector('[data-cal-today]')?.addEventListener('click', () => {
    const now = new Date();
    cursor = new Date(now.getFullYear(), now.getMonth(), 1);
    renderCalendar();
  });


  function renderEventReel() {
    const reel = document.querySelector('#ag-events-reel');
    const caption = document.querySelector('#ag-events-caption');
    const previous = document.querySelector('[data-event-prev]');
    const next = document.querySelector('[data-event-next]');
    if (!reel || !caption || !previous || !next) return;

    const today = isoDate(new Date());
    const upcoming = events
      .filter(event => event && /^\d{4}-\d{2}-\d{2}$/.test(event.date || '') && event.date >= today && event.title)
      .sort((a, b) => a.date.localeCompare(b.date))
      .slice(0, 9);

    const previews = [
      { category: 'Networking', title: 'Encuentros que crean oportunidades', description: 'Conoce emprendedores, amplía tu red y descubre nuevas alianzas en Utah.', theme: 'navy' },
      { category: 'Formación', title: 'Talleres para seguir creciendo', description: 'Aprende de especialistas con herramientas útiles para tu vida y tu negocio.', theme: 'green' },
      { category: 'Comunidad', title: 'Experiencias para conectar', description: 'Comparte ideas, participa y mantente cerca de la comunidad AG.', theme: 'sage' }
    ];

    // Destacar actividades pasadas de la comunidad en el mismo reel visible.
    const archive = [
      {
        category: 'Evento realizado · 23 oct 2026',
        title: 'Fiesta de Sombreros de Bruja y Desfile',
        poster: 'eventos/fiesta-sombreros-brujas-2026.webp',
        alt: 'Cartel de Fiesta de Sombreros de Bruja y Desfile, 23 de octubre, Garden Village, Sandy Utah'
      },
      {
        category: 'Convocatoria pasada · 17 oct 2026',
        title: 'Giveaway · Tiempo para Nosotras',
        poster: 'eventos/giveaway-tiempo-para-nosotras-2026.webp',
        alt: 'Cartel del giveaway de dos boletos para Tiempo para Nosotras, 17 de octubre'
      }
    ];

    const add = (parent, tag, className, value) => {
      const node = document.createElement(tag);
      node.className = className;
      node.textContent = value;
      parent.appendChild(node);
      return node;
    };

    reel.replaceChildren();
    const pastEvents = events
      .filter(event => event && event.poster && /^\d{4}-\d{2}-\d{2}$/.test(event.date || '') && event.date < today)
      .sort((a, b) => b.date.localeCompare(a.date))
      .map(event => ({ ...event, category: 'Evento anterior · ' + event.date }));
    const history = [...pastEvents, ...archive];
    const items = upcoming.length ? [...upcoming, ...history] : [...history, previews[0]];
    items.forEach((item, index) => {
      if (item.poster) {
        const card = document.createElement('article');
        card.className = 'ag-event-card ag-event-card-poster';
        card.setAttribute('aria-label', (item.date ? 'Próximo evento: ' : 'Actividad pasada: ') + item.title);
        const cover = add(card, 'a', 'ag-event-poster-link', '');
        cover.href = item.posterLink || item.poster;
        cover.target = '_blank';
        cover.rel = 'noopener noreferrer';
        cover.setAttribute('aria-label', 'Ampliar cartel de ' + item.title);
        const poster = document.createElement('img');
        poster.src = item.poster;
        poster.alt = item.alt;
        poster.loading = 'lazy';
        cover.appendChild(poster);
        const info = add(card, 'div', 'ag-event-poster-copy', '');
        add(info, 'span', 'ag-event-poster-badge', item.category);
        add(info, 'h3', 'ag-event-poster-title', item.title);
        const link = add(info, 'a', 'ag-event-poster-cta', 'Ver cartel completo ↗');
        link.href = item.posterLink || item.poster;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        if (item.url) {
          const isUpcoming = !item.date || item.date >= today;
          const register = add(info, 'a', 'ag-event-poster-cta', isUpcoming ? (item.ctaLabel || 'Ver detalles →') : 'Ver información del evento →');
          register.href = item.url;
          register.setAttribute('aria-label', 'Ver ' + (isUpcoming && !item.soldOut ? 'registro de ' : 'información de ') + item.title);
        }
        reel.appendChild(card);
        return;
      }
      const theme = upcoming.length ? ['navy', 'green', 'sage'][index % 3] : item.theme;
      const card = document.createElement('article');
      card.className = 'ag-event-card ag-event-' + theme;
      card.setAttribute('aria-label', (upcoming.length ? 'Próximo evento: ' : 'Próximamente: ') + item.title);
      add(card, 'span', 'ag-event-overline', upcoming.length ? (item.category || 'Evento AG') : 'Próximamente · ' + item.category);
      add(card, 'span', 'ag-event-number', String(index + 1).padStart(2, '0'));
      const body = add(card, 'div', 'ag-event-body', '');
      if (upcoming.length) {
        const date = new Date(item.date + 'T12:00:00');
        const label = new Intl.DateTimeFormat('es-MX', { day: 'numeric', month: 'long', year: 'numeric' }).format(date);
        const time = add(body, 'time', 'ag-event-date', label);
        time.dateTime = item.date;
      } else {
        add(body, 'span', 'ag-event-date', 'Fecha por anunciar');
      }
      add(body, 'h3', 'ag-event-title', item.title);
      add(body, 'p', 'ag-event-description', item.description || (upcoming.length ? (item.place || 'Detalles por confirmar') : ''));
      if (upcoming.length && item.place) add(body, 'span', 'ag-event-place', '⌖ ' + item.place);
      const action = add(card, 'a', 'ag-event-cta', upcoming.length ? 'Me interesa este evento ↗' : 'Ver eventos en Facebook ↗');
      const href = upcoming.length && typeof item.url === 'string' && /^(https:\/\/|http:\/\/)/i.test(item.url) ? item.url : (upcoming.length ? '#contacto' : 'https://www.facebook.com/angie.galcar.773');
      action.href = href;
      if (href.startsWith('http')) {
        action.target = '_blank';
        action.rel = 'noopener noreferrer';
      }
      reel.appendChild(card);
    });

    caption.textContent = upcoming.length
      ? upcoming.length + (upcoming.length === 1 ? ' próximo evento confirmado. Desliza para conocerlo.' : ' próximos eventos confirmados. Desliza para descubrirlos.')
      : 'Dos actividades anteriores de la comunidad. Para próximos eventos, consulta los anuncios en Facebook.';
    const move = direction => {
      const card = reel.querySelector('.ag-event-card');
      if (!card) return;
      const gap = parseFloat(getComputedStyle(reel).gap) || 18;
      reel.scrollBy({ left: direction * (card.getBoundingClientRect().width + gap), behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    };
    previous.addEventListener('click', () => move(-1));
    next.addEventListener('click', () => move(1));
    const syncControls = () => {
      previous.disabled = reel.scrollLeft <= 4;
      next.disabled = reel.scrollLeft + reel.clientWidth >= reel.scrollWidth - 4;
    };
    reel.addEventListener('scroll', syncControls, { passive: true });
    window.addEventListener('resize', syncControls);
    requestAnimationFrame(syncControls);
  }

  renderCalendar();
  renderEventReel();
})();
