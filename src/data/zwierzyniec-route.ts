import type { Locale } from '@/i18n/routing';

const localized = (zh: string, en: string, pl: string, ru: string, de: string): Record<Locale, string> =>
  ({ zh, en, pl, ru, de });

export const zwierzyniecPath = '/nearby/zwierzyniec-half-day';

export const zwierzyniecTitle = localized(
  '克拉科夫西城半日徒步：约尔丹公园至科希丘什科丘',
  'Half-day walk in Kraków: Jordan Park to Kościuszko Mound',
  'Pół dnia w Krakowie: z Parku Jordana na Kopiec Kościuszki',
  'Полдня в Кракове: от парка Йордана до кургана Костюшко',
  'Halbtageswanderung in Krakau: vom Jordanpark zum Kościuszko-Hügel',
);

export const zwierzyniecIntro = localized(
  '预留约 3–4 小时。先走平坦的公园和草地，再经萨尔瓦托尔上坡。冬季建议上午出发，给山顶与展览留出时间。',
  'Allow about 3–4 hours. Start on the flat park and meadow paths, then climb through Salwator. Set off in the morning in winter to leave time for the summit and exhibitions.',
  'Zaplanuj około 3–4 godzin. Zacznij od płaskich alejek parku i Błoń, potem podejdź przez Salwator. Zimą wyrusz rano, żeby zostawić czas na szczyt i wystawy.',
  'Выделите около 3–4 часов. Начните с ровных дорожек парка и луга, затем поднимитесь через Сальватор. Зимой выходите утром, чтобы успеть на вершину и выставки.',
  'Plane rund 3–4 Stunden ein. Beginne auf ebenen Park- und Wiesenwegen und steige dann über Salwator auf. Starte im Winter morgens, damit Zeit für Gipfel und Ausstellungen bleibt.',
);

export const zwierzyniecReturn = localized(
  '返程可沿原路下坡回萨尔瓦托尔，也可查看山顶 100 路至萨尔瓦托尔、101 路至格伦瓦尔德环岛的当日班次。',
  'Return downhill to Salwator on the same streets, or check that day’s departures for bus 100 to Salwator and bus 101 to Rondo Grunwaldzkie.',
  'Wróć tymi samymi ulicami w dół do Salwatora lub sprawdź odjazdy linii 100 do Salwatora i 101 do Ronda Grunwaldzkiego.',
  'Спуститесь в Сальватор теми же улицами или проверьте отправление автобусов 100 до Сальватора и 101 до Грюнвальдского кольца.',
  'Geh auf denselben Straßen nach Salwator hinunter oder prüfe die Abfahrten der Linie 100 nach Salwator und der Linie 101 zum Rondo Grunwaldzkie.',
);

export const zwierzyniecStops = [
  { slug: 'jordana-park', text: localized(
    '从三五月大道一侧进园，沿主径走一段树荫路，再回到大道一侧前往草地。',
    'Enter from al. 3 Maja, take a shaded loop on the main paths, then head back toward the avenue and meadow.',
    'Wejdź od al. 3 Maja, przejdź pętlę cienistymi alejkami i wróć w stronę alei oraz Błoń.',
    'Войдите с аллеи 3 Мая, пройдите круг по тенистым дорожкам и вернитесь к аллее и лугу.',
    'Betritt den Park von der al. 3 Maja, geh eine Runde auf schattigen Wegen und kehre zur Allee und Wiese zurück.',
  ) },
  { slug: 'blonia', text: localized(
    '走草地外围步道，从北边转到福哈大道一侧，再沿克拉科夫王后雅德维加街方向前往萨尔瓦托尔。过街走人行横道。',
    'Follow the perimeter path to the al. Focha side, then continue toward Salwator via Królowej Jadwigi. Use marked street crossings.',
    'Idź obwodem Błoń w stronę al. Focha, potem ul. Królowej Jadwigi w kierunku Salwatora. Przechodź przez jezdnie na przejściach.',
    'Обойдите луг по краю к аллее Фоша, затем идите к Сальватору по улице Королевы Ядвиги. Переходите улицы по переходам.',
    'Folge dem Wiesenrand zur al. Focha und dann der Królowej Jadwigi Richtung Salwator. Nutze markierte Übergänge.',
  ) },
  { slug: 'salwator-church', text: localized(
    '从萨尔瓦托尔上圣布罗尼斯瓦娃街，到 9 号教堂门前看塔楼和屋顶，再接瓦申格顿大道。',
    'Climb św. Bronisławy from Salwator to the church gate at No. 9, then continue onto al. Waszyngtona.',
    'Podejdź od Salwatora ulicą św. Bronisławy do bramy kościoła pod numerem 9, a potem idź aleją Waszyngtona.',
    'Поднимитесь из Сальватора по улице Святой Брониславы к воротам дома 9 и идите дальше по аллее Вашингтона.',
    'Steig von Salwator über die św. Bronisławy bis zum Kirchentor an Hausnummer 9 und geh weiter auf der Waszyngtona-Allee.',
  ) },
  { slug: 'kosciuszko-mound', text: localized(
    '沿大道上坡至停车场入口，从右侧售票处买票。先走标示步道登顶，再按闭馆时间安排展览。',
    'Follow the avenue uphill and buy a ticket on the right by the car park. Walk the marked path to the top, then fit in the exhibitions before closing.',
    'Podejdź aleją do parkingu i kup bilet w kasie po prawej. Wejdź na szczyt oznakowaną ścieżką, a wystawy zaplanuj przed zamknięciem.',
    'Поднимитесь по аллее до парковки и купите билет в кассе справа. Поднимитесь по размеченной дорожке и оставьте время на выставки до закрытия.',
    'Folge der Allee bergauf und kaufe rechts an der Parkplatzeinfahrt ein Ticket. Steig auf dem markierten Weg hinauf und plane die Ausstellungen vor Schließung ein.',
  ) },
] as const;

export const moundHours = 'https://kopieckosciuszki.pl/godziny-otwarcia/';
export const moundTransport = 'https://kopieckosciuszki.pl/en/contact/';

export const accessNotes: Partial<Record<string, { text: Record<Locale, string>; source: string }>> = {
  'jordana-park': { text: zwierzyniecStops[0].text, source: 'https://zzm.krakow.pl/pl/lista-parkow/209-park-im-henryka-jordana' },
  blonia: { text: zwierzyniecStops[1].text, source: 'https://www.bip.krakow.pl/_inc/rada/uchwaly/show_pdf.php?id=131760#page=3' },
  'kosciuszko-mound': { source: 'https://kopieckosciuszki.pl/kontakt/', text: localized(
    '停车场入口右侧购票。售票处按土丘开放时段营业，请在当日售票处关闭前入场。售票结束后最多还可参观 40 分钟。',
    'Buy your ticket on the right by the car park entrance. Enter before the ticket office closes that day. Visitors may stay for up to 40 minutes after ticket sales end.',
    'Kup bilet po prawej stronie wjazdu na parking. Wejdź przed zamknięciem kasy danego dnia. Po zamknięciu kasy można zostać do 40 minut.',
    'Купите билет справа у въезда на парковку. Входите до закрытия кассы в выбранный день. После закрытия кассы можно оставаться до 40 минут.',
    'Kaufe das Ticket rechts an der Parkplatzeinfahrt. Geh vor dem jeweiligen Kassenschluss hinein. Nach Kassenschluss darfst du noch bis zu 40 Minuten bleiben.',
  ) },
  'national-museum': { source: 'https://mnk.pl/en/practical-information/najczestsze-pytania/', text: localized(
    '主馆入口在三五月大道 1 号。正常开放日最晚 17:30 进入展厅。',
    'Use the main building entrance at al. 3 Maja 1. On regular opening days, enter exhibitions by 17:30.',
    'Wejście do Gmachu Głównego jest przy al. 3 Maja 1. W zwykłe dni otwarcia wejdź na wystawy do 17:30.',
    'Вход в главное здание находится по адресу аллея 3 Мая, 1. В обычные дни войдите на выставки до 17:30.',
    'Der Eingang zum Hauptgebäude liegt an der al. 3 Maja 1. An regulären Öffnungstagen ist der letzte Einlass zu den Ausstellungen um 17:30.',
  ) },
  manggha: { source: 'https://manggha.pl/en/access-admission', text: localized(
    '从科诺普尼茨卡街 26 号入馆。馆方建议在闭馆前至少 30 分钟抵达，通常是 17:30 前。',
    'Enter at Marii Konopnickiej 26. The museum recommends arriving at least 30 minutes before closing, usually by 17:30.',
    'Wejdź od ul. Marii Konopnickiej 26. Muzeum zaleca przyjście co najmniej pół godziny przed zamknięciem, zwykle do 17:30.',
    'Вход с улицы Марии Конопницкой, 26. Музей рекомендует приходить минимум за полчаса до закрытия, обычно до 17:30.',
    'Der Eingang liegt an der Marii Konopnickiej 26. Das Museum empfiehlt die Ankunft mindestens 30 Minuten vor Schließung, normalerweise bis 17:30.',
  ) },
};
