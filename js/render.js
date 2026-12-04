/* ====================================
   Ekoməkan Kiosk - Dinamik bölmələr (akvaponika dövranı, bitkilər, tədbirlər)
   Struktur: js/data.js · Mətnlər: i18n/*.json · Dil dəyişəndə yenidən qurulur.
   ==================================== */

(function () {
    'use strict';
    const D = window.ECO_DATA;
    const I = window.I18N;
    const t = k => I.t(k);

    // ---------------- Akvaponika dövranı ----------------
    const cycle = { active: 0, timer: null, nodes: [] };

    function buildCycle() {
        const root = document.getElementById('aquaCycle');
        if (!root) return;

        // Ellips üzərində mövqelər (viewBox 1000x560, mərkəz 500x280, rx 380, ry 210)
        const angles = [180, 252, 324, 36, 108];
        D.aquaCycle.forEach((s, i) => {
            const a = angles[i] * Math.PI / 180;
            const b = document.createElement('button');
            b.className = 'cycle-node node-' + s.id;
            b.style.left = (500 + 380 * Math.cos(a)) / 10 + '%';
            b.style.top = (280 + 210 * Math.sin(a)) / 5.6 + '%';
            b.dataset.i = i;
            root.appendChild(b);
            b.addEventListener('click', () => { selectStep(i); autoCycle(); });
        });
        cycle.nodes = [...root.querySelectorAll('.cycle-node')];
        renderCycleText();

        document.addEventListener('eco:pagechange', e => {
            if (e.detail.pageId === 'akvaponika-page') { selectStep(0); autoCycle(); }
        });
        selectStep(0);
        autoCycle();
    }

    function stepText(i) {
        const id = D.aquaCycle[i].id;
        return (I.data().cycle || {})[id] || { title: id, short: '', text: '' };
    }

    function renderCycleText() {
        cycle.nodes.forEach((n, i) => {
            const s = stepText(i);
            n.innerHTML = `<span class="node-num">${i + 1}</span><i class="fas ${D.aquaCycle[i].icon}"></i><b>${s.title}</b><small>${s.short}</small>`;
        });
    }

    function selectStep(i) {
        const detail = document.getElementById('cycleDetail');
        const total = D.aquaCycle.length;
        cycle.active = i;
        cycle.nodes.forEach((n, k) => n.classList.toggle('active', k === i));
        const s = stepText(i);
        const next = stepText((i + 1) % total);
        detail.innerHTML = `
            <div class="cd-step">${t('aq.cycle.step')} ${i + 1} / ${total}</div>
            <div class="cd-icon"><i class="fas ${D.aquaCycle[i].icon}"></i></div>
            <h4>${s.title}</h4>
            <p class="cd-short">${s.short}</p>
            <p>${s.text}</p>
            <div class="cd-next"><i class="fas fa-arrow-right"></i> ${t('aq.cycle.next')}: <b>${next.title}</b></div>`;
        detail.classList.remove('cd-in');
        void detail.offsetWidth;
        detail.classList.add('cd-in');
    }

    function autoCycle() {
        clearInterval(cycle.timer);
        cycle.timer = setInterval(() => {
            if (app.currentPage === 'akvaponika-page') selectStep((cycle.active + 1) % D.aquaCycle.length);
        }, 5000);
    }

    // ---------------- Bitkilər ----------------
    function plantText(p) {
        return (I.data().plants || {})[p.id] || { name: p.id, family: '', type: '', rangeLabel: '', range: '' };
    }

    function buildPlants() {
        const grid = document.getElementById('plantGrid');
        if (!grid) return;
        grid.innerHTML = D.plants.map((p, i) => {
            const x = plantText(p);
            return `
            <article class="plant-card" data-i="${i}">
                <div class="plant-photo">
                    <img src="${p.images[0]}" alt="${x.name}" loading="lazy">
                    <img class="plant-photo-alt" src="${p.images[1]}" alt="${x.name} — ${t('plants.sign')}" loading="lazy">
                    <span class="plant-family">${x.family.split(' — ')[0]}</span>
                </div>
                <div class="plant-body">
                    <h3>${x.name}</h3>
                    <p class="latin">${p.latin}</p>
                    <dl>
                        <div><dt><i class="fas fa-sitemap"></i> ${t('plants.family')}</dt><dd>${x.family}</dd></div>
                        <div><dt><i class="fas fa-tree"></i> ${t('plants.type')}</dt><dd>${x.type}</dd></div>
                        <div><dt><i class="fas fa-earth-asia"></i> ${x.rangeLabel}</dt><dd>${x.range}</dd></div>
                    </dl>
                </div>
            </article>`;
        }).join('') + `
            <article class="plant-card plant-donor">
                <i class="fas fa-landmark"></i>
                <span>${t('plants.donor.label')}</span>
                <b>${t('plants.donor.name')}</b>
            </article>`;

        grid.querySelectorAll('.plant-card[data-i]').forEach(card => {
            card.addEventListener('click', () => {
                const p = D.plants[+card.dataset.i];
                const x = plantText(p);
                window.ecoLightbox.open([
                    { src: p.images[0], caption: `${x.name} (${p.latin})` },
                    { src: p.images[1], caption: `${x.name} — ${t('plants.sign')}` }
                ], 0);
            });
        });
    }

    // ---------------- Tədbirlər ----------------
    let selectedYear = '';

    function eventText(ev) {
        return (I.data().events || {})[ev.date] || { title: ev.date, text: '' };
    }

    function buildEvents() {
        const tl = document.getElementById('timeline');
        const filter = document.getElementById('yearFilter');
        if (!tl) return;
        const events = D.events.slice().sort((a, b) => a.date.localeCompare(b.date));
        const years = [...new Set(events.map(e => e.date.slice(0, 4)))];

        filter.innerHTML = [['', t('ev.all')], ...years.map(y => [y, y])].map(([val, label]) =>
            `<button class="year-btn${val === selectedYear ? ' active' : ''}" data-year="${val}">${label}</button>`).join('');

        let lastYear = null;
        tl.innerHTML = events.map((ev, i) => {
            const y = ev.date.slice(0, 4);
            const x = eventText(ev);
            const yearMark = y !== lastYear ? `<div class="tl-year" data-year="${y}"><span>${y}</span></div>` : '';
            lastYear = y;
            const imgs = ev.images.map(f => 'static/images/tedbirler/' + f);
            const more = imgs.length > 1 ? `<span class="tl-more"><i class="fas fa-images"></i> ${imgs.length}</span>` : '';
            return `${yearMark}
                <article class="tl-item" data-year="${y}">
                    <span class="tl-dot"></span>
                    <button class="tl-photo" data-i="${i}">
                        <img src="${imgs[0]}" alt="${x.title}" loading="lazy">${more}
                    </button>
                    <div class="tl-body">
                        <span class="tl-date"><i class="fas fa-calendar-day"></i> ${I.formatISODate(ev.date)}</span>
                        <h3>${x.title}</h3>
                        <p>${x.text}</p>
                    </div>
                </article>`;
        }).join('');

        tl.querySelectorAll('.tl-photo').forEach(b => b.addEventListener('click', () => {
            const ev = events[+b.dataset.i];
            const caption = `${I.formatISODate(ev.date)} · ${eventText(ev).title}`;
            window.ecoLightbox.open(ev.images.map(f => ({ src: 'static/images/tedbirler/' + f, caption })), 0);
        }));

        const applyFilter = () => tl.querySelectorAll('[data-year]').forEach(el => {
            el.style.display = !selectedYear || el.dataset.year === selectedYear ? '' : 'none';
        });
        filter.querySelectorAll('.year-btn').forEach(btn => btn.addEventListener('click', () => {
            selectedYear = btn.dataset.year;
            filter.querySelectorAll('.year-btn').forEach(b => b.classList.toggle('active', b === btn));
            applyFilter();
        }));
        applyFilter();
    }

    function init() {
        buildCycle();
        buildPlants();
        buildEvents();

        document.addEventListener('eco:langchange', () => {
            renderCycleText();
            selectStep(cycle.active);
            buildPlants();
            buildEvents();
        });
    }

    I.ready.then(init);
})();
