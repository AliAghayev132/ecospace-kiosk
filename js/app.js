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
        { id: 'ekomekan', icon: 'fa-leaf' },
        { id: 'akvaponika', icon: 'fa-fish' },
        { id: 'bioreaktor', icon: 'fa-flask' },
        { id: 'monitorinq', icon: 'fa-tower-broadcast', shortKey: 'nav.monitorinq.short' },
        { id: 'bitkiler', icon: 'fa-seedling' },
        { id: 'tedbirler', icon: 'fa-calendar-days' }
    ];
    window.ECO_SECTIONS = SECTIONS;

    const t = k => window.I18N.t(k);

    /** AZ / EN keçid düyməsi (header-lərdə) */
    function langSwitchHTML() {
        return `
            <div class="lang-switch" role="group" data-i18n-attr="aria-label:lang.switch" aria-label="${t('lang.switch')}">
                <button class="lang-btn" type="button" data-lang="az">AZ</button>
                <button class="lang-btn" type="button" data-lang="en">EN</button>
            </div>`;
    }
    window.ecoLangSwitchHTML = langSwitchHTML;

    function buildPageHeaders() {
        document.querySelectorAll('.page[data-section]').forEach(page => {
            const current = SECTIONS.find(s => s.id === page.dataset.section);
            const header = page.querySelector('.page-header');
            if (!current || !header) return;

            const tabs = SECTIONS.map(s => `
                <button class="sec-tab${s.id === current.id ? ' active' : ''}" onclick="showPage('${s.id}-page')"
                    aria-label="${t('nav.' + s.id)}">
                    <i class="fas ${s.icon}"></i><span>${t(s.shortKey || 'nav.' + s.id)}</span>
                </button>`).join('');

            header.innerHTML = `
                <button class="back-button" onclick="showPage('main-page')">
                    <i class="fas fa-arrow-left"></i> <span>${t('common.back')}</span>
                </button>
                <div class="page-title"><i class="fas ${current.icon}"></i><h2>${t('nav.' + current.id)}</h2></div>
                <nav class="sec-tabs" aria-label="${t('lang.switch')}">${tabs}</nav>
                ${langSwitchHTML()}`;
        });
        window.I18N.apply();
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

    // ---- Saat və tarix: "17:10" + "16 noyabr 2026-cı il" / "16 November 2026" ----
    function tickClock() {
        const now = new Date();
        const hh = String(now.getHours()).padStart(2, '0');
        const mm = String(now.getMinutes()).padStart(2, '0');
        const tEl = document.getElementById('clockTime');
        const dEl = document.getElementById('clockDate');
        if (tEl) tEl.textContent = `${hh}:${mm}`;
        if (dEl) dEl.textContent = window.I18N.formatDate(now);
    }

    function init() {
        const slot = document.getElementById('homeLangSwitch');
        if (slot) slot.innerHTML = langSwitchHTML();

        buildPageHeaders();
        setupKeyboard();
        tickClock();
        setInterval(tickClock, 10000);
        const y = document.getElementById('footer-year');
        if (y) y.textContent = new Date().getFullYear();

        document.addEventListener('eco:langchange', () => {
            buildPageHeaders();
            tickClock();
        });

        // Servis/test üçün: index.html#akvaponika birbaşa həmin bölməni açır
        const hash = location.hash.slice(1);
        if (hash && document.getElementById(hash + '-page')) {
            setTimeout(() => showPage(hash + '-page'), 0);
        }
    }

    window.showPage = showPage;
    window.I18N.ready.then(init);
})();
