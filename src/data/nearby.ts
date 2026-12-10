import { routing, type Locale } from '@/i18n/routing';
import data from './nearby-places.json';

export const places = data;
export type Place = (typeof places)[number];
export const baseUrl = 'https://krakusmound.com';

export const labels = {
  zh: ['周边景点', '从克拉库斯丘走进波德古热、扎布沃切、卡齐米日与克拉科夫老城。', '景点地址', '交通与地图', '游客评分与评价', '查看营业时间及票价', '管理主体', '实景照片', '游览路线', '查看公交和电车路线', '更多周边景点'],
  en: ['Nearby attractions', 'Explore Podgórze, Zabłocie, Kazimierz and the Old Town from Krakus Mound.', 'Address', 'Directions and map', 'Visitor ratings and reviews', 'Check hours and admission', 'Operator', 'Photo of the site', 'Visit route', 'Find a bus or tram route', 'More nearby attractions'],
  pl: ['Atrakcje w okolicy', 'Odkryj Podgórze, Zabłocie, Kazimierz i Stare Miasto, zaczynając od kopca Krakusa.', 'Adres', 'Dojazd i mapa', 'Oceny i opinie odwiedzających', 'Sprawdź godziny i ceny biletów', 'Zarządca', 'Zdjęcie miejsca', 'Trasa zwiedzania', 'Znajdź autobus lub tramwaj', 'Więcej atrakcji w okolicy'],
  ru: ['Достопримечательности рядом', 'От кургана Крака отправляйтесь в Подгуже, Заблоче, Казимеж и Старый город.', 'Адрес', 'Проезд и карта', 'Оценки и отзывы посетителей', 'Часы работы и билеты', 'Управляющая организация', 'Фотография места', 'Маршрут осмотра', 'Найти автобус или трамвай', 'Другие места поблизости'],
  de: ['Sehenswürdigkeiten in der Nähe', 'Entdecke vom Krakus-Hügel aus Podgórze, Zabłocie, Kazimierz und die Altstadt.', 'Adresse', 'Anfahrt und Karte', 'Bewertungen und Erfahrungen', 'Öffnungszeiten und Eintritt prüfen', 'Betreiber', 'Foto des Ortes', 'Besuchsroute', 'Bus- oder Straßenbahnverbindung suchen', 'Weitere Ziele in der Nähe'],
} satisfies Record<Locale, string[]>;

export function alternates(path: string, locale: Locale) {
  return {
    canonical: `${baseUrl}/${locale}${path}`,
    languages: {
      ...Object.fromEntries(routing.locales.map(lang => [lang, `${baseUrl}/${lang}${path}`])),
      'x-default': `${baseUrl}/pl${path}`,
    },
  };
}

export function placeQuery(place: Place) {
  return `${place.names.pl}, ${place.address}, Kraków, Poland`;
}

export function placeMap(place: Place) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(placeQuery(place))}`;
}

export const visitLabels = {
  zh: ['常见问题', '导航时输入什么名称？', '怎样搭乘公共交通？', '接下来去哪里？', '开放时间和门票在哪里查？', '在哪里看游客评价？', '开放时间', '步行前往'],
  en: ['Frequently asked questions', 'Which name should I enter in maps?', 'How do I get there by public transport?', 'Where can I go next?', 'Where can I check current hours and ticket prices?', 'Where can I find visitor reviews?', 'Opening hours', 'Walk to the next stop'],
  pl: ['Często zadawane pytania', 'Jaką nazwę wpisać w mapie?', 'Jak dojechać komunikacją miejską?', 'Dokąd pójść dalej?', 'Gdzie sprawdzić godziny i ceny biletów?', 'Gdzie znaleźć opinie odwiedzających?', 'Godziny otwarcia', 'Przejdź do kolejnego miejsca'],
  ru: ['Частые вопросы', 'Какое название ввести в навигаторе?', 'Как доехать общественным транспортом?', 'Куда пойти дальше?', 'Где узнать часы работы и цены на билеты?', 'Где почитать отзывы посетителей?', 'Часы работы', 'Пешком до следующей остановки'],
  de: ['Häufige Fragen', 'Welchen Namen gebe ich in die Karte ein?', 'Wie komme ich mit öffentlichen Verkehrsmitteln hin?', 'Wohin kann ich anschließend gehen?', 'Wo finde ich Öffnungszeiten und Eintrittspreise?', 'Wo finde ich Besucherbewertungen?', 'Öffnungszeiten', 'Zu Fuß zum nächsten Ziel'],
} satisfies Record<Locale, string[]>;

const tueToSun = ['周二至周日 11:00–19:00', 'Tue–Sun 11:00–19:00', 'Wt.–niedz. 11:00–19:00', 'Вт.–вс. 11:00–19:00', 'Di.–So. 11:00–19:00'];
const hoursByPlace: Record<string, string[]> = {
  mocak: tueToSun,
  cricoteka: tueToSun,
  'kl-plaszow': ['露天展览全天免费，建议天黑前参观。', 'The outdoor exhibition is always open and free. Visit before dusk.', 'Wystawa plenerowa jest czynna całą dobę i bezpłatna. Zaplanuj zwiedzanie przed zmrokiem.', 'Выставка под открытым небом доступна круглосуточно и бесплатно. Приходите до наступления темноты.', 'Die Freiluftausstellung ist jederzeit geöffnet und kostenlos. Plane den Besuch vor Einbruch der Dunkelheit.'],
};

export function openingHours(place: Place, locale: Locale) {
  return hoursByPlace[place.slug]?.[routing.locales.indexOf(locale)];
}
