/* ====================================
   Ekoməkan Kiosk - Qlobal vəziyyət, naviqasiya, saat
   (BDU kioskunun showPage() modelinə əsaslanır)
   ==================================== */

window.app = window.app || {
    currentPage: 'main-page',
    previousPage: null
};

(function () {
    'use strict';

    // Bölmələr: başlıqdakı sürətli keçid düymələri bu siyahıdan qurulur
    const SECTIONS = [
        { id: 'ekomekan', icon: 'fa-leaf', title: 'Ekoməkan' },
        { id: 'akvaponika', icon: 'fa-fish', title: 'Akvaponika' },
        { id: 'bioreaktor', icon: 'fa-flask', title: 'Bioreaktor' },
        { id: 'monitorinq', icon: 'fa-tower-broadcast', title: 'Monitorinq sistemləri', short: 'Monitorinq' },
        { id: 'bitkiler', icon: 'fa-seedling', title: 'Bitki örtüyü' },
        { id: 'tedbirler', icon: 'fa-calendar-days', title: 'Tədbirlər' },
        { id: 'terefdaslar', icon: 'fa-handshake', title: 'Tərəfdaşlar' }
    ];
    window.ECO_SECTIONS = SECTIONS;

    function buildPageHeaders() {
        document.querySelectorAll('.page[data-section]').forEach(page => {
            const current = SECTIONS.find(s => s.id === page.dataset.section);
            const header = page.querySelector('.page-header');
            if (!current || !header) return;

            const tabs = SECTIONS.map(s => `
                <button class="sec-tab${s.id === current.id ? ' active' : ''}" onclick="showPage('${s.id}-page')"
                    aria-label="${s.title}">
                    <i class="fas ${s.icon}"></i><span>${s.short || s.title}</span>
                </button>`).join('');

            header.innerHTML = `
                <button class="back-button" onclick="showPage('main-page')">
                    <i class="fas fa-arrow-left"></i> Ana səhifə
                </button>
                <div class="page-title"><i class="fas ${current.icon}"></i><h2>${current.title}</h2></div>
                <nav class="sec-tabs" aria-label="Bölmələr">${tabs}</nav>`;
        });
    }

    function showPage(pageId) {
        const target = document.getElementById(pageId);
        if (!target) return;

        document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
        target.classList.add('active');
        app.previousPage = app.currentPage;
        app.currentPage = pageId;
        window.scrollTo({ top: 0, behavior: 'instant' });

        document.dispatchEvent(new CustomEvent('eco:pagechange', { detail: { pageId } }));
    }

    function setupKeyboard() {
        document.addEventListener('keydown', e => {
            if (e.key !== 'Escape' && e.key !== 'Backspace') return;
            if (window.ecoLightbox && window.ecoLightbox.isOpen()) {
                window.ecoLightbox.close();
                return;
            }
            if (app.currentPage !== 'main-page') {
                if (e.key === 'Backspace') e.preventDefault();
                showPage('main-page');
            }
        });
    }

    // ---- Saat və tarix (Azərbaycan dilində) ----
    const MONTHS = ['Yanvar', 'Fevral', 'Mart', 'Aprel', 'May', 'İyun', 'İyul', 'Avqust', 'Sentyabr', 'Oktyabr', 'Noyabr', 'Dekabr'];
    const DAYS = ['Bazar', 'Bazar ertəsi', 'Çərşənbə axşamı', 'Çərşənbə', 'Cümə axşamı', 'Cümə', 'Şənbə'];

    function tickClock() {
        const now = new Date();
        const hh = String(now.getHours()).padStart(2, '0');
        const mm = String(now.getMinutes()).padStart(2, '0');
        const t = document.getElementById('clockTime');
        const d = document.getElementById('clockDate');
        if (t) t.textContent = `${hh}:${mm}`;
        if (d) d.textContent = `${DAYS[now.getDay()]}, ${now.getDate()} ${MONTHS[now.getMonth()]} ${now.getFullYear()}`;
    }

    function init() {
        buildPageHeaders();
        setupKeyboard();
        tickClock();
        setInterval(tickClock, 10000);
        const y = document.getElementById('footer-year');
        if (y) y.textContent = new Date().getFullYear();

        // Servis/test üçün: index.html#akvaponika birbaşa həmin bölməni açır
        const hash = location.hash.slice(1);
        if (hash && document.getElementById(hash + '-page')) {
            setTimeout(() => showPage(hash + '-page'), 0);
        }
    }

    window.showPage = showPage;

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
