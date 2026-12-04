/* ====================================
   Ekoməkan Kiosk - Struktur məlumatlar (şəkillər, identifikatorlar)
   Bütün MƏTNLƏR i18n/az.json və i18n/en.json fayllarındadır.
   "cap" — şəkil alt yazısının i18n açarı.
   ==================================== */

window.ECO_DATA = {
    // Ana səhifədəki slayd-şou
    heroSlides: [
        { src: 'static/images/ekomekan/1.jpg', cap: 'gal.pavilion' },
        { src: 'static/images/ekomekan/4.jpg', cap: 'gal.solar' },
        { src: 'static/images/bioreaktor/2.png', cap: 'gal.bioreactor' },
        { src: 'static/images/akvaponika/12.jpg', cap: 'gal.aqPlants' },
        { src: 'static/images/ekomekan/3.jpg', cap: 'gal.area' },
        { src: 'static/images/tedbirler/2024-11-14-4.jpg', cap: 'gal.opening' }
    ],

    ekomekanGallery: [
        { src: 'static/images/ekomekan/1.jpg', cap: 'gal.pavilion' },
        { src: 'static/images/ekomekan/2.jpg', cap: 'gal.pavilion' },
        { src: 'static/images/ekomekan/3.jpg', cap: 'gal.areaBio' },
        { src: 'static/images/ekomekan/4.jpg', cap: 'gal.solar' }
    ],

    bioGallery: [
        { src: 'static/images/bioreaktor/1.jpg', cap: 'gal.bioreactor' },
        { src: 'static/images/bioreaktor/2.png', cap: 'gal.bioreactorSite' }
    ],

    akvaponikaGallery: [
        '01.jpg', '02.jpg', '03.jpg', '04.jpg', '05.jpg', '06.jpg', '07.jpg', '08.jpg', '09.jpg',
        '10.jpg', '11.jpg', '12.jpg', '13.jpg', '14.jpg', '15.jpg', '16.jpg', '17.png'
    ].map(f => ({ src: 'static/images/akvaponika/' + f, cap: 'gal.aquaponics' })),

    // Akvaponika dövranı (mətnlər: i18n → cycle.<id>)
    aquaCycle: [
        { id: 'fish', icon: 'fa-fish' },
        { id: 'mech', icon: 'fa-filter' },
        { id: 'bio', icon: 'fa-bacteria' },
        { id: 'plant', icon: 'fa-seedling' },
        { id: 'sump', icon: 'fa-arrows-rotate' }
    ],

    // Bitki örtüyü (mətnlər: i18n → plants.<id>). Latın adı hər iki dildə eynidir.
    plants: [
        {
            id: 'ligustrum', latin: 'Ligustrum japonicum ‘Texanum’',
            images: ['static/images/bitkiler/ligustrum-2.jpg', 'static/images/bitkiler/ligustrum-1.jpg']
        },
        {
            id: 'cercis', latin: 'Cercis siliquastrum',
            images: ['static/images/bitkiler/cercis-2.jpg', 'static/images/bitkiler/cercis-1.jpg']
        },
        {
            id: 'danae', latin: 'Danae racemosa',
            images: ['static/images/bitkiler/danae-2.jpg', 'static/images/bitkiler/danae-1.jpg']
        },
        {
            id: 'viburnum', latin: 'Viburnum tinus',
            images: ['static/images/bitkiler/viburnum-2.jpg', 'static/images/bitkiler/viburnum-1.jpg']
        },
        {
            id: 'buxus', latin: 'Buxus hyrcanus',
            images: ['static/images/bitkiler/buxus-2.jpg', 'static/images/bitkiler/buxus-1.jpg']
        }
    ],

    // Tədbirlər (mətnlər: i18n → events.<date>). Tarix etiketi dilə görə avtomatik formatlanır.
    events: [
        { date: '2024-11-14', images: ['2024-11-14-4.jpg', '2024-11-14-1.jpg', '2024-11-14-2.jpg', '2024-11-14-3.jpg'] },
        { date: '2024-11-19', images: ['2024-11-19-1.jpg', '2024-11-19-2.jpg'] },
        { date: '2024-12-05', images: ['2024-12-05.jpg'] },
        { date: '2025-09-25', images: ['2025-09-25.jpg'] },
        { date: '2025-09-29', images: ['2025-09-29-1.jpg', '2025-09-29-2.jpg'] },
        { date: '2025-12-18', images: ['2025-12-18.jpg'] },
        { date: '2026-04-24', images: ['2026-04-24.jpg'] },
        { date: '2026-06-23', images: ['2026-06-23.jpg'] }
    ]
};
