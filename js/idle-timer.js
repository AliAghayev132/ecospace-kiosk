/* ====================================
   Ekoməkan Kiosk - Hərəkətsizlik taymeri
   2 dəqiqə toxunulmadıqda lightbox bağlanır və ana səhifəyə qayıdılır.
   ==================================== */

(function () {
    'use strict';
    const IDLE_TIMEOUT = 120000; // 2 dəqiqə
    let idleTimer;

    function goHome() {
        if (window.ecoLightbox && window.ecoLightbox.isOpen()) window.ecoLightbox.close();
        if (typeof window.showPage === 'function' && app.currentPage !== 'main-page') {
            window.showPage('main-page');
        }
    }

    function resetTimer() {
        clearTimeout(idleTimer);
        idleTimer = setTimeout(goHome, IDLE_TIMEOUT);
    }

    ['mousedown', 'mousemove', 'keydown', 'scroll', 'touchstart', 'click', 'wheel'].forEach(evt =>
        document.addEventListener(evt, resetTimer, { passive: true }));

    document.addEventListener('visibilitychange', () => { if (!document.hidden) resetTimer(); });
    resetTimer();
})();
