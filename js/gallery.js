/* ====================================
   Ekoməkan Kiosk - Lightbox, karusel, ana səhifə slayd-şousu
   Toxunma (swipe) və klaviatura dəstəyi ilə
   ==================================== */

(function () {
    'use strict';

    const t = k => window.I18N.t(k);
    // { src, cap } → { src, caption } (alt yazı cari dildə)
    const resolve = list => list.map(it => ({ src: it.src, caption: it.caption || (it.cap ? t(it.cap) : '') }));

    // Sadə swipe detektoru
    function onSwipe(el, cb) {
        let x0 = null, y0 = null;
        el.addEventListener('touchstart', e => {
            x0 = e.touches[0].clientX; y0 = e.touches[0].clientY;
        }, { passive: true });
        el.addEventListener('touchend', e => {
            if (x0 === null) return;
            const dx = e.changedTouches[0].clientX - x0;
            const dy = e.changedTouches[0].clientY - y0;
            if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) cb(dx < 0 ? 1 : -1);
            x0 = null;
        }, { passive: true });
    }

    // ---------------- Lightbox ----------------
    const lightbox = (function () {
        let items = [], index = 0;
        const el = document.getElementById('lightbox');
        const img = document.getElementById('lbImg');
        const cap = document.getElementById('lbCaption');
        const count = document.getElementById('lbCount');

        function render() {
            const it = items[index];
            img.classList.remove('lb-in');
            void img.offsetWidth; // animasiyanı yenidən başlat
            img.src = it.src;
            img.alt = it.caption || '';
            img.classList.add('lb-in');
            cap.textContent = it.caption || '';
            count.textContent = items.length > 1 ? `${index + 1} / ${items.length}` : '';
            el.classList.toggle('single', items.length < 2);
        }
        function open(list, start) {
            items = resolve(list); index = start || 0;
            render();
            el.classList.add('open');
            el.setAttribute('aria-hidden', 'false');
        }
        function close() {
            el.classList.remove('open');
            el.setAttribute('aria-hidden', 'true');
        }
        function step(d) {
            if (items.length < 2) return;
            index = (index + d + items.length) % items.length;
            render();
        }

        document.getElementById('lbClose').addEventListener('click', close);
        document.getElementById('lbPrev').addEventListener('click', () => step(-1));
        document.getElementById('lbNext').addEventListener('click', () => step(1));
        el.addEventListener('click', e => { if (e.target === el) close(); });
        onSwipe(el, step);
        document.addEventListener('keydown', e => {
            if (!el.classList.contains('open')) return;
            if (e.key === 'ArrowLeft') step(-1);
            if (e.key === 'ArrowRight') step(1);
        });

        return { open, close, isOpen: () => el.classList.contains('open') };
    })();
    window.ecoLightbox = lightbox;

    // Tək şəkil üçün: data-lightbox-src (+ data-cap = i18n açarı) olan istənilən element
    document.addEventListener('click', e => {
        const el = e.target.closest('[data-lightbox-src]');
        if (el) lightbox.open([{ src: el.dataset.lightboxSrc, caption: el.dataset.caption, cap: el.dataset.cap || '' }], 0);
    });

    // ---------------- Karusel (əsas şəkil + miniatürlər) ----------------
    function buildCarousel(root, items) {
        root.innerHTML = `
            <div class="carousel-stage">
                ${items.map((it, i) => `<img class="carousel-slide${i === 0 ? ' active' : ''}" src="${it.src}" alt="" loading="lazy">`).join('')}
                <button class="carousel-btn prev" data-i18n-attr="aria-label:common.prev"><i class="fas fa-chevron-left"></i></button>
                <button class="carousel-btn next" data-i18n-attr="aria-label:common.next"><i class="fas fa-chevron-right"></i></button>
                <button class="carousel-zoom" data-i18n-attr="aria-label:common.zoom"><i class="fas fa-expand"></i></button>
                <span class="carousel-count"></span>
            </div>
            <div class="carousel-thumbs">
                ${items.map((it, i) => `<button class="thumb${i === 0 ? ' active' : ''}" data-i="${i}"><img src="${it.src}" alt="" loading="lazy"></button>`).join('')}
            </div>`;

        const slides = root.querySelectorAll('.carousel-slide');
        const thumbs = root.querySelectorAll('.thumb');
        const counter = root.querySelector('.carousel-count');
        let index = 0, timer = null;

        function go(i) {
            index = (i + items.length) % items.length;
            slides.forEach((s, k) => s.classList.toggle('active', k === index));
            thumbs.forEach((th, k) => th.classList.toggle('active', k === index));
            counter.textContent = `${index + 1} / ${items.length}`;
            const th = thumbs[index];
            const strip = th.parentElement;
            strip.scrollTo({ left: th.offsetLeft - strip.clientWidth / 2 + th.clientWidth / 2, behavior: 'smooth' });
        }
        function restart() {
            clearInterval(timer);
            timer = setInterval(() => {
                if (root.offsetParent !== null && !lightbox.isOpen()) go(index + 1);
            }, 5000);
        }

        root.querySelector('.prev').addEventListener('click', () => { go(index - 1); restart(); });
        root.querySelector('.next').addEventListener('click', () => { go(index + 1); restart(); });
        root.querySelector('.carousel-zoom').addEventListener('click', () => lightbox.open(items, index));
        root.querySelector('.carousel-stage').addEventListener('click', e => {
            if (e.target.classList.contains('carousel-slide')) lightbox.open(items, index);
        });
        thumbs.forEach(th => th.addEventListener('click', () => { go(+th.dataset.i); restart(); }));
        onSwipe(root.querySelector('.carousel-stage'), d => { go(index + d); restart(); });

        go(0);
        restart();
    }

    // ---------------- Şəkil şəbəkəsi (grid) ----------------
    function buildGrid(root, items) {
        root.innerHTML = items.map((it, i) => `
            <button class="grid-photo" data-i="${i}">
                <img src="${it.src}" alt="" loading="lazy">
                <span class="zoom-hint"><i class="fas fa-expand"></i></span>
            </button>`).join('');
        root.querySelectorAll('.grid-photo').forEach(b =>
            b.addEventListener('click', () => lightbox.open(items, +b.dataset.i)));
    }

    // ---------------- Ana səhifə slayd-şousu ----------------
    function buildHero() {
        const wrap = document.getElementById('heroSlides');
        const dotsWrap = document.getElementById('heroDots');
        const caption = document.getElementById('heroCaption');
        if (!wrap) return;
        const slides = ECO_DATA.heroSlides;
        wrap.innerHTML = slides.map((s, i) =>
            `<div class="hero-slide${i === 0 ? ' active' : ''}" style="background-image:url('${s.src}')"></div>`).join('');
        dotsWrap.innerHTML = slides.map((_, i) => `<span class="${i === 0 ? 'active' : ''}"></span>`).join('');
        const els = wrap.querySelectorAll('.hero-slide');
        const dots = dotsWrap.querySelectorAll('span');
        let i = 0;
        function show(n) {
            i = (n + slides.length) % slides.length;
            els.forEach((e, k) => e.classList.toggle('active', k === i));
            dots.forEach((d, k) => d.classList.toggle('active', k === i));
            caption.textContent = t(slides[i].cap);
        }
        show(0);
        setInterval(() => { if (app.currentPage === 'main-page') show(i + 1); }, 6000);
        document.addEventListener('eco:langchange', () => { caption.textContent = t(slides[i].cap); });
    }

    function init() {
        document.querySelectorAll('[data-carousel]').forEach(el => {
            const items = ECO_DATA[el.dataset.carousel];
            if (items) buildCarousel(el, items);
        });
        document.querySelectorAll('[data-gallery]').forEach(el => {
            const items = ECO_DATA[el.dataset.gallery];
            if (items) buildGrid(el, items);
        });
        buildHero();
        window.I18N.apply();
    }

    window.ecoGallery = { buildCarousel, buildGrid };
    window.I18N.ready.then(init);
})();
