// The travel photos of the page: the same Wikimedia Commons photos the app uses (agency/public/img/credits.json in the
// app), each with its author and licence, listed in the page's footer. Some are seen only inside the app's screens and
// clip (the atoll of its first screen, the plane wing of a trip file); they are credited all the same.
export interface Photo { key: string; place: string; author: string; licence: string; page: string }

const p = (key: string, place: string, author: string, licence: string, page: string): Photo => ({ key, place, author, licence, page });

export const photos = {
  santorini: p('santorini', 'Santorini', 'Anna.Tsolidou', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Oia_-_Santorini_2019.jpg'),
  lisbon: p('lisbon', 'Lisbon', 'Jakub Hałun', 'CC BY 4.0', 'https://commons.wikimedia.org/wiki/File:View_from_Miradouro_de_Santa_Luzia,_Lisbon,_20250603_2016_9045.jpg'),
  kyoto: p('kyoto', 'Kyoto', 'Martin Falbisoner', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Kiyomizu-dera,_Kyoto,_November_2016_-01.jpg'),
  amalfi: p('amalfi', 'Positano', 'Bernard Gagnon', 'CC BY 4.0', 'https://commons.wikimedia.org/wiki/File:Positano_(Italy)_04.jpg'),
  iceland: p('iceland', 'Iceland', 'Martin Falbisoner', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Sk%C3%B3gafoss_July_2014.JPG'),
  bali: p('bali', 'Bali', 'Vyacheslav Argenberg', 'CC BY 4.0', 'https://commons.wikimedia.org/wiki/File:Rice_terraces,_Bali.jpg'),
  porto: p('porto', 'Porto', 'Jakub Hałun', 'CC BY 4.0', 'https://commons.wikimedia.org/wiki/File:View_of_Ribeira_from_Cais_de_Gaia,_20250605_1628_9890.jpg'),
  marrakech2: p('marrakech2', 'Marrakech', 'Baca12', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Mosqu%C3%A9e_de_la_Koutoubia_-_marakesh.jpg'),
  dubrovnik: p('dubrovnik', 'Dubrovnik', 'kallerna', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Dubrovnik_Old_Town_1.jpg'),
  alps: p('alps', 'Zermatt', 'Roy Egloff', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:CH.VS.Zermatt_2021-10-17_Matterhorn_8726.jpg'),
  atoll: p('atoll', 'An atoll, Maldives (the app’s first screen)', 'Matheenfaiz', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Anantara_Kihavah_-_Aerial_Hero_Shot_2024.jpg'),
  plane: p('plane', 'Above the clouds (a trip file)', 'Tobias1984', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Airplane_wing_sky_and_clouds.jpg'),
  capri: p('capri', 'Capri', 'Mайкл Гиммельфарб', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Capri_Portrait.jpg'),
};

/** The strip of destinations under the hero. */
export const strip: Photo[] = [photos.lisbon, photos.santorini, photos.kyoto, photos.amalfi, photos.iceland, photos.bali, photos.porto, photos.marrakech2, photos.dubrovnik, photos.alps, photos.capri];

export const src = (ph: Photo, small = false) => `/media/apps/trip-agency/photos/${ph.key}${small ? '-s' : ''}.webp`;

/** Every photo on the page, once, for the credits. */
export const credited: Photo[] = Object.values(photos);
