/* ====================================
   Ekoməkan Kiosk - Dil sistemi (AZ / EN)
   Tərcümələr: i18n/az.json, i18n/en.json
   HTML-də istifadə:
     data-i18n="key"            → textContent
     data-i18n-html="key"       → innerHTML (<b> kimi teqlər üçün)
     data-i18n-attr="attr:key"  → atribut (bir neçəsi ";" ilə)
   Seçilən dil localStorage-də saxlanılır.
   ==================================== */

(function () {
    'use strict';

    const LANGS = ['az', 'en'];
    const DEFAULT_LANG = 'az';
    const STORAGE_KEY = 'eco.lang';
    const dicts = {};

    function readStored() {
        // ?lang=en URL parametri saxlanmış seçimdən üstündür (link paylaşmaq / test üçün)
        const q = new URLSearchParams(location.search).get('lang');
        if (LANGS.includes(q)) {
            try { localStorage.setItem(STORAGE_KEY, q); } catch (e) { /* yox */ }
            return q;
        }
        try {
            const v = localStorage.getItem(STORAGE_KEY);
            return LANGS.includes(v) ? v : DEFAULT_LANG;
        } catch (e) {
            return DEFAULT_LANG;
        }
    }

    const I18N = {
        lang: readStored(),

        /** Cari dilin tam lüğəti (cycle, plants və s.) */
        data() {
            return dicts[this.lang] || dicts[DEFAULT_LANG] || {};
        },

        /** UI açarının tərcüməsi; tapılmasa AZ, sonra açarın özü */
        t(key) {
            const ui = (this.data().ui || {});
            if (key in ui) return ui[key];
            const az = (dicts[DEFAULT_LANG] && dicts[DEFAULT_LANG].ui) || {};
            return key in az ? az[key] : key;
        },

        /**
         * Tarix formatı
         *  az: "16 noyabr 2026-cı il"
         *  en: "16 November 2026"
         */
        formatDate(date) {
            const months = this.data().months || [];
            const d = date.getDate();
            const m = months[date.getMonth()] || '';
            const y = date.getFullYear();
            if (this.lang === 'az') return `${d} ${m} ${y}-${azOrdinalSuffix(y)} il`;
            return `${d} ${m} ${y}`;
        },

        /** "2024-11-14" → lokal tarix (saat qurşağı sürüşməsi olmadan) */
        formatISODate(iso) {
            const [y, mo, d] = iso.split('-').map(Number);
            return this.formatDate(new Date(y, mo - 1, d));
        },

        setLang(lang) {
            if (!LANGS.includes(lang)) lang = DEFAULT_LANG;
            const changed = lang !== this.lang;
            this.lang = lang;
            try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* kiosk: yaddaş olmaya bilər */ }
            applyStatic();
            if (changed) document.dispatchEvent(new CustomEvent('eco:langchange', { detail: { lang } }));
        },

        apply: () => applyStatic()
    };

    /**
     * Azərbaycan dilində sıra sayı şəkilçisi (-ci / -cı / -cu / -cü).
     * Ədədin oxunuşunda SON sözün son saitinə görə seçilir:
     *   1 bir, 2 iki, 5 beş, 7 yeddi, 8 səkkiz → -ci   | 6 altı → -cı
     *   3 üç, 4 dörd → -cü                              | 9 doqquz → -cu
     *   10 on → -cu, 20 iyirmi → -ci, 30 otuz → -cu, 40 qırx → -cı, 50 əlli → -ci,
     *   60 altmış → -cı, 70 yetmiş → -ci, 80 səksən → -ci, 90 doxsan → -cı
     *   100 yüz → -cü, 1000 min → -ci
     * Nümunə: 2026 → -cı, 2027 → -ci, 2029 → -cu, 2030 → -cu, 2024 → -cü
     */
    function azOrdinalSuffix(n) {
        const ONES = { 1: 'ci', 2: 'ci', 3: 'cü', 4: 'cü', 5: 'ci', 6: 'cı', 7: 'ci', 8: 'ci', 9: 'cu' };
        const TENS = { 1: 'cu', 2: 'ci', 3: 'cu', 4: 'cı', 5: 'ci', 6: 'cı', 7: 'ci', 8: 'ci', 9: 'cı' };
        n = Math.abs(n);
        if (n % 10) return ONES[n % 10];
        if (n % 100) return TENS[(n % 100) / 10];
        if (n % 1000) return 'cü';   // yüz
        return 'ci';                 // min
    }
    I18N.azOrdinalSuffix = azOrdinalSuffix;

    function applyStatic() {
        document.documentElement.lang = I18N.lang;
        document.documentElement.dataset.lang = I18N.lang;
        document.title = I18N.t('meta.title');

        document.querySelectorAll('[data-i18n]').forEach(el => {
            el.textContent = I18N.t(el.dataset.i18n);
        });
        document.querySelectorAll('[data-i18n-html]').forEach(el => {
            el.innerHTML = I18N.t(el.dataset.i18nHtml);
        });
        document.querySelectorAll('[data-i18n-attr]').forEach(el => {
            el.dataset.i18nAttr.split(';').forEach(pair => {
                const [attr, key] = pair.split(':').map(s => s.trim());
                if (attr && key) el.setAttribute(attr, I18N.t(key));
            });
        });
        document.querySelectorAll('.lang-btn').forEach(b => {
            const on = b.dataset.lang === I18N.lang;
            b.classList.toggle('active', on);
            b.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
    }

    // Dil düymələri (header-lərdə dinamik yaradıldığı üçün delegasiya ilə)
    document.addEventListener('click', e => {
        const b = e.target.closest('.lang-btn');
        if (b) I18N.setLang(b.dataset.lang);
    });

    I18N.ready = Promise.all(LANGS.map(l =>
        fetch(`i18n/${l}.json`, { cache: 'no-cache' })
            .then(r => {
                if (!r.ok) throw new Error(`i18n/${l}.json: HTTP ${r.status}`);
                return r.json();
            })
            .then(json => { dicts[l] = json; })
    )).then(() => {
        I18N.loaded = true; // index.html-dəki yoxlayıcı (watchdog) bunu izləyir
        applyStatic();
    }).catch(err => {
        // İnternet kəsilibsə və ya file:// ilə açılıbsa. Yoxlayıcı səhifəni sonra yenidən yükləyəcək.
        I18N.loaded = false;
        console.error('Tərcümələr yüklənmədi:', err);
    });

    window.I18N = I18N;
})();
