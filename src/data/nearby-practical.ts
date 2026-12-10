import type { Locale } from '@/i18n/routing';

type Translation = Record<Locale, string>;

function t(zh: string, en: string, pl: string, ru: string, de: string): Translation {
  return { zh, en, pl, ru, de };
}

export const travelLabels = {
  introduction: t('探索景点', 'Explore the site', 'Odkryj miejsce', 'Знакомство с местом', 'Den Ort entdecken'),
  highlights: t('景区特色', 'Highlights', 'Co warto zobaczyć', 'Главные особенности', 'Sehenswertes'),
  basics: t('基础信息', 'Essential information', 'Najważniejsze informacje', 'Основная информация', 'Praktische Angaben'),
  type: t('景点类型', 'Type of attraction', 'Rodzaj atrakcji', 'Тип достопримечательности', 'Art des Ausflugsziels'),
  tickets: t('门票与费用', 'Tickets and admission', 'Bilety i ceny', 'Билеты и вход', 'Tickets und Eintritt'),
  transport: t('交通方式', 'Getting there', 'Dojazd', 'Как добраться', 'Anreise'),
  notice: t('游览须知', 'Before you go', 'Przed wizytą', 'Перед посещением', 'Vor dem Besuch'),
  stay: t('住宿建议', 'Where to stay', 'Gdzie nocować', 'Где остановиться', 'Wo übernachten'),
  reviews: t('查看 Google 地图评分与游客评价', 'See Google Maps ratings and visitor reviews', 'Sprawdź oceny i opinie w Mapach Google', 'Оценки и отзывы в Google Картах', 'Bewertungen auf Google Maps ansehen'),
  adult: t('普通票', 'Standard', 'Bilet normalny', 'Полный билет', 'Regulär'),
  reduced: t('优惠票', 'Reduced', 'Bilet ulgowy', 'Льготный билет', 'Ermäßigt'),
  reference: t('查看景点资料', 'Read about this site', 'Przeczytaj o tym miejscu', 'Подробнее о месте', 'Informationen zum Ort'),
  source: t('查看当日安排', 'Check the day’s schedule', 'Sprawdź informacje na dany dzień', 'Проверить расписание на день посещения', 'Tagesaktuelle Angaben prüfen'),
  bookingQuestion: t('怎样安排入场和买票？', 'How should I plan entry and tickets?', 'Jak zaplanować wejście i zakup biletu?', 'Как спланировать вход и покупку билета?', 'Wie plane ich Einlass und Ticketkauf?'),
  noticeQuestion: t('到现场有什么需要注意？', 'What should I keep in mind on site?', 'Na co uważać na miejscu?', 'Что учесть на месте?', 'Was sollte ich vor Ort beachten?'),
  location: t('波兰克拉科夫', 'Kraków, Poland', 'Kraków, Polska', 'Краков, Польша', 'Krakau, Polen'),
};

const publicSpace = t('公共户外空间，步行经过无需预约。', 'An outdoor public space with no reservation required to walk through.', 'Ogólnodostępna przestrzeń zewnętrzna. Przejście nie wymaga rezerwacji.', 'Общественное пространство под открытым небом. Для прохода запись не нужна.', 'Öffentlicher Außenraum. Für den Durchgang ist keine Reservierung nötig.');
const free = t('公共区域免费通行。', 'Public areas are free to access.', 'Wstęp do przestrzeni publicznej jest bezpłatny.', 'Вход в общественные зоны бесплатный.', 'Der öffentliche Bereich ist frei zugänglich.');
const timed = t('按场馆当日开放时段入场。', 'Plan your visit around the venue’s published hours.', 'Zaplanuj wejście zgodnie z godzinami obiektu.', 'Планируйте визит по расписанию площадки.', 'Plane den Besuch nach den veröffentlichten Öffnungszeiten.');
const seasonal = t('参观时段随季节调整，以城堡当日场次为准。', 'The castle publishes seasonal entry times for this stop.', 'Godziny wejścia zależą od sezonowego harmonogramu zamku.', 'Время входа зависит от сезонного расписания замка.', 'Die Einlasszeiten richten sich nach dem saisonalen Burgprogramm.');
const ticketed = t('室内参观按展览或参观路线购票。', 'Buy an admission ticket for the exhibition or tour you want to visit.', 'Kup bilet na wybraną wystawę lub trasę.', 'Купите билет на выбранную выставку или маршрут.', 'Kaufe eine Eintrittskarte für die gewünschte Ausstellung oder Route.');
const separate = t('室内参观与街景步行分开安排，开放日按场馆公告入内。', 'Plan the street-side stop separately from an interior visit and use the venue’s posted entry arrangements.', 'Spacer przed obiektem zaplanuj osobno, a wejście do wnętrza zgodnie z ogłoszeniem obiektu.', 'Спланируйте осмотр с улицы отдельно, а вход — по объявлению площадки.', 'Plane die Außenansicht getrennt vom Innenbesuch und beachte den Aushang zum Einlass.');
const daily = t('每天', 'Daily', 'Codziennie', 'Ежедневно', 'Täglich');
const tueSun = t('周二至周日', 'Tue–Sun', 'Wt.–niedz.', 'Вт.–вс.', 'Di.–So.');
const wedSun = t('周三至周日', 'Wed–Sun', 'Śr.–niedz.', 'Ср.–вс.', 'Mi.–So.');
const mon = t('周一', 'Mon', 'Pon.', 'Пн.', 'Mo.');

function period(days: Translation, time: string): Translation {
  const withTime = (locale: Locale) => `${days[locale]} ${time}`;
  return t(withTime('zh'), withTime('en'), withTime('pl'), withTime('ru'), withTime('de'));
}

type Kind = 'park' | 'square' | 'bridge' | 'church' | 'synagogue' | 'museum' | 'memorial' | 'cemetery' | 'quarry' | 'fort' | 'castle' | 'tower' | 'market' | 'theatre' | 'landmark' | 'garden' | 'meadow' | 'mound';
const exteriorDuringClosure = t('当前可从街上参观外观。馆内重新开放时间请查看场馆公告。', 'View the exterior from the street while rooms are closed. See the museum for reopening updates.', 'W trakcie zamknięcia obejrzyj budynek z ulicy. Termin ponownego otwarcia poda muzeum.', 'Пока залы закрыты, осмотрите здание с улицы. Дату открытия объявит музей.', 'Während der Schließung ist der Außenbau von der Straße zu sehen. Das Museum informiert über die Wiedereröffnung.');
const outsideOrTicket = t('公共区域免费参观，收费展区另行购票。', 'Public areas are free. Buy a separate ticket for paid exhibition areas.', 'Strefy publiczne są bezpłatne. Na płatną ekspozycję kup osobny bilet.', 'Вход в общедоступные зоны свободный. На платную выставку нужен отдельный билет.', 'Öffentliche Bereiche sind frei zugänglich. Für kostenpflichtige Ausstellungen ist ein eigenes Ticket nötig.');
const performance = t('演出场次与票价见剧院节目表。', 'See the theatre programme for performance times and prices.', 'Godziny spektakli i ceny podaje repertuar teatru.', 'Время спектаклей и цены смотрите в афише театра.', 'Spielzeiten und Preise stehen im Theaterprogramm.');

const kinds: Record<Kind, Translation> = {
  mound: t('纪念土丘', 'Memorial mound', 'Kopiec pamiątkowy', 'Мемориальный курган', 'Gedenkhügel'),
  tower: t('历史塔楼', 'Historic tower', 'Zabytkowa wieża', 'Историческая башня', 'Historischer Turm'),
  market: t('历史市场建筑', 'Historic market hall', 'Zabytkowa hala targowa', 'Исторические торговые ряды', 'Historische Markthalle'),
  theatre: t('历史剧院', 'Historic theatre', 'Zabytkowy teatr', 'Исторический театр', 'Historisches Theater'),
  landmark: t('历史建筑', 'Historic building', 'Zabytkowy budynek', 'Историческое здание', 'Historisches Gebäude'),
  garden: t('植物园', 'Botanical garden', 'Ogród botaniczny', 'Ботанический сад', 'Botanischer Garten'),
  meadow: t('城市草地', 'Urban meadow', 'Łąka miejska', 'Городской луг', 'Stadtwiese'),
  park: t('历史公园', 'Historic park', 'Park historyczny', 'Исторический парк', 'Historischer Park'),
  square: t('城市广场', 'City square', 'Plac miejski', 'Городская площадь', 'Stadtplatz'),
  bridge: t('维斯瓦河桥梁', 'Vistula bridge', 'Most nad Wisłą', 'Мост через Вислу', 'Weichselbrücke'),
  church: t('宗教建筑', 'Church', 'Kościół', 'Храм', 'Kirche'),
  synagogue: t('犹太会堂', 'Synagogue', 'Synagoga', 'Синагога', 'Synagoge'),
  museum: t('博物馆与展览', 'Museum and exhibitions', 'Muzeum i wystawy', 'Музей и выставки', 'Museum und Ausstellungen'),
  memorial: t('历史纪念地', 'Historic memorial', 'Miejsce pamięci', 'Исторический мемориал', 'Historische Gedenkstätte'),
  cemetery: t('历史墓园', 'Historic cemetery', 'Cmentarz zabytkowy', 'Историческое кладбище', 'Historischer Friedhof'),
  quarry: t('采石场遗址', 'Former quarry', 'Dawny kamieniołom', 'Бывший карьер', 'Ehemaliger Steinbruch'),
  fort: t('防御工事', 'Fortification', 'Fortyfikacja', 'Укрепление', 'Befestigungsanlage'),
  castle: t('瓦维尔山古迹', 'Historic site on Wawel Hill', 'Zabytek na Wawelu', 'Достопримечательность Вавеля', 'Historischer Ort auf dem Wawel'),
};

const worship = t('礼拜期间请保持安静，把室内参观安排在礼仪时段之外。', 'Keep voices low and plan sightseeing outside services.', 'Zachowaj ciszę i zwiedzaj poza nabożeństwami.', 'Соблюдайте тишину и планируйте осмотр вне богослужений.', 'Verhalte dich leise und plane die Besichtigung außerhalb der Gottesdienste.');
const grave = t('沿墓园主径步行，给祭扫者留出空间。', 'Use the main paths and give people visiting graves room and privacy.', 'Korzystaj z głównych alejek i szanuj prywatność odwiedzających groby.', 'Идите по главным аллеям и уважайте покой посетителей могил.', 'Bleib auf den Hauptwegen und respektiere die Privatsphäre der Menschen an den Gräbern.');
const street = t('拍照或看地图时先退到边缘，给行人留出通道。', 'Step to the side before taking photos or checking your map.', 'Przed robieniem zdjęć lub sprawdzaniem mapy zejdź na bok.', 'Перед съёмкой или просмотром карты отойдите в сторону.', 'Tritt vor dem Fotografieren oder dem Blick auf die Karte zur Seite.');
const gallery = t('进馆先看检票入口、末次入场和拍摄标识。', 'On arrival, locate the ticket entrance and look for last-entry and photography signs.', 'Po przyjściu znajdź wejście biletowane i sprawdź godzinę ostatniego wejścia oraz zasady fotografowania.', 'На месте найдите вход по билетам и проверьте время последнего входа и правила съёмки.', 'Suche vor Ort den Ticketeingang und prüfe Hinweise zum letzten Einlass und zum Fotografieren.');
const fenced = t('从克拉库斯丘公共步道远望，沿标识步道行走。', 'View the quarry from public paths on Krakus Mound and follow marked access routes.', 'Oglądaj kamieniołom z publicznych ścieżek kopca Krakusa i korzystaj z oznaczonych dojść.', 'Осматривайте карьер с общественных троп кургана Крака и следуйте указателям.', 'Betrachte den Steinbruch von öffentlichen Wegen am Krakus-Hügel und folge den markierten Zugängen.');
const defaults: Record<Kind, [Translation, Translation, Translation]> = {
  mound: [timed, ticketed, gallery],
  tower: [timed, ticketed, gallery], market: [timed, outsideOrTicket, street],
  theatre: [performance, performance, gallery], landmark: [publicSpace, free, street],
  garden: [timed, ticketed, gallery], meadow: [publicSpace, free, street],
  park: [timed, free, street], square: [publicSpace, free, street], bridge: [publicSpace, free, street],
  church: [separate, separate, worship], synagogue: [separate, separate, worship], museum: [timed, ticketed, gallery],
  memorial: [publicSpace, free, grave], cemetery: [timed, separate, grave], quarry: [fenced, free, fenced],
  fort: [separate, separate, street], castle: [seasonal, ticketed, gallery],
};

type Site = { kind: Kind; area: 'south' | 'river' | 'hill' | 'old-town' | 'city'; schedule?: Translation[]; price?: [number, number]; source?: string; notice?: Translation; admission?: Translation };

const museumHours = 'https://muzeumkrakowa.pl/en/opening-hours-and-ticket-prices';
const communityHours = 'https://gwzkrakow.pl/en/basic-information/';
const cathedralHours = t('4–10月周一至周六 09:00–17:00，周日 12:30–17:00。11–3月分别至 16:00。', 'Apr–Oct Mon–Sat 09:00–17:00, Sun 12:30–17:00. Nov–Mar both close at 16:00.', 'Kwi.–paź. pon.–sob. 09:00–17:00, niedz. 12:30–17:00. Lis.–mar. zamknięcie o 16:00.', 'Апр.–окт. пн.–сб. 09:00–17:00, вс. 12:30–17:00. Нояб.–март закрытие в 16:00.', 'Apr.–Okt. Mo.–Sa. 09:00–17:00, So. 12:30–17:00. Nov.–März Schließung jeweils um 16:00.');
const communitySchedule = t('周日至周五，夏季 10:00–18:00，冬季 10:00–16:00。周五提早两小时闭馆。', 'Sun–Fri, 10:00–18:00 in summer and 10:00–16:00 in winter. Friday closes two hours earlier.', 'Niedz.–pt. latem 10:00–18:00, zimą 10:00–16:00. W piątki zamknięcie dwie godziny wcześniej.', 'Вс.–пт. летом 10:00–18:00, зимой 10:00–16:00. В пятницу закрытие на два часа раньше.', 'So.–Fr. im Sommer 10:00–18:00, im Winter 10:00–16:00. Freitags zwei Stunden früher geschlossen.');
const communityNotice = t('按社群公布的开放表进入，会堂在安息日、节庆和祈祷时段另有安排。', 'Use the community’s published timetable for Sabbath, holidays and prayer times.', 'Sprawdź rozkład gminy na szabat, święta i godziny modlitw.', 'Проверьте расписание общины на шаббат, праздники и время молитв.', 'Prüfe den Gemeindeplan für Schabbat, Feiertage und Gebetszeiten.');

export const siteDetails: Record<string, Site> = {
  'planty': { kind: 'park', area: 'old-town', schedule: [publicSpace], source: "https://bip.zzm.krakow.pl/pl/zielen/parki" },
  'main-market': { kind: 'square', area: 'old-town', source: "https://en.wikipedia.org/wiki/Main_Square%2C_Krak%C3%B3w" },
  'st-marys-basilica': { kind: 'church', area: 'old-town', source: "https://mariacki.com/en/" },
  'cloth-hall': { kind: 'market', area: 'old-town', schedule: [publicSpace], admission: outsideOrTicket, source: "https://mnk.pl/en/practical-information/opening-hours/" },
  'town-hall-tower': { kind: 'tower', area: 'old-town', schedule: [exteriorDuringClosure], source: "https://muzeumkrakowa.pl/en/branches/town-hall-tower" },
  'rynek-underground': { kind: 'museum', area: 'old-town', schedule: [t('周一、周三和周四 10:00–19:00，周二 10:00–15:00，周五至周日 10:00–20:00。每月第二个周一闭馆，末次入场在闭馆前 75 分钟。', 'Mon, Wed and Thu 10:00–19:00, Tue 10:00–15:00, Fri–Sun 10:00–20:00. Closed on the second Monday of the month. Last entry 75 minutes before closing.', 'Pon., śr. i czw. 10:00–19:00, wt. 10:00–15:00, pt.–niedz. 10:00–20:00. Drugi poniedziałek miesiąca nieczynne. Ostatnie wejście 75 minut przed zamknięciem.', 'Пн., ср. и чт. 10:00–19:00, вт. 10:00–15:00, пт.–вс. 10:00–20:00. Второй понедельник месяца закрыто. Последний вход за 75 минут до закрытия.', 'Mo., Mi. und Do. 10:00–19:00, Di. 10:00–15:00, Fr.–So. 10:00–20:00. Am zweiten Montag im Monat geschlossen. Letzter Einlass 75 Minuten vor Schluss.')], price: [45, 35], source: "https://muzeumkrakowa.pl/en/opening-hours-and-ticket-prices" },
  'st-adalbert': { kind: 'church', area: 'old-town', source: "https://en.wikipedia.org/wiki/Church_of_St._Adalbert%2C_Krak%C3%B3w" },
  'maly-rynek': { kind: 'square', area: 'old-town', source: "https://pl.wikipedia.org/wiki/Ma%C5%82y_Rynek_w_Krakowie" },
  'st-barbara': { kind: 'church', area: 'old-town', source: "https://swbarbara.jezuici.pl/" },
  'barbican': { kind: 'fort', area: 'old-town', schedule: [exteriorDuringClosure], admission: outsideOrTicket, source: "https://muzeumkrakowa.pl/en/branches/barbican" },
  'florian-gate': { kind: 'fort', area: 'old-town', schedule: [publicSpace], admission: outsideOrTicket, source: "https://muzeumkrakowa.pl/en/branches/city-defence-walls" },
  'grunwald-monument': { kind: 'memorial', area: 'old-town', source: "https://en.wikipedia.org/wiki/Grunwald_Monument" },
  'st-florian-church': { kind: 'church', area: 'old-town', source: "https://en.wikipedia.org/wiki/St._Florian%27s_Church" },
  'czartoryski-museum': { kind: 'museum', area: 'old-town', source: "https://mnk.pl/en/practical-information/opening-hours/" },
  'slowacki-theatre': { kind: 'theatre', area: 'old-town', source: "https://teatrwkrakowie.pl/" },
  'holy-cross-church': { kind: 'church', area: 'old-town', source: "https://pl.wikipedia.org/wiki/Ko%C5%9Bci%C3%B3%C5%82_%C5%9Awi%C4%99tego_Krzy%C5%BCa_w_Krakowie" },
  'collegium-maius': { kind: 'museum', area: 'old-town', admission: t('自由参观普通票 17 PLN、优惠票 10 PLN。导览普通票 26 PLN、优惠票 14 PLN。', 'Self-guided 17 PLN standard and 10 PLN reduced. Guided 26 PLN standard and 14 PLN reduced.', 'Samodzielnie 17 PLN normalny i 10 PLN ulgowy. Z przewodnikiem 26 PLN normalny i 14 PLN ulgowy.', 'Самостоятельно 17 PLN полный и 10 PLN льготный. С гидом 26 PLN полный и 14 PLN льготный.', 'Ohne Führung 17 PLN regulär und 10 PLN ermäßigt. Mit Führung 26 PLN regulär und 14 PLN ermäßigt.'), source: "https://maius.uj.edu.pl/en/godziny-otwarcia" },
  'st-anne-church': { kind: 'church', area: 'old-town', source: "https://en.wikipedia.org/wiki/Church_of_St._Anne%2C_Krak%C3%B3w" },
  'collegium-novum': { kind: 'landmark', area: 'old-town', source: "https://www.uj.edu.pl/" },
  'franciscan-basilica': { kind: 'church', area: 'old-town', source: "https://franciszkanska.pl/" },
  'dominican-basilica': { kind: 'church', area: 'old-town', source: "https://krakow.dominikanie.pl/" },
  'bishops-palace': { kind: 'landmark', area: 'old-town', source: "https://diecezja.pl/" },
  'st-peter-paul': { kind: 'church', area: 'old-town', source: "https://en.wikipedia.org/wiki/Saints_Peter_and_Paul_Church%2C_Krak%C3%B3w" },
  'st-andrew-church': { kind: 'church', area: 'old-town', source: "https://en.wikipedia.org/wiki/St._Andrew%27s_Church%2C_Krak%C3%B3w" },
  'szczepanski-square': { kind: 'square', area: 'old-town', source: "https://pl.wikipedia.org/wiki/Plac_Szczepa%C5%84ski_w_Krakowie" },
  'palace-of-art': { kind: 'museum', area: 'old-town', source: "https://palac-sztuki.krakow.pl/" },
  'national-museum': { kind: 'museum', area: 'city', schedule: [period(tueSun, '10:00–18:00')], admission: t('常设展普通票 45 PLN、优惠票 35 PLN，周二常设展免费。临展票价按展览查询。', 'Permanent exhibitions cost 45 PLN standard or 35 PLN reduced and are free on Tuesdays. Check the price for individual temporary exhibitions.', 'Wystawy stałe kosztują 45 PLN normalnie i 35 PLN ulgowo. We wtorki wstęp na nie jest bezpłatny. Ceny wystaw czasowych sprawdzaj osobno.', 'Постоянные выставки: 45 PLN полный билет, 35 PLN льготный. По вторникам вход на них бесплатный. Цены временных выставок смотрите отдельно.', 'Dauerausstellungen kosten 45 PLN regulär und 35 PLN ermäßigt. Dienstags ist der Eintritt dazu frei. Preise für Sonderausstellungen separat prüfen.'), source: 'https://mnk.pl/informacje-praktyczne/cenniki-i-bilety/' },
  'jordana-park': { kind: 'park', area: 'city', schedule: [t('4 月至 10 月 06:00–22:00，11 月至 3 月 06:00–20:00。', 'Apr–Oct 06:00–22:00, Nov–Mar 06:00–20:00.', 'Kwiecień–październik 06:00–22:00, listopad–marzec 06:00–20:00.', 'Апрель–октябрь 06:00–22:00, ноябрь–март 06:00–20:00.', 'April–Oktober 06:00–22:00, November–März 06:00–20:00.')], source: 'https://zzm.krakow.pl/pl/lista-parkow/209-park-im-henryka-jordana' },
  'blonia': { kind: 'meadow', area: 'city', source: 'https://www.bip.krakow.pl/_inc/rada/uchwaly/show_pdf.php?id=131760#page=3' },
  'salwator-church': { kind: 'church', area: 'city', admission: t('沿街看外观无需门票。室内安排请向教区查询。', 'No ticket is needed to view the exterior from the street. Ask the parish about interior access.', 'Oglądanie kościoła od ulicy nie wymaga biletu. O dostęp do wnętrza zapytaj parafię.', 'Билет для осмотра с улицы не нужен. О посещении интерьера спросите в приходе.', 'Die Außenansicht von der Straße ist ohne Eintrittskarte möglich. Erkundige dich bei der Pfarrei nach dem Innenbesuch.'), source: 'https://diecezja.pl/parafie/kosciol-najswietszego-salwatora/' },
  'kosciuszko-mound': { kind: 'mound', area: 'city', schedule: [t('09:00 开门，闭馆时间随季节调整，出发前查当日安排。', 'Opens at 09:00. Closing time varies by season. Check the day’s hours before setting off.', 'Otwarcie o 09:00. Godzina zamknięcia zależy od sezonu. Przed wyjściem sprawdź godziny na dany dzień.', 'Открытие в 09:00. Время закрытия зависит от сезона. Перед выходом проверьте часы на выбранный день.', 'Öffnung um 09:00. Die Schließzeit richtet sich nach der Saison. Prüfe vor dem Aufbruch die Tageszeiten.')], price: [34, 26], source: 'https://kopieckosciuszki.pl/cennik-2/' },
  'botanical-garden': { kind: 'garden', area: 'city', source: "https://ogrod.uj.edu.pl/" },
  'rakowicki-cemetery': { kind: 'cemetery', area: 'city', source: "https://www.zck-krakow.pl/" },
  'bednarski-park': { kind: 'park', area: 'south', source: 'https://bip.zzm.krakow.pl/pl/lista-parkow/243-park-im-wojciecha-bednarskiego?format=html' },
  'st-joseph-church': { kind: 'church', area: 'south', source: 'https://jozef.diecezja.pl/ogloszenia-parafialne/' },
  'st-benedict-church': { kind: 'church', area: 'south' },
  'st-benedict-fort': { kind: 'fort', area: 'south' },
  'old-podgorze-cemetery': { kind: 'cemetery', area: 'south', schedule: [t('4–9月 07:00–20:00，10–3月 07:00–18:00', 'Apr–Sep 07:00–20:00, Oct–Mar 07:00–18:00', 'Kwi.–wrz. 07:00–20:00, paź.–mar. 07:00–18:00', 'Апр.–сент. 07:00–20:00, окт.–март 07:00–18:00', 'Apr.–Sep. 07:00–20:00, Okt.–März 07:00–18:00')], source: 'https://www.zck-krakow.pl/13/graveyards/6/stary_cmentarz_podgorski' },
  'liban-quarry': { kind: 'quarry', area: 'south' },
  'kl-plaszow': { kind: 'memorial', area: 'south' },
  'podgorze-market-square': { kind: 'square', area: 'south' },
  'ghetto-heroes-square': { kind: 'memorial', area: 'south' },
  'eagle-pharmacy': { kind: 'museum', area: 'south', schedule: [period(wedSun, '09:00–17:00')], price: [22, 16], source: museumHours },
  'museum-of-podgorze': { kind: 'museum', area: 'south', schedule: [t('周三 11:00–19:00，周四至周日 10:00–17:00', 'Wed 11:00–19:00, Thu–Sun 10:00–17:00', 'Śr. 11:00–19:00, czw.–niedz. 10:00–17:00', 'Ср. 11:00–19:00, чт.–вс. 10:00–17:00', 'Mi. 11:00–19:00, Do.–So. 10:00–17:00')], price: [22, 16], source: museumHours },
  'schindler-factory': { kind: 'museum', area: 'south', schedule: [period(mon, '10:00–15:00'), period(tueSun, '09:00–20:00'), t('每月首个周二闭馆，末次入场为闭馆前 90 分钟。', 'Closed on the first Tuesday of each month. Last entry is 90 minutes before closing.', 'Pierwszy wtorek miesiąca nieczynne. Ostatnie wejście 90 minut przed zamknięciem.', 'Закрыто в первый вторник месяца. Последний вход за 90 минут до закрытия.', 'Am ersten Dienstag im Monat geschlossen. Letzter Einlass 90 Minuten vor Schließung.')], price: [60, 45], source: 'https://www.muzeumkrakowa.pl/en/branches/oskar-schindlers-enamel-factory' },
  mocak: { kind: 'museum', area: 'south', price: [30, 20], source: 'https://en.mocak.pl/tickets' },
  cricoteka: { kind: 'museum', area: 'south', schedule: [period(tueSun, '11:00–19:00'), t('最晚 18:45 入场。', 'Last admission 18:45.', 'Ostatnie wejście 18:45.', 'Последний вход в 18:45.', 'Letzter Einlass um 18:45.')], source: 'https://cricoteka.pl/en_us/for-visitors/practical-information/', admission: t('常设展免费，临展普通票 20 PLN、优惠票 15 PLN。', 'Permanent exhibition free. Temporary exhibitions 20 PLN standard, 15 PLN reduced.', 'Wystawa stała bezpłatna. Wystawy czasowe 20 PLN, ulgowe 15 PLN.', 'Постоянная выставка бесплатна. Временные выставки 20 PLN, льготный билет 15 PLN.', 'Dauerausstellung frei. Wechselausstellungen 20 PLN, ermäßigt 15 PLN.') },
  'bernatek-footbridge': { kind: 'bridge', area: 'river' },
  'pilsudski-bridge': { kind: 'bridge', area: 'river' },
  'ethnographic-museum': { kind: 'museum', area: 'river', schedule: [period(tueSun, '10:00–18:00'), t('最晚 17:30 入场。', 'Last admission 17:30.', 'Ostatnie wejście 17:30.', 'Последний вход в 17:30.', 'Letzter Einlass um 17:30.')], price: [20, 15], source: 'https://etnomuzeum.eu/tickets' },
  'engineering-museum': { kind: 'museum', area: 'river', schedule: [period(tueSun, '10:00–18:00')], source: 'https://www.mit.krakow.pl/en/opening-hours-ticket-prices-and-discounts-at-the-depot/' },
  'old-synagogue': { kind: 'synagogue', area: 'river', schedule: [period(mon, '10:00–15:00'), period(tueSun, '09:00–17:00')], price: [22, 16], source: museumHours, notice: gallery },
  'remuh-synagogue': { kind: 'synagogue', area: 'river', schedule: [communitySchedule], source: communityHours, notice: communityNotice, admission: ticketed },
  'isaac-synagogue': { kind: 'synagogue', area: 'river', source: communityHours, notice: communityNotice },
  'kupa-synagogue': { kind: 'synagogue', area: 'river', schedule: [communitySchedule], source: communityHours, notice: communityNotice, admission: ticketed },
  'tempel-synagogue': { kind: 'synagogue', area: 'river', schedule: [communitySchedule], source: communityHours, notice: communityNotice, admission: ticketed },
  'high-synagogue': { kind: 'synagogue', area: 'river' },
  'popper-synagogue': { kind: 'synagogue', area: 'river', source: 'https://austeria.pl/w-synagodze-poppera-przy-ul-szerokiej-16/', schedule: [t('室内现为书店，逛店时间见书店公告。', 'The interior now houses a bookshop. See the shop for opening times.', 'We wnętrzu działa księgarnia. Godziny podaje księgarnia.', 'Внутри работает книжный магазин. Часы указаны на его сайте.', 'Im Inneren befindet sich eine Buchhandlung. Die Öffnungszeiten stehen auf ihrer Website.')], admission: t('由书店入口进入，沿街可看建筑外观。', 'Use the bookshop entrance for the interior or see the exterior from the street.', 'Do wnętrza wejdź przez księgarnię. Elewację widać z ulicy.', 'Вход внутрь через книжный магазин. Фасад виден с улицы.', 'Der Zugang führt durch die Buchhandlung. Die Fassade ist von der Straße zu sehen.') },
  'new-jewish-cemetery': { kind: 'cemetery', area: 'river', source: 'https://gwzkrakow.pl/en/cemeteries/' },
  'galicia-jewish-museum': { kind: 'museum', area: 'river', schedule: [period(daily, '10:00–18:00')], price: [35, 25], source: 'https://galiciajewishmuseum.org/en/visit/practical-information/' },
  'plac-nowy': { kind: 'square', area: 'river' },
  'wolnica-square': { kind: 'square', area: 'river' },
  'corpus-christi-basilica': { kind: 'church', area: 'river' },
  'st-catherine-church': { kind: 'church', area: 'river' },
  skalka: { kind: 'church', area: 'river' },
  manggha: { kind: 'museum', area: 'hill', schedule: [period(tueSun, '10:00–18:00')], price: [30, 20], source: 'https://manggha.pl/en/access-admission' },
  'wawel-royal-castle': { kind: 'castle', area: 'hill', source: 'https://wawel.krakow.pl/en/explore' },
  'wawel-cathedral': { kind: 'church', area: 'hill', schedule: [cathedralHours], price: [26, 18], source: 'https://www.katedra-wawelska.pl/en/katedra-wawelska/zaplanuj-wizyte/' },
  'sandomierska-tower': { kind: 'castle', area: 'hill', source: 'https://wawel.krakow.pl/wystawa-stala/baszta-sandomierska' },
  'dragons-den': { kind: 'castle', area: 'hill', source: 'https://wawel.krakow.pl/en/route/looking-for-the-dragon' },
};

const stays: Record<Site['area'], Translation> = {
  'old-town': t('住在环城绿带内侧可步行串联老城景点。想在早晨上土丘，从老城南端出发较方便。', 'Stay inside the Planty ring to walk between Old Town sights. The southern end is convenient for a morning visit to the mound.', 'Nocleg wewnątrz Plant ułatwia spacery po Starym Mieście. Na poranne wyjście na kopiec wybierz południową część.', 'Жильё внутри кольца Плант удобно для прогулок по Старому городу. Для утреннего похода на курган подойдёт южная часть.', 'Innerhalb der Planty erreichst du die Altstadtziele zu Fuß. Für einen frühen Hügelbesuch ist der Südteil günstig.'),
  city: t('把住宿放在有电车换乘的老城边缘，白天逛公园或博物馆，另留半天去河南岸土丘。', 'Choose a base by a tram interchange at the edge of the Old Town. Visit the park or museum by day and set aside a separate half-day for the mound across the river.', 'Nocuj przy węźle tramwajowym na skraju Starego Miasta. Po wizycie w parku lub muzeum przeznacz osobne pół dnia na kopiec za Wisłą.', 'Остановитесь у трамвайной пересадки на краю Старого города. После парка или музея посвятите отдельные полдня кургану за Вислой.', 'Übernachte an einem Straßenbahnknoten am Altstadtrand. Plane nach Park oder Museum einen eigenen halben Tag für den Hügel auf der anderen Flussseite.'),
  south: t('把波德古热或扎布沃切作为落脚区，适合把河南岸的博物馆和土丘安排在同一天。', 'Base yourself in Podgórze or Zabłocie to combine south-bank museums with the mound in one day.', 'Nocleg na Podgórzu lub Zabłociu ułatwi połączenie muzeów na południowym brzegu z kopcem w jeden dzień.', 'Остановитесь в Подгуже или Заблоче, чтобы за день совместить музеи южного берега и курган.', 'Übernachte in Podgórze oder Zabłocie, wenn Südufermuseen und Hügel auf demselben Tagesplan stehen.'),
  river: t('住卡齐米日便于串联会堂和河岸。次日去土丘，可从贝尔纳泰克步行桥一带过河。', 'Kazimierz suits a synagogue-and-river itinerary. Cross near the Bernatek footbridge for the mound the next day.', 'Nocleg na Kazimierzu ułatwia zwiedzanie synagog i bulwarów. Nazajutrz przejdź przez Wisłę w rejonie kładki Bernatka.', 'Казимеж удобен для прогулок по синагогам и набережной. На следующий день перейдите Вислу у моста Бернатека.', 'Kazimierz eignet sich für Synagogen und Uferwege. Am nächsten Tag kannst du nahe dem Bernatek-Steg zum Hügel hinübergehen.'),
  hill: t('计划赶瓦维尔山的早场时，优先选斯特拉多姆或老城南侧住宿。想先逛对岸的芒加博物馆，可住登布尼基。', 'Choose Stradom or the southern Old Town for an early Wawel slot. Dębniki suits starting across the river at Manggha.', 'Na wczesne wejście na Wawel wybierz Stradom lub południe Starego Miasta. Na start po drugiej stronie rzeki, w Manggha, wybierz Dębniki.', 'Для раннего визита на Вавель подойдут Страдом или юг Старого города. Если начинаете с музея Манггха за рекой, выберите Дембники.', 'Für einen frühen Wawel-Termin eignen sich Stradom oder die südliche Altstadt. Beginnt dein Tag am Manggha-Museum, passt Dębniki.'),
};

export function practicalInfo(slug: string, locale: Locale, existingHours?: string) {
  const site = siteDetails[slug];
  const [usualHours, usualAdmission, usualNotice] = defaults[site.kind];
  const fee = site.price;
  return {
    kind: kinds[site.kind][locale],
    schedule: site.schedule?.map(slot => slot[locale]).join(' · ') ?? existingHours ?? usualHours[locale],
    admission: fee
      ? `${travelLabels.adult[locale]} ${fee[0]} PLN · ${travelLabels.reduced[locale]} ${fee[1]} PLN`
      : (site.admission ?? usualAdmission)[locale],
    notice: (site.notice ?? usualNotice)[locale],
    stay: stays[site.area][locale],
    source: site.source,
  };
}

export const visitFaq: Record<string, { question: Translation; answer: Translation }> = {
  'bednarski-park': {
    question: t('从哪个入口进公园？', 'Which entrance should I use?', 'Którym wejściem wejść do parku?', 'Где вход в парк?', 'Welchen Parkeingang nehmen?'),
    answer: t('从 Korona 电车站步行前往 Parkowa 街一侧。自驾可查看 Parkowa 或 Krzemionki 一侧的停车点。', 'Walk from the Korona tram stop to the Parkowa side. Drivers can look for parking on the Parkowa or Krzemionki side.', 'Z przystanku Korona podejdź od strony Parkowej. Kierowcy mogą szukać parkingu od Parkowej lub Krzemionek.', 'От трамвайной остановки Korona подойдите со стороны Парковой. Парковки ищите со стороны Парковой или Кшемёнок.', 'Von der Haltestelle Korona gehst du zur Parkowa-Seite. Parkplätze gibt es auf der Parkowa- und Krzemionki-Seite.'),
  },
  'schindler-factory': {
    question: t('网上买实名票后要带什么？', 'What should I bring with a named online ticket?', 'Co zabrać z imiennym biletem internetowym?', 'Что взять с именным онлайн-билетом?', 'Was brauche ich mit einem personalisierten Onlineticket?'),
    answer: t('带购票时使用的身份证件原件，按预约时间到 Lipowa 4 检票。', 'Bring the original ID for the named ticket and arrive for your slot at Lipowa 4.', 'Zabierz oryginał dokumentu tożsamości i staw się na swoją godzinę przy Lipowej 4.', 'Возьмите оригинал удостоверения личности и приходите к своему времени на Липовую, 4.', 'Bring das Original des Ausweises mit und sei zum gebuchten Termin an der Lipowa 4.'),
  },
  'eagle-pharmacy': {
    question: t('辛德勒工厂的门票还能用在这里吗？', 'Does my Schindler Factory ticket also cover the pharmacy?', 'Czy bilet do Fabryki Schindlera obejmuje aptekę?', 'Действует ли билет на фабрику Шиндлера в аптеке?', 'Gilt das Schindlerfabrik-Ticket auch für die Apotheke?'),
    answer: t('可在工厂票面日期起七天内、药房开放时段使用。到馆时带上原票。', 'It covers admission during pharmacy opening hours within seven days of the date shown on the factory ticket. Bring that ticket.', 'Bilet obowiązuje w aptece w godzinach otwarcia przez siedem dni od wskazanej daty. Zabierz go ze sobą.', 'Билет действует в часы работы аптеки в течение семи дней с указанной на нём даты. Возьмите билет с собой.', 'Das Ticket gilt innerhalb von sieben Tagen ab dem aufgedruckten Datum während der Öffnungszeiten der Apotheke. Bring es mit.'),
  },
  'engineering-museum': {
    question: t('电车库馆最晚几点入场？', 'When is the depot’s last entry?', 'Kiedy jest ostatnie wejście do zajezdni?', 'Во сколько последний вход в депо?', 'Wann ist der letzte Einlass ins Depot?'),
    answer: t('最晚 17:00 入场。需要语音导览器时，在 16:30 前领取。', 'Last entry is at 17:00. Pick up an audio guide by 16:30.', 'Ostatnie wejście o 17:00. Audioprzewodnik odbierz do 16:30.', 'Последний вход в 17:00. Аудиогид получите до 16:30.', 'Letzter Einlass ist um 17:00. Audioguides gibt es bis 16:30.'),
  },
  'manggha': {
    question: t('哪天免费开放？', 'Which day is admission free?', 'Kiedy wstęp jest bezpłatny?', 'В какой день вход бесплатный?', 'An welchem Tag ist der Eintritt frei?'),
    answer: t('周二免费。博物馆周一闭馆，节日安排见馆方日历。', 'Admission is free on Tuesdays. The museum closes on Mondays; see its calendar for holiday hours.', 'We wtorki wstęp jest bezpłatny. W poniedziałki muzeum jest zamknięte, a godziny świąteczne podaje jego kalendarz.', 'По вторникам вход свободный. По понедельникам музей закрыт. Часы работы в праздники указаны в календаре музея.', 'Dienstags ist der Eintritt frei. Montags ist das Museum geschlossen. Feiertagszeiten stehen im Museumskalender.'),
  },
  'wawel-cathedral': {
    question: t('主教座堂最迟何时检票？', 'When is the cathedral’s last admission?', 'Kiedy jest ostatnie wejście do katedry?', 'Когда заканчивается вход в собор?', 'Wann ist der letzte Einlass in die Kathedrale?'),
    answer: t('最迟在闭馆前 30 分钟入场。周日和节日安排午后参观。', 'Enter at least 30 minutes before closing. Plan an afternoon visit on Sundays and public holidays.', 'Wejdź najpóźniej 30 minut przed zamknięciem. W niedziele i święta zaplanuj wizytę po południu.', 'Вход заканчивается за 30 минут до закрытия. На воскресенья и праздники планируйте визит после полудня.', 'Der letzte Einlass ist 30 Minuten vor Schließung. Plane an Sonn- und Feiertagen einen Nachmittagsbesuch.'),
  },
  'dragons-den': {
    question: t('能从河岸出口进龙洞吗？', 'Can I enter the cave from the riverside exit?', 'Czy można wejść do jaskini od strony Wisły?', 'Можно войти в пещеру с набережной?', 'Kann ich die Höhle vom Flussufer aus betreten?'),
    answer: t('从瓦维尔山顶的入口下行，河岸洞口是出口。把龙洞放在山顶行程最后，出来后沿河继续走。', 'Descend from the hilltop entrance. The riverside opening is the exit. Visit the cave last and continue along the river afterwards.', 'Zejdź wejściem na wzgórzu. Otwór nad Wisłą jest wyjściem. Zostaw jaskinię na koniec i idź dalej bulwarem.', 'Спускайтесь от входа на холме. Отверстие у Вислы служит выходом. Оставьте пещеру напоследок и продолжите путь по набережной.', 'Steig vom Eingang auf dem Hügel hinab. Die Öffnung am Fluss ist der Ausgang. Plane die Höhle zum Abschluss und gehe danach am Ufer weiter.'),
  },
};
