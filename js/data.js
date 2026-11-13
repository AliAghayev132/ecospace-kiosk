/* ====================================
   Ekoməkan Kiosk - Məzmun (data)
   Mənbə: "Ekoməkan monitor menyu" sənədi və şəkillər arxivi.
   Mətni dəyişmək / yeni tədbir əlavə etmək üçün yalnız bu faylı redaktə edin.
   ==================================== */

window.ECO_DATA = {
    // Ana səhifədəki slayd-şou
    heroSlides: [
        { src: 'static/images/ekomekan/1.jpg', caption: 'Akvaponika pavilyonu' },
        { src: 'static/images/ekomekan/4.jpg', caption: 'Günəş panelləri' },
        { src: 'static/images/bioreaktor/2.png', caption: 'Mikroyosun bioreaktoru' },
        { src: 'static/images/akvaponika/12.jpg', caption: 'Akvaponik sistemdə yetişən bitkilər' },
        { src: 'static/images/ekomekan/3.jpg', caption: 'Ekoməkanın ərazisi' },
        { src: 'static/images/tedbirler/2024-11-14-4.jpg', caption: 'Açılış mərasimi · 14 Noyabr 2024' }
    ],

    ekomekanGallery: [
        { src: 'static/images/ekomekan/1.jpg', caption: 'Akvaponika pavilyonu' },
        { src: 'static/images/ekomekan/2.jpg', caption: 'Akvaponika pavilyonu' },
        { src: 'static/images/ekomekan/3.jpg', caption: 'Ekoməkanın ərazisi və bioreaktor' },
        { src: 'static/images/ekomekan/4.jpg', caption: 'Günəş panelləri' }
    ],

    akvaponikaGallery: [
        '01.jpg', '02.jpg', '03.jpg', '04.jpg', '05.jpg', '06.jpg', '07.jpg', '08.jpg', '09.jpg',
        '10.jpg', '11.jpg', '12.jpg', '13.jpg', '14.jpg', '15.jpg', '16.jpg', '17.png'
    ].map(f => ({ src: 'static/images/akvaponika/' + f, caption: 'Akvaponika' })),

    bioGallery: [
        { src: 'static/images/bioreaktor/1.jpg', caption: 'Mikroyosun bioreaktoru' },
        { src: 'static/images/bioreaktor/2.png', caption: 'Bioreaktor Ekoməkanın ərazisində' }
    ],

    // Akvaponik sistemdə su və qida maddələrinin dövranı
    aquaCycle: [
        {
            id: 'fish', icon: 'fa-fish', title: 'Balıq çəni',
            short: 'Balıq yemi → ammonyaklı tullantı',
            text: 'Balıq çənində karp, sazan kimi balıqlar artırılır. Balıqların təbii tullantıları ammonyak əmələ gətirir və bu, sistemin qida mənbəyidir.'
        },
        {
            id: 'mech', icon: 'fa-filter', title: 'Mexaniki filtr',
            short: 'Bərk tullantıların ayrılması',
            text: 'Çəndən gələn su əvvəlcə mexaniki filtrdən keçir və bərk tullantılar sudan ayrılır.'
        },
        {
            id: 'bio', icon: 'fa-bacteria', title: 'Biofiltr',
            short: 'NH₃/NH₄⁺ → NO₂⁻ → NO₃⁻',
            text: 'Biofiltrdəki faydalı bakteriyalar ammonyakı əvvəlcə nitritə, sonra bitkilərin mənimsəyə bildiyi nitratlara çevirir.'
        },
        {
            id: 'plant', icon: 'fa-seedling', title: 'Bitki zonası',
            short: 'Bitkilər nitrat və digər qidaları mənimsəyir',
            text: 'Bitkilər nitrat və digər qida maddələrini mənimsəyir. Beləliklə, kimyəvi gübrəyə ehtiyac olmadan sürətli və yüksək məhsuldar becərmə təmin olunur.'
        },
        {
            id: 'sump', icon: 'fa-arrows-rotate', title: 'Sump / Nasos',
            short: 'Təmizlənmiş su çənə qaytarılır',
            text: 'Bitkilərin qida maddələrindən istifadə etdiyi, təmizlənmiş su nasos vasitəsilə yenidən balıq çəninə qaytarılır.'
        }
    ],

    // Bitki örtüyü (lövhələrdəki məlumatlar)
    plants: [
        {
            name: 'Yapon birgözü',
            latin: 'Ligustrum japonicum ‘Texanum’',
            family: 'Oleaceae — Zeytunkimilər',
            type: 'Həmişəyaşıl, sıx yarpaqlı kol',
            rangeLabel: 'Növün təbii yayılması',
            range: 'Cənub-şərqi Çin, Yaponiya, Koreya, Nansei adaları və Tayvan',
            images: ['static/images/bitkiler/ligustrum-2.jpg', 'static/images/bitkiler/ligustrum-1.jpg']
        },
        {
            name: 'Avropa ərkivanı',
            latin: 'Cercis siliquastrum',
            family: 'Fabaceae — Paxlalılar',
            type: 'Yarpağını tökən kol və ya kiçik/orta ölçülü ağac',
            rangeLabel: 'Təbii yayılma',
            range: 'Aralıq dənizi hövzəsindən Qərbi Asiyaya, Fransadan Əfqanıstana qədər',
            images: ['static/images/bitkiler/cercis-2.jpg', 'static/images/bitkiler/cercis-1.jpg']
        },
        {
            name: 'Budaqlı danaya',
            latin: 'Danae racemosa',
            family: 'Asparagaceae — Qulançarkimilər',
            type: 'Həmişəyaşıl kol',
            rangeLabel: 'Təbii yayılma',
            range: 'Cənubi Türkiyə, Şimal-qərbi Suriya, Cənub-şərqi Zaqafqaziya və Şimali İran',
            images: ['static/images/bitkiler/danae-2.jpg', 'static/images/bitkiler/danae-1.jpg']
        },
        {
            name: 'Həmişəyaşıl başınağacı',
            latin: 'Viburnum tinus',
            family: 'Viburnaceae',
            type: 'Həmişəyaşıl kol və ya kiçik ağac',
            rangeLabel: 'Təbii yayılma',
            range: 'Aralıq dənizi regionu',
            images: ['static/images/bitkiler/viburnum-2.jpg', 'static/images/bitkiler/viburnum-1.jpg']
        },
        {
            name: 'Hirkan şümşadı',
            latin: 'Buxus hyrcanus',
            family: 'Buxaceae — Şümşadkimilər',
            type: 'Həmişəyaşıl, sıx budaqlanan kol və ya kiçik ağac',
            rangeLabel: 'Floristik əlaqə',
            range: 'Hirkan regionu ilə əlaqələndirilən şümşad forması',
            images: ['static/images/bitkiler/buxus-2.jpg', 'static/images/bitkiler/buxus-1.jpg']
        }
    ],
    plantsDonor: 'Azərbaycan Respublikası Ekologiya və Təbii Sərvətlər Nazirliyi',
    plantsDate: '07.11.2024',

    // Tədbirlər (xronoloji)
    events: [
        {
            date: '2024-11-14', label: '14 Noyabr 2024', title: 'Ekoməkanın açılış mərasimi',
            text: 'Eko-məkanda təşkil olunan açılış mərasimində Milli Məclis sədrinin müavinləri Ziyafət Əsgərov və Musa Qasımlı, MM-in komitə sədrləri Anar İsgəndərov, Arzu Nağıyev, Sadiq Qurbanov və Şahin İsmayılov, MM-in komitə sədrlərinin müavinləri Fariz İsmayılzadə və Jalə Əliyeva, kənd təsərrüfatı nazirinin müavini Elçin Zeynalov, AMEA-nın prezidenti akademik İsa Həbibbəyli və vitse-prezidenti akademik İradə Hüseynova, Yasamal Rayon İcra Hakimiyyətinin başçısı Elşad Həsənov, YAP Yasamal rayon təşkilatının sədri Bəxtiyar Nəbiyev, Serbiya, Cənubi Koreya, Nigeriya, İraq və digər ölkələrdən COP29 konfransında iştirak edən qonaqlar, "LU-MUN Holding", "Bayramli Group", "Azecolab" şirkətlərinin rəhbər və əməkdaşları, eləcə də müxtəlif qurumların, elmi-tədqiqat müəssisələrinin nümayəndələri, BDU-nun professor-müəllim heyəti, tələbələri və KİV təmsilçiləri iştirak ediblər.',
            images: ['2024-11-14-4.jpg', '2024-11-14-1.jpg', '2024-11-14-2.jpg', '2024-11-14-3.jpg']
        },
        {
            date: '2024-11-19', label: '19 Noyabr 2024', title: 'QS nümayəndələrinin səfəri',
            text: '"QS Quacquarelli Symonds" agentliyinin nümayəndələri Ben Sovter, Leigh Kamolins və Sergey Xristoliubov BDU-nun "Eko məkan" ərazisini ziyarət edərkən.',
            images: ['2024-11-19-1.jpg', '2024-11-19-2.jpg']
        },
        {
            date: '2024-12-05', label: '05 Dekabr 2024', title: 'İzmir Yüksək Texnologiyalar İnstitutunun rektoru',
            text: 'Bakı Dövlət Universitetinin (BDU) rektoru Elçin Babayev və Türkiyənin İzmir Yüksək Texnologiyalar İnstitutunun rektoru Yusuf Baran BDU-nun "Eko məkan" ərazisində.',
            images: ['2024-12-05.jpg']
        },
        {
            date: '2025-09-25', label: '25 Sentyabr 2025', title: 'Macarıstan nümayəndə heyəti',
            text: 'Macarıstanın mədəniyyət və innovasiya naziri Balaj Hankonun rəhbərlik etdiyi nümayəndə heyəti Bakı Dövlət Universitetinin (BDU) "Eko məkan" ərazisini ziyarət edərkən.',
            images: ['2025-09-25.jpg']
        },
        {
            date: '2025-09-29', label: '29 Sentyabr 2025', title: 'Çin Xalq Respublikası nümayəndə heyəti',
            text: 'Çin Xalq Respublikasının təhsil nazirinin müavini Du Jianfengin rəhbərlik etdiyi nümayəndə heyəti Bakı Dövlət Universitetinin (BDU) "Eko məkan" ərazisini ziyarət edərkən.',
            images: ['2025-09-29-1.jpg', '2025-09-29-2.jpg']
        },
        {
            date: '2025-12-18', label: '18 Dekabr 2025', title: '"Aqro məktəb" layihəsi',
            text: '"Aqro məktəb" layihəsi çərçivəsində "Azərbaycan Uşaqları" İB-nin Uşaq Sığınacağı Reinteqrasiya Mərkəzindən olan uşaqlar BDU-nun "Eko məkan"ında keçirilən ekskursiya və aqro-təlimdə.',
            images: ['2025-12-18.jpg']
        },
        {
            date: '2026-04-24', label: '24 Aprel 2026', title: 'Rumıniya nümayəndə heyəti',
            text: 'Rumıniya Respublikasının Azərbaycandakı fövqəladə və səlahiyyətli səfiri Vasile Soare və "Petre Andrei" Universitetinin rektoru Sorin Bokançanın rəhbərlik etdiyi nümayəndə heyəti Bakı Dövlət Universitetinin (BDU) "Eko məkan" ərazisini ziyarət edərkən.',
            images: ['2026-04-24.jpg']
        },
        {
            date: '2026-06-23', label: '23 İyun 2026', title: 'Məhkəmə Ekspertizası Mərkəzi ilə memorandum',
            text: 'Bakı Dövlət Universiteti (BDU) ilə Ədliyyə Nazirliyinin Məhkəmə Ekspertizası Mərkəzi arasında əməkdaşlıq memorandumunun imzalanması mərasimi çərçivəsində Mərkəzin rəisi Elşən Əlbəndov BDU-nun "Eko məkan"ında.',
            images: ['2026-06-23.jpg']
        }
    ],

    partners: [
        {
            name: 'LU-MUN Holding', icon: 'fa-building', monogram: 'LM',
            text: '“LU-MUN Holding” “Ekoməkan”ın yaradılmasında BDU ilə əməkdaşlıq edən özəl tərəfdaşlardan biridir. Şirkətin dəstəyi layihənin universitet və özəl sektor arasında əməkdaşlıq çərçivəsində həyata keçirilməsinə töhfə verib.'
        },
        {
            name: 'AZECOLAB', icon: 'fa-microscope', monogram: 'AE',
            text: '“Azecolab” “Ekoməkan”ın ərsəyə gəlməsinə dəstək verən tərəfdaş şirkətlərdən biridir. Şirkətin fəaliyyətinə hava, su və torpaq nümunələrinin laborator analizi və ekoloji sınaqlar daxildir.'
        },
        {
            name: 'Bayramli Group', icon: 'fa-flask', monogram: 'BG',
            text: '“Bayramli Group” BDU ilə birgə “Ekoməkan” layihəsini həyata keçirən özəl tərəfdaşdır. Şirkət elmi-tədqiqat və tibb laboratoriyaları üçün avadanlıq, reagent və sərf materiallarının təchizatı sahəsində fəaliyyət göstərir.'
        },
        {
            name: 'Azərbaycan Respublikasının Ekologiya və Təbii Sərvətlər Nazirliyi', icon: 'fa-landmark', monogram: 'ETSN',
            text: 'Nazirlik “Ekoməkan” layihəsinə xüsusi dəstək göstərib və ərazidə əkilməsi üçün nadir və endemik bitkilər təqdim edib. Bu dəstək məkanın biomüxtəlifliyin qorunması və ekoloji maarifləndirmə istiqamətlərini gücləndirir.'
        }
    ]
};
