export interface Place {
  /** Must match `country` in data/universities, it feeds the explorer filter. */
  country: string;
  label: string;
  campus: string;
  image: string;
  lat: number;
  lon: number;
  /** Where the globe label sits relative to its city, in px. */
  offset: [number, number];
  credit: { title: string; author: string; source: string; license: string; licenseUrl: string };
}

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;
const cc = (path: string) => `https://creativecommons.org/licenses/${path}`;

/** In flight order: west from New Delhi. */
export const places: Place[] = [
  {
    country: 'United Arab Emirates', label: 'Dubai', campus: 'University of Birmingham Dubai',
    image: '/images/universities/university-of-birmingham-dubai.webp', lat: 25.2, lon: 55.3, offset: [-8, 54],
    credit: { title: 'University of Birmingham Dubai', author: 'Hopkins Architects', source: commons('University_of_Birmingham_Dubai.jpg'), license: 'CC BY 4.0', licenseUrl: cc('by/4.0') },
  },
  {
    country: 'Italy', label: 'Italy', campus: 'Palazzo Bo, Padua',
    image: '/images/palazzo-bo.webp', lat: 45.4, lon: 11.9, offset: [64, 40],
    credit: { title: 'Palazzo Bo, Padua', author: 'Didier Descouens', source: commons('Palazzo_Bo_(Padua).jpg'), license: 'CC BY-SA 4.0', licenseUrl: cc('by-sa/4.0') },
  },
  {
    country: 'Switzerland', label: 'Switzerland', campus: 'EPFL, Lausanne',
    image: '/images/universities/epfl-ecole-polytechnique-federale-de-lausanne.webp', lat: 46.5, lon: 6.6, offset: [-64, 74],
    credit: { title: 'EPFL campus', author: 'Mediacom EPFL', source: commons('EPFL_campus_2017.jpg'), license: 'CC BY-SA 4.0', licenseUrl: cc('by-sa/4.0') },
  },
  {
    country: 'France', label: 'France', campus: 'Sorbonne University, Paris',
    image: '/images/universities/sorbonne-university.webp', lat: 48.85, lon: 2.35, offset: [-104, 22],
    credit: { title: 'Chapelle Sainte-Ursule de la Sorbonne', author: 'Moonik', source: commons('Chapelle_Sainte-Ursule_de_la_Sorbonne,_Paris_001.jpg'), license: 'CC BY-SA 3.0', licenseUrl: cc('by-sa/3.0') },
  },
  {
    country: 'Germany', label: 'Germany', campus: 'Heidelberg',
    image: '/images/heidelberg.webp', lat: 49.4, lon: 8.7, offset: [74, -34],
    credit: { title: 'Heidelberg panorama', author: 'GTI', source: commons('Heidelberg_Panorama.jpg'), license: 'CC BY 3.0', licenseUrl: cc('by/3.0') },
  },
  {
    country: 'Ireland', label: 'Ireland', campus: 'Trinity College Dublin',
    image: '/images/trinity-college.webp', lat: 53.3, lon: -6.3, offset: [-70, -44],
    credit: { title: 'Trinity College, Dublin', author: 'Berthold Werner', source: commons('Dublin_Trinity_College_BW_2025-09-09_12-34-38_stitch.jpg'), license: 'CC BY-SA 4.0', licenseUrl: cc('by-sa/4.0') },
  },
  {
    country: 'Canada', label: 'Canada', campus: 'University of British Columbia',
    image: '/images/universities/university-of-british-columbia.webp', lat: 49.3, lon: -123.2, offset: [-20, -52],
    credit: { title: 'Irving K. Barber Library, UBC', author: 'CjayD', source: commons('Irving_K._Barber_Library.jpg'), license: 'CC BY 2.0', licenseUrl: cc('by/2.0') },
  },
  {
    country: 'USA', label: 'United States', campus: 'Harvard University',
    image: '/images/universities/harvard-university.webp', lat: 42.4, lon: -71.1, offset: [46, 50],
    credit: { title: 'Memorial Hall, Harvard', author: 'chensiyuan', source: commons('Sanders_theater_2009y.JPG'), license: 'CC BY-SA 4.0', licenseUrl: cc('by-sa/4.0') },
  },
];

export const origin = { lat: 28.6, lon: 77.2 };
