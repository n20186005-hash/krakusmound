import type { Locale } from '@/i18n/routing';

const reviewDate = '2026-12-10';

type Review = { url: string; score: number; count: number };

export const reviewsByPlace: Partial<Record<string, Review>> = {
  'bednarski-park': { url: 'https://www.tripadvisor.com/Attraction_Review-g274772-d6001379-Reviews-Bednarski_Park-Krakow_Lesser_Poland_Province_Southern_Poland.html', score: 4.5, count: 22 },
  'mocak': { url: 'https://www.tripadvisor.com/Attraction_Review-g274772-d2716352-Reviews-MOCAK_Museum_of_Contemporary_Art_in_Krakow-Krakow_Lesser_Poland_Province_Southern.html', score: 4.3, count: 553 },
  'cricoteka': { url: 'https://www.tripadvisor.com/Attraction_Review-g274772-d9568220-Reviews-Cricoteka_Centre_for_Documentation_of_the_Art_of_Tadeusz_Kantor-Krakow_Lesser_Pol.html', score: 4.1, count: 17 },
  'galicia-jewish-museum': { url: 'https://www.tripadvisor.com/Attraction_Review-g274772-d593293-Reviews-Galicia_Jewish_Museum-Krakow_Lesser_Poland_Province_Southern_Poland.html', score: 4.4, count: 630 },
  'bernatek-footbridge': { url: 'https://www.tripadvisor.com/Attraction_Review-g274772-d4065020-Reviews-Father_Bernatek_Footbridge-Krakow_Lesser_Poland_Province_Southern_Poland.html', score: 4.3, count: 418 },
  'old-synagogue': { url: 'https://www.tripadvisor.com/Attraction_Review-g274772-d276741-Reviews-Muzeum_Krakowa_Stara_Synagoga-Krakow_Lesser_Poland_Province_Southern_Poland.html', score: 4, count: 478 },
  'schindler-factory': { url: 'https://www.tripadvisor.com/Attraction_Review-g274772-d647063-Reviews-Fabryka_Emalia_Oskara_Schindlera-Krakow_Lesser_Poland_Province_Southern_Poland.html', score: 4.3, count: 17661 },
  'ghetto-heroes-square': { url: 'https://www.tripadvisor.com/Attraction_Review-g274772-d4872725-Reviews-Plac_Bohaterow_Getta-Krakow_Lesser_Poland_Province_Southern_Poland.html', score: 4.4, count: 1607 },
  'eagle-pharmacy': { url: 'https://www.tripadvisor.com/Attraction_Review-g274772-d23985110-Reviews-Apteka_Pod_Orlem-Krakow_Lesser_Poland_Province_Southern_Poland.html', score: 4.3, count: 4 },
  'st-joseph-church': { url: 'https://www.tripadvisor.com/Attraction_Review-g274772-d4059077-Reviews-Church_of_St_Joseph-Krakow_Lesser_Poland_Province_Southern_Poland.html', score: 4.6, count: 127 },
  'liban-quarry': { url: 'https://www.tripadvisor.com/Attraction_Review-g274772-d15207566-Reviews-Kamieniolom_Liban-Krakow_Lesser_Poland_Province_Southern_Poland.html', score: 4.3, count: 4 },
  'podgorze-market-square': { url: 'https://www.tripadvisor.com/Attraction_Review-g274772-d24889079-Reviews-Rynek_Podgorski-Krakow_Lesser_Poland_Province_Southern_Poland.html', score: 4.8, count: 4 },
  'pilsudski-bridge': { url: 'https://www.tripadvisor.com/Attraction_Review-g274772-d12568602-Reviews-Marshal_Jozef_Pilsudski_Bridge-Krakow_Lesser_Poland_Province_Southern_Poland.html', score: 3.9, count: 18 },
  'remuh-synagogue': { url: 'https://www.tripadvisor.com.sg/Attraction_Review-g274772-d276746-Reviews-Remuh_Synagogue-Krakow_Lesser_Poland_Province_Southern_Poland.html', score: 3.7, count: 337 },
  'kupa-synagogue': { url: 'https://www.tripadvisor.com/Attraction_Review-g274772-d12788867-Reviews-Kupa_Synagogue_Synagoga_Kupa-Krakow_Lesser_Poland_Province_Southern_Poland.html', score: 4.3, count: 23 },
  'high-synagogue': { url: 'https://www.tripadvisor.com/Attraction_Review-g274772-d276747-Reviews-High_Synagogue-Krakow_Lesser_Poland_Province_Southern_Poland.html', score: 3.9, count: 24 },
  'new-jewish-cemetery': { url: 'https://www.tripadvisor.com/Attraction_Review-g274772-d807871-Reviews-New_Jewish_Cemetery-Krakow_Lesser_Poland_Province_Southern_Poland.html', score: 4.3, count: 124 },
  'wawel-royal-castle': { url: 'https://www.tripadvisor.com.sg/Attraction_Review-g274772-d276748-Reviews-Wawel_Royal_Castle-Krakow_Lesser_Poland_Province_Southern_Poland.html', score: 4.3, count: 11004 },
  'wawel-cathedral': { url: 'https://www.tripadvisor.com/Attraction_Review-g274772-d276749-Reviews-Wawel_Cathedral-Krakow_Lesser_Poland_Province_Southern_Poland.html', score: 4.5, count: 6001 },
};

type MapListing = { placeId?: string; url?: string; score?: number; count?: number };

const mapListings: Partial<Record<string, MapListing>> = {
  'jordana-park': { placeId: 'ChIJD8vud6FbFkcRXS1zCjimoa4' },
  blonia: { placeId: 'ChIJ9QITtJhbFkcRx-jRTeHpdLo' },
  'national-museum': { placeId: 'ChIJXagf6ApbFkcRWuithnXAZTk' },
  'bednarski-park': { placeId: 'ChIJ12hvZVtbFkcRfpDYbW520Ww' },
  'eagle-pharmacy': { placeId: 'ChIJ34YvSURbFkcRRrFRmfKUu-s' },
  'bernatek-footbridge': { placeId: 'ChIJj0RvqkNbFkcRg58zQlwK0ss' },
  'old-synagogue': { placeId: 'ChIJselQM0BbFkcRRNtlrwTACk4' },
  'wawel-royal-castle': { placeId: 'ChIJ9Rk2BW1bFkcRmKV_1sTfuaw' },
  'salwator-church': { placeId: 'ChIJ_9C5rZ1bFkcREbkd0RUzSMs', score: 4.7, count: 195 },
  'kosciuszko-mound': { placeId: 'ChIJnYyClpFbFkcRM1wE20RBCGc', score: 4.7 },
  'st-benedict-church': { placeId: 'ChIJn8P-9E9bFkcRWkTft__g-RU', score: 4.7, count: 373 },
  'st-benedict-fort': { placeId: 'ChIJUZTSeeBbFkcRJcBqiatUG6A' },
  'old-podgorze-cemetery': { placeId: 'ChIJmekGlllbFkcRxL2VOE49Gak', score: 4.7, count: 47 },
  'museum-of-podgorze': { placeId: 'ChIJkTsLh09bFkcRGSLoWy5U_WE' },
  'ethnographic-museum': { placeId: 'ChIJfSHv6GlbFkcR-JYUCj7vEos' },
  'engineering-museum': { placeId: 'ChIJE6cB8UFbFkcRdUbFyONvAq8' },
  'isaac-synagogue': { placeId: 'ChIJyVZWdmpbFkcR2-tw78DfHcs', score: 4.5, count: 343 },
  'tempel-synagogue': { placeId: 'ChIJldiq-2pbFkcRT5gXe67mMLY', score: 4.2, count: 1919 },
  'popper-synagogue': { placeId: 'ChIJ_3X_L0BbFkcRZ6I-lQO9uiY' },
  'plac-nowy': { url: 'https://www.google.com/maps?cid=8198083026094069086' },
  'wolnica-square': { url: 'https://www.google.com/maps?cid=7675384407285242000' },
  'corpus-christi-basilica': { url: 'https://www.google.com/maps?cid=1095266165835926138', score: 4.8, count: 4189 },
  'st-catherine-church': { url: 'https://www.google.com/maps?cid=1127305863588054178', score: 4.7, count: 960 },
  skalka: { placeId: 'ChIJXyavIGlbFkcRGGC9P9aiYTs', score: 4.7, count: 3646 },
  manggha: { placeId: 'ChIJF4FqFm5bFkcRh71dBn7SdpA' },
  'sandomierska-tower': { placeId: 'ChIJU6tdtm1bFkcRAa3IbTJ-WQc' },
  'dragons-den': { placeId: 'ChIJ96dOkG1bFkcRGqZOv1nYNFk' },
};

export function getMapListing(slug: string, query: string) {
  const listing = mapListings[slug];
  if (!listing) return undefined;

  const url = listing.url ?? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}&query_place_id=${listing.placeId}`;
  const review = listing.score !== undefined && listing.count !== undefined
    ? { url, score: listing.score, count: listing.count }
    : undefined;
  return { url, review, score: listing.score };
}

export function formatReview(review: Review, locale: Locale) {
  const formatter = new Intl.NumberFormat(locale, { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  return `${formatter.format(review.score)}/5 (${new Intl.NumberFormat(locale).format(review.count)})`;
}

export function formatReviewDate(locale: Locale) {
  return new Intl.DateTimeFormat(locale, { dateStyle: 'medium', timeZone: 'UTC' }).format(new Date(reviewDate));
}
