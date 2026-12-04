# Ekoməkan Kiosk

BDU "Eko Məkan" monitoru üçün toxunma ekranlı informasiya kiosku (AZ / EN).
Arxitektura `bdu-kiosk` layihəsi ilə eynidir: framework yoxdur, saf HTML/CSS/JS, hər şey oflayn işləyir.

## Bölmələr
Ekoməkan · Akvaponika · Bioreaktor · Monitorinq sistemləri · Bitki örtüyü · Tədbirlər

## İşə salmaq
- Onlayn: https://aliaghayev132.github.io/ecospace-kiosk/ (`main`-ə hər push-da GitHub Actions avtomatik yayımlayır)
- Windows (test): `node scripts/dev-server.js` → http://localhost:8000
- Linux kiosk: `python3 -m http.server 8000` — qurulum `bdu-kiosk/BDU-KIOSK-QURULUM.md` ilə eynidir.
- Tərcümələr `fetch()` ilə yükləndiyi üçün sayt **HTTP server** üzərindən açılmalıdır (`file://` ilə mətnlər yüklənmir).
- `index.html#akvaponika` kimi ünvan birbaşa həmin bölməni açır (servis/test üçün).

## Məzmunu dəyişmək
- **Mətnlər (hər iki dil):** `i18n/az.json` və `i18n/en.json`. Hər iki faylda açarlar eyni olmalıdır.
- **Şəkillər, bitki/tədbir siyahısı:** `js/data.js`.
- Yeni tədbir: şəkli `static/images/tedbirler/` qovluğuna qoyun, `js/data.js` → `events` siyahısına
  `{ date: 'YYYY-MM-DD', images: [...] }` əlavə edin, sonra hər iki JSON-da `events` altına
  həmin tarixlə `title` və `text` yazın. Tarix etiketi dilə görə avtomatik formatlanır
  (`14 noyabr 2024-cü il` / `14 November 2024`).

## Kiosk davranışı
- AZ / EN keçidi header-dədir; seçim `localStorage`-də saxlanılır
- 2 dəqiqə toxunulmadıqda ana səhifəyə və Azərbaycan dilinə qayıdır (`js/idle-timer.js`)
- Sağ klik, zoom və developer tools bloklanıb, F11 tam ekran (`js/kiosk-security.js`)
- Esc / Backspace → əvvəlcə açıq şəkli bağlayır, sonra ana səhifəyə qayıdır
- Hədəf ekran 1920×1080; 1366×768, portret və telefon ekranlarında da uyğunlaşır
