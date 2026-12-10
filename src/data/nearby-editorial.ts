import type { Locale } from '@/i18n/routing';
import data from './nearby-editorial.json';

const editorial: Record<string, Record<Locale, { history: string; photoTip: string }>> = data;

export const editorialLabels = {
  zh: { about: '景点简介', visit: '游览建议', photography: '拍摄机位', photoQuestion: '从哪里拍最合适？', historyQuestion: '到现场先留意什么？', map: '在 Google 地图查看', home: '周边游览', city: '克拉科夫市景点信息' },
  en: { about: 'About', visit: 'Plan your visit', photography: 'Photo spots', photoQuestion: 'Where is a good place for a photo?', historyQuestion: 'What should I look for first?', map: 'Find on Google Maps', home: 'Explore nearby', city: 'Kraków visitor information' },
  pl: { about: 'O miejscu', visit: 'Zaplanuj wizytę', photography: 'Miejsca do zdjęć', photoQuestion: 'Skąd najlepiej zrobić zdjęcie?', historyQuestion: 'Na co najpierw zwrócić uwagę?', map: 'Zobacz w Mapach Google', home: 'Zwiedzaj okolicę', city: 'Informacje turystyczne Krakowa' },
  ru: { about: 'О месте', visit: 'Советы для посещения', photography: 'Точки съёмки', photoQuestion: 'Откуда лучше фотографировать?', historyQuestion: 'На что обратить внимание сначала?', map: 'Открыть в Google Картах', home: 'Прогулки по окрестностям', city: 'Информация для гостей Кракова' },
  de: { about: 'Über den Ort', visit: 'Besuch planen', photography: 'Fotostandorte', photoQuestion: 'Von wo gelingt ein gutes Foto?', historyQuestion: 'Worauf lohnt sich zuerst ein Blick?', map: 'In Google Maps ansehen', home: 'Ausflüge in der Nähe', city: 'Besucherinformationen der Stadt Krakau' },
} satisfies Record<Locale, Record<string, string>>;

export function getPlaceEditorial(slug: string, locale: Locale) {
  return editorial[slug][locale];
}

const roadAuthority = 'Zarząd Dróg Miasta Krakowa';
const jewishCommunity = 'Gmina Wyznaniowa Żydowska w Krakowie';

export const management: Record<string, { name: string; url: string }> = {
  'st-joseph-church': { name: 'Parafia św. Józefa w Krakowie-Podgórzu', url: 'https://jozef.diecezja.pl/kontakt/' },
  'st-benedict-church': { name: 'Parafia św. Józefa w Krakowie-Podgórzu', url: 'https://www.bip.krakow.pl/plik.php?mode=shw&new=t&wer=0&zid=585961#page=144' },
  'st-benedict-fort': { name: 'Zarząd Budynków Komunalnych w Krakowie', url: 'https://zbk-krakow.pl/instcbi/218917/inst/39057/2482/Fort-nr-31-quot-Sw-Benedykt-quot.html' },
  'liban-quarry': { name: 'Zarząd Zieleni Miejskiej w Krakowie', url: 'https://www.krakow.pl/getHtml?dok_id=290276' },
  'ghetto-heroes-square': { name: roadAuthority, url: 'https://zdmk.krakow.pl/nasze-dzialania/zielone-kwatery-na-placu-bohaterow-getta-rownowaga-miedzy-pamiecia-a-codziennoscia/' },
  'bernatek-footbridge': { name: roadAuthority, url: 'https://radiokrakow.pl/wiadomosci/krakow/polowa-prac-na-kladce-ojca-bernatka-zostala-wykonana/154659' },
  'pilsudski-bridge': { name: roadAuthority, url: 'https://zdmk.krakow.pl/nasze-dzialania/trwalosc-zabezpieczenia-mostu-pilsudskiego-okreslona-na-25-lat/' },
  'corpus-christi-basilica': { name: 'Parafia Bożego Ciała w Krakowie', url: 'https://diecezja.pl/parafie/krakow-parafia-bozego-ciala/' },
  'st-catherine-church': { name: 'Parafia św. Katarzyny Aleksandryjskiej w Krakowie', url: 'https://diecezja.pl/parafie/krakow-parafia-sw-katarzyny-aleksandryjskiej/' },
  'wolnica-square': { name: 'Gmina Miejska Kraków', url: 'https://kontakt.krakow.pl/c/document_library/get_file?groupId=536063&uuid=3640ab97-98a4-d31f-3f23-c4a6beacfc43#page=2' },
  'isaac-synagogue': { name: jewishCommunity, url: 'https://lovekrakow.pl/koniec-dlugiej-przerwy-na-kazimierzu-synagoga-izaaka-ponownie-dostepna' },
  'remuh-synagogue': { name: jewishCommunity, url: 'https://gwzkrakow.pl/en/basic-information/' },
  'kupa-synagogue': { name: jewishCommunity, url: 'https://gwzkrakow.pl/en/synagogues/' },
  'tempel-synagogue': { name: jewishCommunity, url: 'https://gwzkrakow.pl/en/basic-information/' },
  'new-jewish-cemetery': { name: jewishCommunity, url: 'https://gwzkrakow.pl/en/cemeteries/' },
  'popper-synagogue': { name: 'Księgarnia Wydawnictwa Austeria', url: 'https://austeria.pl/w-synagodze-poppera-przy-ul-szerokiej-16/' },
  'plac-nowy': { name: 'Przedsiębiorstwo Handlowo-Usługowe „Kazimierz” Sp. z o.o.', url: 'https://www.bip.krakow.pl/?bip_id=1&mmi=10163' },
  'st-adalbert': { name: 'Rektorat św. Wojciecha Biskupa i Męczennika', url: 'https://diecezja.pl/parafie/krakow-rektorat-kosciola-sw-wojciecha-bm/' },
  'st-florian-church': { name: 'Parafia św. Floriana w Krakowie', url: 'https://diecezja.pl/parafie/krakow-parafia-sw-floriana/' },
  'holy-cross-church': { name: 'Parafia Świętego Krzyża w Krakowie', url: 'https://diecezja.pl/parafie/krakow-parafia-swietego-krzyza/' },
  'st-anne-church': { name: 'Parafia św. Anny w Krakowie', url: 'https://diecezja.pl/parafie/krakow-parafia-sw-anny/' },
  'st-peter-paul': { name: 'Parafia Wszystkich Świętych w Krakowie', url: 'https://katecheza.diecezja.pl/parafie/krakow-parafia-wszystkich-swietych/' },
  'st-andrew-church': { name: 'Klasztor Sióstr Klarysek w Krakowie', url: 'https://diecezja.pl/parafie/kosciol-sw-andrzeja-apostola/' },
  blonia: { name: 'Zarząd Zieleni Miejskiej w Krakowie', url: 'https://www.bip.krakow.pl/_inc/rada/uchwaly/show_pdf.php?id=131760#page=3' },
};

export const localVisitorInfo: Record<string, string> = {
  'popper-synagogue': 'https://krakow.pl/instcbi/1284/inst/10979/801/Synagoga-Poppera.html',
  'high-synagogue': 'https://www.krakow.pl/aktualnosci/224779%2C33%2Ckomunikat%2Cwybieramy_najlepsze_ksiegarnie.html',
  'podgorze-market-square': 'https://www.dzielnica13.krakow.pl/dzielnica/piekno-podgorza?start=12',
};
