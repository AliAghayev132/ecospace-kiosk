# Ekoməkan Kiosk

BDU "Eko Məkan" monitoru üçün toxunma ekranlı informasiya kiosku.
Arxitektura `bdu-kiosk` layihəsi ilə eynidir: framework yoxdur, saf HTML/CSS/JS, hər şey oflayn işləyir.

## Bölmələr
Ekoməkan · Akvaponika · Bioreaktor · Monitorinq sistemləri · Bitki örtüyü · Tədbirlər · Tərəfdaşlar

## İşə salmaq
- Onlayn: https://aliaghayev132.github.io/ecospace-kiosk/ (`main`-ə hər push-da GitHub Actions avtomatik yayımlayır)
- Windows (test): `node scripts/dev-server.js` → http://localhost:8000
- Linux kiosk: `python3 -m http.server 8000` — qurulum `bdu-kiosk/BDU-KIOSK-QURULUM.md` ilə eynidir.
- `fetch()` istifadə olunmur, ona görə `index.html` birbaşa (`file://`) da açılır.
- `index.html#akvaponika` kimi ünvan birbaşa həmin bölməni açır (servis/test üçün).

## Məzmunu dəyişmək
Bütün mətnlər, bitkilər, tədbirlər və tərəfdaşlar `js/data.js` faylındadır.
Yeni tədbir: şəkli `static/images/tedbirler/` qovluğuna qoyun və `events` siyahısına bir obyekt əlavə edin.

## Kiosk davranışı
- 2 dəqiqə toxunulmadıqda ana səhifəyə qayıdır (`js/idle-timer.js`)
- Sağ klik, zoom və developer tools bloklanıb, F11 tam ekran (`js/kiosk-security.js`)
- Esc / Backspace → əvvəlcə açıq şəkli bağlayır, sonra ana səhifəyə qayıdır
- Hədəf ekran 1920×1080; 1366×768 və portret ekranlarda da uyğunlaşır
