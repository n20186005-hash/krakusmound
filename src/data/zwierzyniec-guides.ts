import type { Locale } from '@/i18n/routing';

type Guide = {
  about: string;
  architecture: string;
  transport: string;
  photos: string;
  steps: [string, string, string];
  faq: [string, string][];
};

type Copy = [string, string, string, string, Guide['steps'], Guide['faq']];

function guide([about, architecture, transport, photos, steps, faq]: Copy): Guide {
  return { about, architecture, transport, photos, steps, faq };
}

export const zwierzyniecGuides: Partial<Record<string, Record<Locale, Guide>>> = {
  'salwator-church': {
    zh: guide([
      '这座小教堂坐落在萨尔瓦托尔的圣布罗尼斯瓦娃街。克拉科夫教会文献记载了 1148 年的祝圣，教堂后来为这一带街区提供了名称。今天走到街上，仍能看出它在坡地上的位置。',
      '从门外斜看中殿转角，宽大的扶壁从墙面突出。再把视线移到浅色塔楼与红瓦屋顶，留意抹灰表面和露出石料的交接。',
      '在 Salwator 电车站下车，找到 ul. św. Bronisławy，沿上坡人行道走到 9 号的小门。计划继续登丘时，沿这条街接瓦申格顿大道。',
      '先从街侧退半步，把门、塔楼和坡地收入同一画面。第二张从门外斜拍中殿转角的扶壁，给出入者留出通道。',
      ['从 Salwator 站沿圣布罗尼斯瓦娃街上坡。', '在 9 号的街侧看教堂入口、塔楼与扶壁。', '沿圣布罗尼斯瓦娃街继续向上，接瓦申格顿大道去科希丘什科丘。'],
      [['门关着时还能看什么？','在公共街道上看塔楼、红瓦屋顶和外墙扶壁。'],['想看教堂内部该找谁？','先向至圣救主堂区询问当天的礼仪与入内安排。'],['这是河边的诺贝坦修道院吗？','徒步这一站请认准圣布罗尼斯瓦娃街 9 号。河边修道院在另一处入口。']],
    ]),
    en: guide([
      'The church stands on św. Bronisławy in Salwator. Kraków’s cathedral chapter annals record its consecration in 1148. The surrounding neighbourhood later took its name from the church. Its position on the slope is easy to see from the street.',
      'From outside the gate, look diagonally along the nave. Broad buttresses project at the corners. Then follow the line up to the pale tower and red roof, looking for the transition between plaster and exposed stone.',
      'Get off at the Salwator tram stop and follow the uphill pavement on ul. św. Bronisławy to the small gate at No. 9. Continue on that street toward Waszyngtona Avenue for the mound.',
      'From the street, frame the gate, tower and slope together. Take a second angle on the corner buttresses and keep the gate clear.',
      ['Walk uphill from the Salwator stop along św. Bronisławy.', 'At No. 9, look at the gateway, tower and buttresses from the street.', 'Continue uphill to Waszyngtona Avenue for Kościuszko Mound.'],
      [['What can I see if the gate is shut?','The public street gives views of the tower, red roof and exterior buttresses.'],['Whom should I ask about seeing the interior?','Ask the Holy Saviour parish about services and access on the day.'],['Is this the riverside Norbertine convent?','Use św. Bronisławy 9 for this walk. The riverside convent has a separate entrance.']],
    ]),
    pl: guide([
      'Kościół stoi przy ul. św. Bronisławy na Salwatorze. Rocznik kapituły krakowskiej odnotowuje konsekrację w 1148 r. Okolica przyjęła nazwę od świątyni, której położenie na zboczu dobrze widać z ulicy.',
      'Spójrz ukośnie wzdłuż nawy od strony furtki. Przy narożnikach wystają szerokie szkarpy. Nad nimi widać jasną wieżę i czerwony dach, a niżej przejście między tynkiem i odsłoniętym kamieniem.',
      'Wysiądź na przystanku Salwator i podejdź chodnikiem ul. św. Bronisławy do furtki pod numerem 9. Dalej ta ulica prowadzi w stronę alei Waszyngtona i kopca.',
      'Z ulicy ujmij furtkę, wieżę i zbocze w jednym kadrze. Drugie ujęcie zrób ukośnie na szkarpy i zostaw wolne przejście.',
      ['Idź od przystanku Salwator pod górę ul. św. Bronisławy.', 'Pod numerem 9 obejrzyj z ulicy furtkę, wieżę i szkarpy.', 'Idź dalej w górę do alei Waszyngtona w stronę Kopca Kościuszki.'],
      [['Co zobaczę przy zamkniętej furtce?','Z ulicy widać wieżę, czerwony dach i zewnętrzne szkarpy.'],['Kogo zapytać o zwiedzanie wnętrza?','Skontaktuj się z parafią Najświętszego Salwatora w sprawie nabożeństw i wejścia w danym dniu.'],['Czy to klasztor norbertanek nad Wisłą?','Na tym spacerze kieruj się pod adres św. Bronisławy 9. Do klasztoru prowadzi osobne wejście.']],
    ]),
    ru: guide([
      'Храм стоит на улице Святой Брониславы в Сальваторе. Краковские капитульные анналы отмечают его освящение в 1148 году. От храма произошло название района, а с улицы хорошо видно его положение на склоне.',
      'От калитки взгляните на неф по диагонали. По углам выступают широкие контрфорсы. Выше видны светлая башня и красная крыша, ниже — переход от штукатурки к открытой кладке.',
      'Выйдите на трамвайной остановке «Сальватор» и поднимитесь по тротуару улицы Святой Брониславы к калитке дома 9. Далее улица ведёт к аллее Вашингтона и кургану.',
      'Снимите с улицы калитку, башню и склон в одном кадре. Второй кадр сделайте по диагонали к контрфорсам, не загораживая проход.',
      ['Поднимитесь от остановки «Сальватор» по улице Святой Брониславы.', 'У дома 9 осмотрите с улицы калитку, башню и контрфорсы.', 'Продолжайте подъём к аллее Вашингтона и кургану Костюшко.'],
      [['Что видно, когда калитка закрыта?','С улицы видны башня, красная крыша и наружные контрфорсы.'],['К кому обратиться для посещения интерьера?','Уточните в приходе Святейшего Спасителя время служб и порядок входа.'],['Это монастырь норбертанок у реки?','Для этой остановки ориентируйтесь на улицу Святой Брониславы, 9. У монастыря отдельный вход.']],
    ]),
    de: guide([
      'Die Kirche steht an der św. Bronisławy in Salwator. Die Annalen des Krakauer Domkapitels verzeichnen ihre Weihe im Jahr 1148. Der Stadtteil erhielt seinen Namen von der Kirche, deren Hanglage von der Straße gut zu sehen ist.',
      'Blicke vom Tor schräg am Kirchenschiff entlang. An den Ecken treten breite Strebepfeiler hervor. Darüber stehen der helle Turm und das rote Dach, darunter wechseln Putzflächen und sichtbares Mauerwerk.',
      'Steig an der Haltestelle Salwator aus und folge dem Gehweg der św. Bronisławy bergauf bis zum Tor an Hausnummer 9. Für den Hügel gehst du auf derselben Straße zur Waszyngtona-Allee weiter.',
      'Fotografiere Tor, Turm und Hang gemeinsam von der Straße aus. Nimm die Strebepfeiler schräg auf und halte den Zugang frei.',
      ['Geh von der Haltestelle Salwator über die św. Bronisławy bergauf.', 'Betrachte an Hausnummer 9 Tor, Turm und Strebepfeiler von der Straße.', 'Folge dem Anstieg zur Waszyngtona-Allee und weiter zum Kościuszko-Hügel.'],
      [['Was ist bei geschlossenem Tor zu sehen?','Von der Straße siehst du den Turm, das rote Dach und die äußeren Strebepfeiler.'],['Wer gibt Auskunft über den Innenbesuch?','Frag die Salvatorpfarrei nach Gottesdiensten und Zugang für den jeweiligen Tag.'],['Ist das das Norbertinerinnenkloster am Fluss?','Für diese Station gilt die Adresse św. Bronisławy 9. Das Kloster am Fluss hat einen eigenen Zugang.']],
    ]),
  },
  'kosciuszko-mound': {
    zh: guide([
      '市民于 1820 至 1823 年间堆筑这座纪念丘，以纪念塔德乌什·科希丘什科。今天从山脚抬头，草坡与后建的砖砌堡垒叠在一起，纪念地和城防遗迹一眼可辨。',
      '在主入口附近先看堡墙横向展开的砖层，再沿标示步道登高，感受环绕土丘的坡道怎样逐段抬升视野。',
      '从 Salwator 步行上山，经圣布罗尼斯瓦娃街接瓦申格顿大道。也可查当天 100 路和 101 路公交。到停车场入口后，右侧就是主入口和售票处。',
      '在堡墙旁先拍红砖与草丘的层次，登顶后再拍克拉科夫远景。拍照时站在步道较宽处，雨后留意石面。',
      ['从停车场入口右边进主入口，在售票处买票。', '先走标示步道上顶，沿途观察堡墙和城市天际线。', '按当天开放时间安排堡内展览，返程沿瓦申格顿大道下到萨尔瓦托尔。'],
      [['一张票包括哪些地方？','同一张票可登丘并参观馆方开放的常设展和临展。'],['最晚什么时候到？','在当天售票处关闭前到。闭票后最多可继续参观 40 分钟，这段时间用于场内参观。'],['可以带宠物登丘吗？','馆方规则禁止携带动物登丘。']],
    ]),
    en: guide([
      'Kraków residents raised this mound between 1820 and 1823 in memory of Tadeusz Kościuszko. From below, its grassy slopes sit above the later brick fortifications, making the memorial and the military works easy to distinguish.',
      'Look at the horizontal brick courses of the fort near the main gate. On the marked ascent, notice how the winding path opens successive views over the walls.',
      'Walk uphill from Salwator via św. Bronisławy and Waszyngtona Avenue, or check that day’s service for buses 100 and 101. The main entrance and ticket desk are on the right at the car park entrance.',
      'Photograph the contrast between brick and grass from beside the fort walls. Save the city panorama for the summit. Use a wide part of the path and watch for wet stone.',
      ['Enter on the right by the car park and buy a ticket at the desk.', 'Follow the marked path to the summit, looking back over the walls and skyline.', 'Fit in the fort exhibitions before closing, then descend via Waszyngtona Avenue toward Salwator.'],
      [['What does one ticket cover?','It covers the mound and the permanent and temporary exhibitions open that day.'],['When should I arrive at the latest?','Arrive before the ticket desk closes. The following 40 minutes are for visitors already inside.'],['Can I bring a pet up the mound?','The operator’s rules prohibit bringing animals up the mound.']],
    ]),
    pl: guide([
      'Mieszkańcy Krakowa usypali kopiec w latach 1820–1823 ku pamięci Tadeusza Kościuszki. Trawiaste zbocza wyrastają ponad późniejsze ceglane fortyfikacje, dzięki czemu z dołu łatwo odróżnić pomnik od budowli obronnych.',
      'Przy głównym wejściu przyjrzyj się poziomym warstwom cegieł fortu. Na oznakowanym podejściu obserwuj, jak zakręty ścieżki odsłaniają kolejne widoki ponad murem.',
      'Z Salwatora idź pod górę ulicą św. Bronisławy i aleją Waszyngtona lub sprawdź kursy autobusów 100 i 101. Wejście i kasa są po prawej stronie wjazdu na parking.',
      'Przy murach sfotografuj czerwoną cegłę na tle trawy, a panoramę zostaw na szczyt. Wybierz szeroki odcinek ścieżki i uważaj na mokrą kostkę.',
      ['Wejdź po prawej stronie wjazdu na parking i kup bilet w kasie.', 'Wejdź na szczyt oznakowaną ścieżką, spoglądając na mury i panoramę.', 'Zwiedź wystawy w forcie przed zamknięciem i zejdź aleją Waszyngtona w stronę Salwatora.'],
      [['Co obejmuje bilet?','Wejście na kopiec oraz wystawy stałe i czasowe otwarte danego dnia.'],['O której najpóźniej przyjść?','Przed zamknięciem kasy. Następne 40 minut jest przeznaczone dla osób już przebywających na terenie.'],['Czy można wejść ze zwierzęciem?','Regulamin zabrania wprowadzania zwierząt na kopiec.']],
    ]),
    ru: guide([
      'Жители Кракова насыпали курган в 1820–1823 годах в память о Тадеуше Костюшко. Травяные склоны поднимаются над более поздними кирпичными укреплениями. Снизу хорошо различимы памятник и оборонительные сооружения.',
      'У входа обратите внимание на горизонтальные ряды кирпича. На размеченном подъёме посмотрите, как за поворотами дорожки постепенно открывается вид поверх стен.',
      'Из Сальватора поднимайтесь по улице Святой Брониславы и аллее Вашингтона или проверьте рейсы автобусов 100 и 101. Главный вход и касса находятся справа от въезда на парковку.',
      'У стены снимите контраст красного кирпича и травы, а с вершины — панораму города. Выбирайте широкое место на дорожке и осторожно ступайте по мокрой брусчатке.',
      ['Войдите справа от въезда на парковку и купите билет в кассе.', 'Поднимитесь по размеченной дорожке, оглядывая стены и городской горизонт.', 'Осмотрите выставки в форте до закрытия и спуститесь по аллее Вашингтона к Сальватору.'],
      [['Что включает билет?','Подъём на курган и открытые в этот день постоянные и временные выставки.'],['Когда нужно прийти?','До закрытия кассы. Следующие 40 минут отведены посетителям, которые уже вошли.'],['Можно ли подняться с питомцем?','Правила запрещают приводить животных на курган.']],
    ]),
    de: guide([
      'Krakauer Bürger schütteten den Hügel zwischen 1820 und 1823 zum Gedenken an Tadeusz Kościuszko auf. Die grasbewachsenen Hänge liegen über den späteren Backsteinbefestigungen. Von unten lassen sich Denkmal und Wehrbau gut unterscheiden.',
      'Achte am Haupteingang auf die waagerechten Ziegellagen. Auf dem markierten Aufstieg öffnen die Kurven der Wege nacheinander Ausblicke über die Mauern.',
      'Geh von Salwator über die św. Bronisławy und die Waszyngtona-Allee bergauf oder prüfe die Fahrten der Buslinien 100 und 101. Eingang und Kasse liegen rechts an der Parkplatzeinfahrt.',
      'Fotografiere an der Fortmauer den Kontrast zwischen Backstein und Gras. Das Stadtpanorama folgt oben. Wähle einen breiten Wegabschnitt und achte auf nasses Pflaster.',
      ['Betritt das Gelände rechts an der Parkplatzeinfahrt und kaufe ein Ticket an der Kasse.', 'Folge dem markierten Weg zum Gipfel und blick auf Mauern und Stadt zurück.', 'Besuche die Ausstellungen im Fort vor Schließung und geh über die Waszyngtona-Allee hinunter nach Salwator.'],
      [['Was umfasst das Ticket?','Den Aufstieg und die am Besuchstag geöffneten Dauer- und Sonderausstellungen.'],['Wann ist die späteste Ankunft?','Komm vor Kassenschluss. Die folgenden 40 Minuten sind für Gäste vorgesehen, die schon auf dem Gelände sind.'],['Darf ich ein Haustier mitbringen?','Laut Besuchsordnung sind Tiere auf dem Hügel nicht erlaubt.']],
    ]),
  },
};

export const zwierzyniecMedia: Partial<Record<string, {
  historySource: string;
  image: string;
  photoSource: string;
  caption: Record<Locale, string>;
}>> = {
  'salwator-church': {
    historySource: 'https://krakow.pl/instcbi/243325/inst/68309/2572/Kosciol-Najswietszego-Salwatora.html',
    image: '/nearby/salwator-church-detail.webp',
    photoSource: 'https://commons.wikimedia.org/wiki/File:Krakow_StSalvatoreChurch_H40.jpg',
    caption: {
      zh: '至圣救主教堂内的圣坛和拱顶',
      en: 'Vaults and altar inside the Church of the Holy Saviour',
      pl: 'Sklepienia i ołtarz we wnętrzu kościoła Najświętszego Salwatora',
      ru: 'Своды и алтарь внутри костёла Святейшего Спасителя',
      de: 'Gewölbe und Altar im Inneren der Salvatorkirche',
    },
  },
  'kosciuszko-mound': {
    historySource: 'https://www.krakow.pl/getHtml?dok_id=1557',
    image: '/nearby/kosciuszko-mound-detail.webp',
    photoSource: 'https://commons.wikimedia.org/wiki/File:Kosciuszko_Mound_3.jpg',
    caption: {
      zh: '科希丘什科丘与山脚的红砖堡垒',
      en: 'Kościuszko Mound above the brick fortifications',
      pl: 'Kopiec Kościuszki nad ceglanymi fortyfikacjami',
      ru: 'Курган Костюшко над кирпичными укреплениями',
      de: 'Kościuszko-Hügel über den Backsteinbefestigungen',
    },
  },
};
