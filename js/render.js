/* ====================================
   Ekoməkan Kiosk - data.js-dən dinamik bölmələrin qurulması
   (akvaponika dövranı, bitkilər, tədbirlər, tərəfdaşlar)
   ==================================== */

(function () {
    'use strict';
    const D = window.ECO_DATA;

    // ---------------- Akvaponika dövranı ----------------
    function buildCycle() {
        const root = document.getElementById('aquaCycle');
        const detail = document.getElementById('cycleDetail');
        if (!root) return;

        // Ellips üzərində mövqelər (viewBox 1000x560, mərkəz 500x280, rx 380, ry 210)
        const angles = [180, 252, 324, 36, 108];
        const steps = D.aquaCycle;
        steps.forEach((s, i) => {
            const a = angles[i] * Math.PI / 180;
            const x = (500 + 380 * Math.cos(a)) / 10;
            const y = (280 + 210 * Math.sin(a)) / 5.6;
            const b = document.createElement('button');
            b.className = 'cycle-node node-' + s.id;
            b.style.left = x + '%';
            b.style.top = y + '%';
            b.dataset.i = i;
            b.innerHTML = `<span class="node-num">${i + 1}</span><i class="fas ${s.icon}"></i><b>${s.title}</b><small>${s.short}</small>`;
            root.appendChild(b);
        });

        const nodes = root.querySelectorAll('.cycle-node');
        let active = 0, timer = null;

        function select(i) {
            active = i;
            nodes.forEach((n, k) => n.classList.toggle('active', k === i));
            const s = steps[i];
            const next = steps[(i + 1) % steps.length];
            detail.innerHTML = `
                <div class="cd-step">Mərhələ ${i + 1} / ${steps.length}</div>
                <div class="cd-icon"><i class="fas ${s.icon}"></i></div>
                <h4>${s.title}</h4>
                <p class="cd-short">${s.short}</p>
                <p>${s.text}</p>
                <div class="cd-next"><i class="fas fa-arrow-right"></i> Növbəti: <b>${next.title}</b></div>`;
            detail.classList.remove('cd-in');
            void detail.offsetWidth;
            detail.classList.add('cd-in');
        }
        function auto() {
            clearInterval(timer);
            timer = setInterval(() => {
                if (app.currentPage === 'akvaponika-page') select((active + 1) % steps.length);
            }, 5000);
        }
        nodes.forEach(n => n.addEventListener('click', () => { select(+n.dataset.i); auto(); }));
        document.addEventListener('eco:pagechange', e => {
            if (e.detail.pageId === 'akvaponika-page') { select(0); auto(); }
        });
        select(0);
        auto();
    }

    // ---------------- Bitkilər ----------------
    function buildPlants() {
        const grid = document.getElementById('plantGrid');
        if (!grid) return;
        grid.innerHTML = D.plants.map((p, i) => `
            <article class="plant-card" data-i="${i}">
                <div class="plant-photo">
                    <img src="${p.images[0]}" alt="${p.name}" loading="lazy">
                    <img class="plant-photo-alt" src="${p.images[1]}" alt="${p.name} — lövhə" loading="lazy">
                    <span class="plant-family">${p.family.split(' — ')[0]}</span>
                </div>
                <div class="plant-body">
                    <h3>${p.name}</h3>
                    <p class="latin">${p.latin}</p>
                    <dl>
                        <div><dt><i class="fas fa-sitemap"></i> Fəsilə</dt><dd>${p.family}</dd></div>
                        <div><dt><i class="fas fa-tree"></i> Bitki tipi</dt><dd>${p.type}</dd></div>
                        <div><dt><i class="fas fa-earth-asia"></i> ${p.rangeLabel}</dt><dd>${p.range}</dd></div>
                    </dl>
                    <div class="plant-foot"><i class="fas fa-calendar-check"></i> Əkilmə tarixi: ${D.plantsDate}</div>
                </div>
            </article>`).join('') + `
            <article class="plant-card plant-donor">
                <i class="fas fa-landmark"></i>
                <span>Təqdim edən</span>
                <b>${D.plantsDonor}</b>
                <span class="muted">Bütün bitkilər ${D.plantsDate} tarixində əkilib</span>
            </article>`;

        grid.querySelectorAll('.plant-card[data-i]').forEach(card => {
            card.addEventListener('click', () => {
                const p = D.plants[+card.dataset.i];
                window.ecoLightbox.open([
                    { src: p.images[0], caption: `${p.name} (${p.latin})` },
                    { src: p.images[1], caption: `${p.name} — məlumat lövhəsi` }
                ], 0);
            });
        });
    }

    // ---------------- Tədbirlər ----------------
    function buildEvents() {
        const tl = document.getElementById('timeline');
        const filter = document.getElementById('yearFilter');
        if (!tl) return;
        const events = D.events.slice().sort((a, b) => a.date.localeCompare(b.date));
        const years = [...new Set(events.map(e => e.date.slice(0, 4)))];

        filter.innerHTML = ['Hamısı', ...years].map((y, i) =>
            `<button class="year-btn${i === 0 ? ' active' : ''}" data-year="${i === 0 ? '' : y}">${y}</button>`).join('');

        let lastYear = null;
        tl.innerHTML = events.map((ev, i) => {
            const y = ev.date.slice(0, 4);
            const yearMark = y !== lastYear ? `<div class="tl-year" data-year="${y}"><span>${y}</span></div>` : '';
            lastYear = y;
            const imgs = ev.images.map(f => 'static/images/tedbirler/' + f);
            const more = imgs.length > 1 ? `<span class="tl-more"><i class="fas fa-images"></i> ${imgs.length}</span>` : '';
            return `${yearMark}
                <article class="tl-item" data-year="${y}">
                    <span class="tl-dot"></span>
                    <button class="tl-photo" data-i="${i}">
                        <img src="${imgs[0]}" alt="${ev.title}" loading="lazy">${more}
                    </button>
                    <div class="tl-body">
                        <span class="tl-date"><i class="fas fa-calendar-day"></i> ${ev.label}</span>
                        <h3>${ev.title}</h3>
                        <p>${ev.text}</p>
                    </div>
                </article>`;
        }).join('');

        tl.querySelectorAll('.tl-photo').forEach(b => b.addEventListener('click', () => {
            const ev = events[+b.dataset.i];
            window.ecoLightbox.open(ev.images.map(f => ({
                src: 'static/images/tedbirler/' + f, caption: `${ev.label} · ${ev.title}`
            })), 0);
        }));

        filter.querySelectorAll('.year-btn').forEach(btn => btn.addEventListener('click', () => {
            filter.querySelectorAll('.year-btn').forEach(b => b.classList.toggle('active', b === btn));
            const y = btn.dataset.year;
            tl.querySelectorAll('[data-year]').forEach(el => {
                el.style.display = !y || el.dataset.year === y ? '' : 'none';
            });
        }));
    }

    // ---------------- Tərəfdaşlar ----------------
    function buildPartners() {
        const grid = document.getElementById('partnerGrid');
        if (!grid) return;
        grid.innerHTML = D.partners.map(p => `
            <article class="partner-card">
                <div class="partner-mark"><i class="fas ${p.icon}"></i></div>
                <h3>${p.name}</h3>
                <p>${p.text}</p>
            </article>`).join('');
    }

    function init() {
        buildCycle();
        buildPlants();
        buildEvents();
        buildPartners();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
