import type { LanguageData, Region, EgidsLevel, ReasonForDecline } from './types';
import { EGIDS_CONFIG } from './types';

type DeclineCategory = ReasonForDecline['category'];

function hashStr(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}

function mulberry32(seed: number) {
  return () => {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const QUALIFIERS = [
  'Northern', 'Southern', 'Eastern', 'Western', 'Upper', 'Lower', 'Central',
  'Coastal', 'Mountain', 'Plains', 'Island', 'Forest', 'River', 'Valley', 'Lake', 'Old',
];

const LEVEL_DIST: { level: EgidsLevel; count: number }[] = [
  { level: '10', count: 108 },
  { level: '9', count: 79 },
  { level: '8b', count: 94 },
  { level: '8a', count: 109 },
  { level: '7', count: 129 },
  { level: '6b', count: 112 },
];
const PER_REGION = LEVEL_DIST.reduce((s, l) => s + l.count, 0);

function speakerCountForLevel(level: EgidsLevel, rand: () => number): number {
  switch (level) {
    case '10': return 0;
    case '9': return 0;
    case '8b': return 1 + Math.floor(rand() * 8);
    case '8a': return 10 + Math.floor(rand() * 490);
    case '7': return 500 + Math.floor(rand() * 9500);
    case '6b': {
      const r = rand();
      if (r < 0.7) return 1000 + Math.floor(rand() * 49000);
      if (r < 0.95) return 50000 + Math.floor(rand() * 200000);
      return 250000 + Math.floor(rand() * 750000);
    }
  }
}

const DECLINE_TEMPLATES: Record<DeclineCategory, string[]> = {
  'Colonial Policy': [
    'Colonial administration imposed the dominant national language as the sole medium of government and schooling, displacing {name} from public life.',
    'European settlers expropriated ancestral lands, fragmenting the communities that sustained {name}.',
    'Colonial-era legislation criminalized Indigenous languages in courts and schools, pushing {name} out of official use.',
  ],
  'Forced Assimilation': [
    'Government boarding schools punished children for speaking {name}, severing intergenerational transmission for multiple families.',
    'State assimilation policies mandated the national language in all public contexts, stigmatizing {name} as backward.',
    'Residential school systems removed children from their families, preventing the transmission of {name}.',
  ],
  'Economic Displacement': [
    'The shift from subsistence to wage economy drew speakers to urban centers where the national language dominates, leaving {name} without a daily domain.',
    'Integration into the regional market economy created strong pressure to adopt the dominant language for employment, marginalizing {name}.',
    'Land loss and economic restructuring forced speakers to migrate, breaking up the speech communities that sustained {name}.',
  ],
  'Global Dominance': [
    'National-language media, schooling, and employment increasingly dominate daily life, leaving little space for {name}.',
    'The prestige of the dominant language in education and technology has made {name} seem economically unnecessary to younger generations.',
    'Mass media and internet content in the national language have saturated daily life, leaving no domain where {name} is essential.',
  ],
  'Urbanization': [
    'Rural-to-urban migration dispersed the speech community, replacing {name} with the national language in the home.',
    'Growth of regional towns drew younger speakers away from villages where {name} was the daily language.',
    'Urban resettlement programs relocated speakers into mixed-language communities, accelerating the shift away from {name}.',
  ],
  'War & Conflict': [
    'Armed conflict devastated the region where {name} was spoken, killing or displacing the majority of its speakers.',
    'Post-war relocation and border changes fragmented the speech community, preventing transmission of {name} to the next generation.',
    'Military occupation and forced displacement destroyed the social networks that sustained {name}.',
  ],
};

const REVITALIZATION_TEMPLATES: Partial<Record<EgidsLevel, string[]>> = {
  '9': [
    'Community organizations maintain a digital archive and offer occasional classes using historical recordings.',
    'A local cultural center documents {name} from archival materials and runs reclamation workshops.',
    'Tribal elders and linguists have produced a {name} dictionary and phrasebook from archival sources.',
  ],
  '8b': [
    'Elders and community members run weekly language classes; a digital archive preserves oral texts.',
    'A community language project documents {name} with the last speakers and produces teaching materials.',
    'Local schools offer {name} as an elective, supported by elder-led recordings and a community dictionary.',
  ],
  '8a': [
    'A language nest program and community classes produce new speakers; the local school offers {name} as a subject.',
    'Community organizations run immersion weekends and maintain a digital learning portal for {name}.',
    'A bilingual education program and elder-led classes support ongoing transmission of {name}.',
  ],
  '7': [
    'Bilingual education programs, community radio, and digital resources support ongoing use of {name}.',
    'The language is recognized in regional education policy; community classes and a mobile app support learners.',
    'Cultural associations produce {name} media content and run summer immersion camps for youth.',
  ],
  '6b': [
    'The language is used in local media and recognized in education policy; immersion schools produce new speakers.',
    'Community language programs, digital resources, and cultural festivals support ongoing vitality of {name}.',
    'The language has official regional status and is taught in schools; a growing body of digital materials exists.',
  ],
};

// Rough centroids for country matching — used to pick the correct country
// from an anchor's candidate list based on the jittered coordinates.
const COUNTRY_CENTERS: Record<string, [number, number]> = {
  // Americas
  'United States': [40, -100], 'Canada': [56, -106], 'Mexico': [23, -102],
  'Guatemala': [15, -90], 'Brazil': [-10, -53], 'Peru': [-10, -76],
  'Colombia': [4, -73], 'Bolivia': [-17, -65], 'Argentina': [-35, -65],
  'Chile': [-35, -71], 'Venezuela': [8, -66], 'Ecuador': [-1, -78],
  // Africa
  'Ethiopia': [9, 40], 'Kenya': [0, 38], 'Tanzania': [-6, 35],
  'Uganda': [1, 32], 'South Sudan': [7, 30], 'Sudan': [15, 30],
  'Nigeria': [9, 8], 'Cameroon': [6, 12], 'Chad': [15, 19],
  'Central African Republic': [7, 21], 'DR Congo': [-2, 23],
  'Namibia': [-22, 17], 'Botswana': [-22, 24], 'South Africa': [-30, 24],
  'Mali': [17, -4], 'Burkina Faso': [12, -2], 'Ghana': [8, -1],
  "Côte d\u2019Ivoire": [8, -5], 'Senegal': [14, -14], 'Guinea': [10, -11],
  // Asia
  'Japan': [36, 138], 'Russia': [60, 100], 'Mongolia': [47, 105],
  'China': [35, 105], 'Taiwan': [24, 121], 'India': [22, 79],
  'Nepal': [28, 84], 'Bhutan': [27, 90], 'Myanmar': [20, 96],
  'Vietnam': [16, 108], 'Laos': [18, 105], 'Cambodia': [13, 105],
  'Thailand': [15, 101], 'Indonesia': [-2, 118], 'Malaysia': [4, 102],
  'Philippines': [13, 122], 'Pakistan': [30, 70], 'Kazakhstan': [48, 67],
  'Turkey': [39, 35], 'Georgia': [42, 44],
  // Europe
  'United Kingdom': [54, -3], 'Ireland': [53, -8], 'France': [47, 2],
  'Spain': [40, -4], 'Italy': [42, 12], 'Switzerland': [47, 8],
  'Austria': [47, 14], 'Finland': [64, 26], 'Estonia': [59, 25],
  'Sweden': [62, 15], 'Norway': [62, 10], 'Latvia': [57, 25],
  'Lithuania': [55, 24], 'Germany': [51, 10], 'Poland': [52, 19],
  'Romania': [46, 25], 'Hungary': [47, 19], 'Moldova': [47, 29],
  // Oceania
  'Australia': [-25, 134], 'Papua New Guinea': [-6, 145],
  'Solomon Islands': [-9, 160], 'Vanuatu': [-17, 168],
  'New Caledonia': [-22, 166], 'Fiji': [-18, 178],
  'New Zealand': [-41, 174],
  // Additional
  'Paraguay': [-23, -58], 'Portugal': [40, -8], 'Greece': [39, 22],
  'Belgium': [51, 4], 'Netherlands': [52, 5], 'Denmark': [56, 9],
  'Croatia': [45, 15], 'Serbia': [44, 21], 'Albania': [41, 20],
  'Czechia': [49.8, 15.5], 'Slovakia': [48.7, 19.7], 'Slovenia': [46.1, 14.8],
  'Bosnia and Herzegovina': [44, 18], 'Bulgaria': [42.7, 25.2],
  'Montenegro': [42.7, 19.4], 'North Macedonia': [41.6, 21.7],
  'Luxembourg': [49.8, 6.1], 'Andorra': [42.5, 1.5], 'San Marino': [43.9, 12.5],
  'Malta': [35.9, 14.4], 'Liechtenstein': [47.2, 9.6],
  'Belarus': [53.7, 27.9], 'Ukraine': [49, 32], 'Lithuania': [55.3, 24],
  'Iceland': [64.9, -19], 'Greenland': [72, -40],
  // Additional for anchor coverage
  'Czechia': [49.8, 15.5], 'Slovakia': [48.7, 19.7], 'Slovenia': [46.1, 14.8],
  'Bosnia and Herzegovina': [44, 18], 'Bulgaria': [42.7, 25.2],
  'Montenegro': [42.7, 19.4], 'North Macedonia': [41.6, 21.7],
  'Luxembourg': [49.8, 6.1], 'Andorra': [42.5, 1.5], 'San Marino': [43.9, 12.5],
  'Malta': [35.9, 14.4], 'Liechtenstein': [47.2, 9.6],
  'Belarus': [53.7, 27.9], 'Ukraine': [49, 32],
  'Armenia': [40.3, 45], 'Azerbaijan': [40.4, 47.6], 'Syria': [35, 38],
  'Afghanistan': [33, 65], 'Bangladesh': [24, 90], 'Mongolia': [47, 105],
  'Egypt': [26, 30], 'Eritrea': [15.3, 39.9], 'Angola': [-12, 18],
  'Congo': [-1, 15], 'Zimbabwe': [-20, 30], 'Zambia': [-13, 28],
  'Lesotho': [-29.6, 28.2], 'Gambia': [13.4, -15.3],
  'Sierra Leone': [8.5, -11.8], 'Liberia': [6.5, -9.5],
  'Guinea-Bissau': [12, -15], 'Mauritania': [20, -10],
  'Niger': [17, 8], 'Benin': [9.3, 2.3], 'Togo': [8.6, 0.8],
  'Panama': [9, -80], 'Guyana': [5, -59], 'Suriname': [4, -56],
  'Malawi': [-13, 34], 'Mozambique': [-18, 35],
};

function nearestCountry(lat: number, lng: number, candidates: string[]): string {
  let best = candidates[0];
  let bestDist = Infinity;
  for (const c of candidates) {
    const center = COUNTRY_CENTERS[c];
    if (!center) continue;
    const d = (lat - center[0]) ** 2 + (lng - center[1]) ** 2;
    if (d < bestDist) { bestDist = d; best = c; }
  }
  return best;
}

interface AnchorPoint {
  lat: number;
  lng: number;
  spread: number;
  countries: string[];
}

interface RegionCfg {
  baseNames: string[];
  families: string[];
  countries: string[];
  anchors: AnchorPoint[];
  declinePool: DeclineCategory[];
  characteristics: string[];
}

// Pinned locations for historically-known languages in the generated lists.
// These get their real-world coordinates and country instead of a random anchor.
const PINNED_LOCATIONS: Record<string, { lat: number; lng: number; country: string }> = {
  // Americas
  'Eyak': { lat: 60.2, lng: -145.0, country: 'United States' },
  'Tlingit': { lat: 57.0, lng: -133.0, country: 'United States' },
  'Haida': { lat: 53.0, lng: -132.0, country: 'Canada' },
  'Inupiaq': { lat: 69.0, lng: -156.0, country: 'United States' },
  'Yupik': { lat: 62.0, lng: -165.0, country: 'United States' },
  'Navajo': { lat: 35.3, lng: -109.4, country: 'United States' },
  'Cherokee': { lat: 35.6, lng: -83.2, country: 'United States' },
  'Choctaw': { lat: 32.0, lng: -89.0, country: 'United States' },
  'Creek': { lat: 33.0, lng: -86.0, country: 'United States' },
  'Ojibwe': { lat: 47.0, lng: -92.0, country: 'Canada' },
  'Cree': { lat: 53.0, lng: -105.0, country: 'Canada' },
  'Beothuk': { lat: 48.0, lng: -55.0, country: 'Canada' },
  'Lenape': { lat: 40.5, lng: -75.0, country: 'United States' },
  'Mohawk': { lat: 43.0, lng: -74.0, country: 'Canada' },
  'Comanche': { lat: 33.0, lng: -101.0, country: 'United States' },
  'Kiowa': { lat: 35.0, lng: -99.0, country: 'United States' },
  'Yanomami': { lat: 2.0, lng: -63.0, country: 'Brazil' },
  'Wayuu': { lat: 11.5, lng: -72.0, country: 'Colombia' },
  'Yagua': { lat: -3.5, lng: -73.0, country: 'Peru' },
  // Africa
  'Khoekhoe': { lat: -24.5, lng: 18.0, country: 'Namibia' },
  'Hadza': { lat: -3.5, lng: 35.0, country: 'Tanzania' },
  'Sandawe': { lat: -5.5, lng: 36.0, country: 'Tanzania' },
  'Fula': { lat: 14.0, lng: -10.0, country: 'Senegal' },
  'Wolof': { lat: 14.5, lng: -16.5, country: 'Senegal' },
  'Serer': { lat: 14.0, lng: -16.0, country: 'Senegal' },
  'Temne': { lat: 8.5, lng: -12.5, country: 'Sierra Leone' },
  'Mandinka': { lat: 13.0, lng: -16.0, country: 'Gambia' },
  'Bambara': { lat: 12.5, lng: -8.0, country: 'Mali' },
  'Soninke': { lat: 15.0, lng: -7.0, country: 'Mali' },
  'Mossi': { lat: 12.5, lng: -1.5, country: 'Burkina Faso' },
  'Dinka': { lat: 8.0, lng: 30.0, country: 'South Sudan' },
  'Nuer': { lat: 8.5, lng: 32.0, country: 'South Sudan' },
  'Turkana': { lat: 3.0, lng: 36.0, country: 'Kenya' },
  'Borana': { lat: 4.5, lng: 38.5, country: 'Ethiopia' },
  'Sidamo': { lat: 6.5, lng: 38.5, country: 'Ethiopia' },
  // Asia
  'Ainu': { lat: 42.56, lng: 141.12, country: 'Japan' },
  'Ryukyuan': { lat: 26.3, lng: 127.8, country: 'Japan' },
  'Okinawan': { lat: 26.3, lng: 127.8, country: 'Japan' },
  'Manchu': { lat: 45.0, lng: 127.0, country: 'China' },
  'Evenki': { lat: 56.0, lng: 110.0, country: 'Russia' },
  'Yakut': { lat: 62.0, lng: 130.0, country: 'Russia' },
  'Chukchi': { lat: 67.0, lng: 175.0, country: 'Russia' },
  'Nivkh': { lat: 53.0, lng: 142.0, country: 'Russia' },
  'Ket': { lat: 64.0, lng: 87.0, country: 'Russia' },
  'Atayal': { lat: 24.5, lng: 121.3, country: 'Taiwan' },
  'Amis': { lat: 23.5, lng: 121.4, country: 'Taiwan' },
  'Bunun': { lat: 23.8, lng: 121.0, country: 'Taiwan' },
  'Paiwan': { lat: 22.5, lng: 120.7, country: 'Taiwan' },
  'Phrygian': { lat: 39.0, lng: 31.0, country: 'Turkey' },
  'Galatian': { lat: 39.5, lng: 33.0, country: 'Turkey' },
  'Lydian': { lat: 38.5, lng: 28.0, country: 'Turkey' },
  'Lycian': { lat: 36.5, lng: 29.5, country: 'Turkey' },
  'Sidetic': { lat: 36.8, lng: 31.5, country: 'Turkey' },
  'Isaurian': { lat: 37.0, lng: 32.5, country: 'Turkey' },
  'Pisidian': { lat: 37.5, lng: 31.0, country: 'Turkey' },
  'Carian': { lat: 37.2, lng: 27.5, country: 'Turkey' },
  'Milyan': { lat: 36.5, lng: 29.0, country: 'Turkey' },
  'Sumerian': { lat: 31.5, lng: 45.5, country: 'Iraq' },
  'Akkadian': { lat: 33.0, lng: 44.5, country: 'Iraq' },
  'Elamite': { lat: 31.0, lng: 49.5, country: 'Iran' },
  'Hurrian': { lat: 37.0, lng: 43.0, country: 'Turkey' },
  'Urartian': { lat: 39.5, lng: 44.0, country: 'Armenia' },
  'Sogdian': { lat: 39.5, lng: 66.5, country: 'Uzbekistan' },
  'Khotanese': { lat: 37.0, lng: 80.0, country: 'China' },
  'Wakhi': { lat: 36.5, lng: 74.5, country: 'Afghanistan' },
  'Gutian': { lat: 34.0, lng: 46.0, country: 'Iran' },
  'Kassite': { lat: 32.5, lng: 47.0, country: 'Iran' },
  // Europe
  'Cornish': { lat: 50.3, lng: -5.1, country: 'United Kingdom' },
  'Manx': { lat: 54.2, lng: -4.5, country: 'Isle of Man' },
  'Breton': { lat: 48.0, lng: -3.5, country: 'France' },
  'Basque': { lat: 43.0, lng: -2.5, country: 'Spain' },
  'Occitan': { lat: 44.0, lng: 2.0, country: 'France' },
  'Catalan': { lat: 41.5, lng: 1.5, country: 'Spain' },
  'Galician': { lat: 42.8, lng: -8.0, country: 'Spain' },
  'Asturian': { lat: 43.2, lng: -6.0, country: 'Spain' },
  'Sardinian': { lat: 40.0, lng: 9.0, country: 'Italy' },
  'Corsican': { lat: 42.0, lng: 9.0, country: 'France' },
  'Ladin': { lat: 46.4, lng: 11.8, country: 'Italy' },
  'Romansh': { lat: 46.8, lng: 9.5, country: 'Switzerland' },
  'Frisian': { lat: 53.2, lng: 5.8, country: 'Netherlands' },
  'Saterland': { lat: 53.6, lng: 7.7, country: 'Germany' },
  'Luxembourgish': { lat: 49.8, lng: 6.1, country: 'Luxembourg' },
  'Walloon': { lat: 50.5, lng: 4.5, country: 'Belgium' },
  'Picard': { lat: 49.8, lng: 2.8, country: 'France' },
  'Karelian': { lat: 62.0, lng: 33.0, country: 'Russia' },
  'Veps': { lat: 60.5, lng: 36.0, country: 'Russia' },
  'Ingrian': { lat: 60.0, lng: 29.0, country: 'Russia' },
  'Votic': { lat: 59.5, lng: 28.5, country: 'Russia' },
  'Seto': { lat: 57.5, lng: 27.5, country: 'Estonia' },
  'Võro': { lat: 57.7, lng: 26.8, country: 'Estonia' },
  'Kven': { lat: 69.5, lng: 25.0, country: 'Norway' },
  'Meänkieli': { lat: 67.0, lng: 23.0, country: 'Sweden' },
  'Udmurt': { lat: 57.0, lng: 52.5, country: 'Russia' },
  'Komi': { lat: 63.0, lng: 53.0, country: 'Russia' },
  'Mari': { lat: 56.5, lng: 47.5, country: 'Russia' },
  'Erzya': { lat: 54.0, lng: 45.0, country: 'Russia' },
  'Moksha': { lat: 54.0, lng: 43.0, country: 'Russia' },
  'Mansi': { lat: 62.0, lng: 62.0, country: 'Russia' },
  'Khanty': { lat: 63.0, lng: 68.0, country: 'Russia' },
  'Csángó': { lat: 46.5, lng: 26.5, country: 'Romania' },
  'Gagauz': { lat: 46.2, lng: 28.6, country: 'Moldova' },
  'Karaim': { lat: 44.5, lng: 34.0, country: 'Ukraine' },
  'Kashubian': { lat: 54.2, lng: 18.0, country: 'Poland' },
  'Sorbian': { lat: 51.5, lng: 14.3, country: 'Germany' },
  'Polabian': { lat: 53.5, lng: 11.5, country: 'Germany' },
  'Pomeranian': { lat: 54.0, lng: 16.0, country: 'Poland' },
  'Prussian': { lat: 54.5, lng: 21.0, country: 'Russia' },
  'Livonian': { lat: 57.5, lng: 22.0, country: 'Latvia' },
  'Latgalian': { lat: 56.5, lng: 27.3, country: 'Latvia' },
  'Romani': { lat: 52.0, lng: 19.0, country: 'Poland' },
  'Pictish': { lat: 56.5, lng: -3.0, country: 'United Kingdom' },
  'Cumbric': { lat: 55.0, lng: -3.0, country: 'United Kingdom' },
  'Norn': { lat: 60.0, lng: -1.0, country: 'United Kingdom' },
  'Gaelic': { lat: 57.0, lng: -5.0, country: 'United Kingdom' },
  'Gaulish': { lat: 47.0, lng: 3.0, country: 'France' },
  'Lepontic': { lat: 46.0, lng: 8.5, country: 'Switzerland' },
  'Noric': { lat: 47.0, lng: 14.0, country: 'Austria' },
  'Celtiberian': { lat: 41.0, lng: -2.5, country: 'Spain' },
  'Iberian': { lat: 41.5, lng: 1.0, country: 'Spain' },
  'Tartessian': { lat: 37.5, lng: -6.5, country: 'Spain' },
  'Rhaetic': { lat: 46.5, lng: 11.3, country: 'Italy' },
  'Lemnian': { lat: 40.0, lng: 25.2, country: 'Greece' },
  'Etruscan': { lat: 42.8, lng: 11.5, country: 'Italy' },
  'Oscan': { lat: 41.0, lng: 14.5, country: 'Italy' },
  'Umbrian': { lat: 42.8, lng: 12.5, country: 'Italy' },
  'Venetic': { lat: 45.5, lng: 12.0, country: 'Italy' },
  'Messapian': { lat: 40.5, lng: 17.5, country: 'Italy' },
  'Illyrian': { lat: 42.0, lng: 19.5, country: 'Albania' },
  'Thracian': { lat: 42.5, lng: 25.0, country: 'Bulgaria' },
  'Dacian': { lat: 45.0, lng: 25.0, country: 'Romania' },
  // Oceania
  'Dyirbal': { lat: -17.5, lng: 145.5, country: 'Australia' },
  'Warlpiri': { lat: -21.0, lng: 132.0, country: 'Australia' },
  'Arrernte': { lat: -24.0, lng: 134.0, country: 'Australia' },
  'Pitjantjatjara': { lat: -26.0, lng: 130.0, country: 'Australia' },
  'Tiwi': { lat: -11.5, lng: 131.0, country: 'Australia' },
  'Murrinh-Patha': { lat: -14.0, lng: 130.0, country: 'Australia' },
  'Iwaidja': { lat: -11.3, lng: 132.5, country: 'Australia' },
  'Gija': { lat: -17.0, lng: 128.0, country: 'Australia' },
  'Miriwoong': { lat: -16.0, lng: 128.0, country: 'Australia' },
};

const REGION_DATA: Record<Region, RegionCfg> = {
  Americas: {
    baseNames: [
      'Eyak','Tlingit','Haida','Tsimshian','Nisgaa','Gitxsan','Kaska','Tahltan','Tanacross','Gwichin',
      'Inupiaq','Yupik','Alutiiq','Unangan','Heiltsuk','Haisla','Kwakwala','Ditidaht','Makah','Quileute',
      'Lushootseed','Twana','Chehalis','Quinault','Tillamook','Siuslaw','Coos','Yurok','Wiyot','Karuk',
      'Hupa','Chimariko','Shasta','Achumawi','Washo','Mono','Paiute','Kawaiisu','Serrano','Chumash',
      'Yokuts','Miwok','Ohlone','Salinan','Chemehuevi','Mojave','Quechan','Cocopah','Yavapai','Hualapai',
      'Chiricahua','Jicarilla','Kiowa','Comanche','Tonkawa','Chitimacha','Natchez','Tunica','Choctaw','Chickasaw',
      'Koasati','Mikasuki','Creek','Catawba','Shawnee','Miami','Peoria','Menominee','Potawatomi','Ojibwe',
      'Abenaki','Penobscot','Mi\u2019kmaq','Cree','Beothuk','Wampanoag','Narragansett','Lenape','Tuscarora','Cherokee',
      'Seneca','Mohawk','Kogi','Ika','Wiwa','Wayuu','Lokono','Yanomami','Waorani','Yagua',
      'Ticuna','Cocama','Pirahã','Kaxarari','Kulina','Paumari','Apurinã','Yine','Ashaninka','Chamicuro',
      'Urarina','Secoya','Cofán','Nasa','Guambiano','Embera','Awa','Tariana','Cubeo','Tucano',
      'Hupda','Nukak','Sikuani','Arhuaco','Yukpa','Bari','Inga','Arikara','Hidatsa','Mandan',
      'Wichita','Pawnee','Caddo','Yuchi','Timucua','Calusa','Apalachee','Erie','Galice','Tututni',
    ],
    families: ['Na-Dené','Algonquian','Uto-Aztecan','Salishan','Wakashan','Pomoan','Iroquoian','Siouan','Caddoan','Muskogean','Mayan','Quechuan','Tupian','Cariban','Arawakan','Tucanoan','Macro-Jê','Chibchan','Language Isolate','Mixe-Zoque','Oto-Mangue','Mataco-Guaicuru','Chon'],
    countries: ['United States','Canada','Mexico','Guatemala','Colombia','Peru','Brazil','Bolivia','Chile','Argentina','Venezuela','Ecuador'],
    anchors: [
      { lat: 64, lng: -145, spread: 5, countries: ['United States','Canada'] },
      { lat: 60, lng: -130, spread: 5, countries: ['Canada','United States'] },
      { lat: 55, lng: -100, spread: 6, countries: ['Canada','United States'] },
      { lat: 65, lng: -85, spread: 7, countries: ['Canada'] },
      { lat: 40, lng: -75, spread: 4, countries: ['United States','Canada'] },
      { lat: 36, lng: -96, spread: 4, countries: ['United States'] },
      { lat: 33, lng: -110, spread: 4, countries: ['United States','Mexico'] },
      { lat: 38, lng: -122, spread: 3, countries: ['United States'] },
      { lat: 16, lng: -92, spread: 3, countries: ['Mexico','Guatemala'] },
      { lat: 15, lng: -90, spread: 2, countries: ['Guatemala','Mexico'] },
      { lat: 10, lng: -75, spread: 3, countries: ['Colombia','Venezuela','Panama'] },
      { lat: 8, lng: -66, spread: 3, countries: ['Venezuela','Colombia'] },
      { lat: -3, lng: -73, spread: 4, countries: ['Peru','Colombia','Brazil','Ecuador'] },
      { lat: -1, lng: -78, spread: 3, countries: ['Ecuador','Colombia','Peru'] },
      { lat: -4, lng: -62, spread: 5, countries: ['Brazil','Colombia','Peru','Venezuela'] },
      { lat: -10, lng: -65, spread: 4, countries: ['Brazil','Bolivia','Peru'] },
      { lat: -14, lng: -52, spread: 4, countries: ['Brazil','Bolivia'] },
      { lat: -20, lng: -58, spread: 3, countries: ['Brazil','Paraguay','Bolivia'] },
      { lat: -30, lng: -66, spread: 3, countries: ['Argentina','Chile','Bolivia'] },
      { lat: -35, lng: -72, spread: 3, countries: ['Chile','Argentina'] },
    ],
    declinePool: ['Forced Assimilation','Colonial Policy','Economic Displacement','Global Dominance','Urbanization','War & Conflict'],
    characteristics: ['Polysynthetic','Agglutinative','Tone system','Ergative alignment','Evidentiality','Noun incorporation','Classifier verbs','No grammatical gender','Vowel length contrast','Glottalized consonants','Nasalized vowels','Small phoneme inventory'],
  },
  Africa: {
    baseNames: [
      'Khoekhoe','Hadza','Sandawe','Iraqw','Gorwaa','Burunge','Alagwa','Dahalo','Aweer','Rendille',
      'Borana','Sidamo','Kambata','Hadiyya','Wolayta','Gamo','Dawro','Male','Yemsa','Kore',
      'Tsamai','Dhaasanac','Bussa','Kwegu','Mursi','Nyangatom','Turkana','Toposa','Karamojong','Pokot',
      'Tepes','Ik','Dongola','Nobiin','Midob','Birgid','Lugbara','Ma\u2019di','Keliko','Avokaya',
      'Logo','Mondo','Baram','Dinka','Nuer','Shilluk','Anuak','Murle','Pari','Beli',
      'Bomi','Kacipo','Bodi','Chai','So','Aka','Baka','Efe','Mbuti','Asua',
      'Kango','Barambo','Pambia','Asoa','Lese','Mamvu','Mvuba','Ndo','Mangbutu','Nyali',
      'Bila','Bodo','Bera','Oyda','Gayil','Xamtanga','Innam','Borna','Zay','Basketo',
      'Tsara','Kachama','Ganjule','Haro','Dobi','Gobeze','Ganta','Gawwada','Birayle','Diraashu',
      'Dobase','Konso','Mossi','Bisa','Bwamu','Bobo','Dagaare','Birifor','Dyan','Guro',
      'Yaure','Gban','Mwan','Beng','Dan','Mano','Kpelle','Loma','Mandinka','Susu',
      'Bambara','Soninke','Jula','Vai','Kono','Kuranko','Fula','Wolof','Serer','Temne',
    ],
    families: ['Niger-Congo — Bantu','Niger-Congo — Gur','Niger-Congo — Atlantic','Niger-Congo — Kwa','Niger-Congo — Mande','Nilo-Saharan — Nilotic','Nilo-Saharan — Nilo-Hamitic','Afroasiatic — Cushitic','Afroasiatic — Omotic','Afroasiatic — Chadic','Khoisan','Language Isolate','Niger-Congo — Adamawa','Niger-Congo — Ubangian'],
    countries: ['Ethiopia','Kenya','Tanzania','Uganda','Sudan','South Sudan','Nigeria','Cameroon','Chad','Central African Republic','DR Congo','Namibia','Botswana','South Africa','Senegal','Mali','Burkina Faso','Ghana',"Côte d\u2019Ivoire",'Guinea'],
    anchors: [
      { lat: 9, lng: 39, spread: 4, countries: ['Ethiopia','Kenya','Sudan','South Sudan'] },
      { lat: 1, lng: 36, spread: 3, countries: ['Kenya','Uganda','Tanzania','Ethiopia'] },
      { lat: -5, lng: 35, spread: 3, countries: ['Tanzania','Kenya','Uganda','Mozambique','Malawi'] },
      { lat: 2, lng: 32, spread: 3, countries: ['Uganda','South Sudan','Kenya','DR Congo'] },
      { lat: 7, lng: 30, spread: 4, countries: ['South Sudan','Sudan','Ethiopia','Uganda','Kenya'] },
      { lat: 16, lng: 30, spread: 4, countries: ['Sudan','Chad','Egypt','South Sudan','Ethiopia'] },
      { lat: 9, lng: 8, spread: 3, countries: ['Nigeria','Cameroon','Benin','Niger'] },
      { lat: 6, lng: 12, spread: 3, countries: ['Cameroon','Nigeria','Chad','Central African Republic'] },
      { lat: 14, lng: 19, spread: 4, countries: ['Chad','Central African Republic','Sudan','Cameroon','Nigeria'] },
      { lat: 7, lng: 21, spread: 3, countries: ['Central African Republic','Chad','Sudan','South Sudan','DR Congo','Cameroon'] },
      { lat: -1, lng: 23, spread: 5, countries: ['DR Congo','Angola','Congo','Tanzania'] },
      { lat: -22, lng: 17, spread: 3, countries: ['Namibia','Botswana','South Africa','Angola'] },
      { lat: -22, lng: 24, spread: 3, countries: ['Botswana','Namibia','South Africa','Zimbabwe','Zambia'] },
      { lat: -30, lng: 24, spread: 3, countries: ['South Africa','Botswana','Lesotho'] },
      { lat: 14, lng: -14, spread: 3, countries: ['Senegal','Gambia','Mali','Guinea','Guinea-Bissau'] },
      { lat: 17, lng: -4, spread: 3, countries: ['Mali','Senegal','Burkina Faso','Mauritania','Niger'] },
      { lat: 12, lng: -2, spread: 3, countries: ['Burkina Faso','Mali','Ghana','Niger','Benin'] },
      { lat: 8, lng: -1, spread: 3, countries: ['Ghana','Burkina Faso','Côte d\u2019Ivoire','Togo','Benin'] },
      { lat: 8, lng: -5, spread: 3, countries: ["Côte d\u2019Ivoire",'Ghana','Guinea','Liberia','Mali'] },
      { lat: 10, lng: -11, spread: 3, countries: ['Guinea','Senegal','Mali','Sierra Leone','Liberia'] },
    ],
    declinePool: ['Colonial Policy','Economic Displacement','Global Dominance','Urbanization','Forced Assimilation','War & Conflict'],
    characteristics: ['Tone system','Agglutinative','Noun class system','Click consonants','Vowel harmony','Ergative alignment','No grammatical gender','Reduplication','Implosive consonants','Breathy voice','Advanced tongue root','Nasalized vowels'],
  },
  Asia: {
    baseNames: [
      'Ainu','Ryukyuan','Okinawan','Kunigami','Amami','Miyako','Yaeyama','Dunan','Manchu','Xibe',
      'Evenki','Even','Nanai','Udege','Oroch','Orok','Ulch','Hezhen','Daur','Bonan',
      'Dongxiang','Monguor','Kangjia','Yugur','Bao\u2019an','Santa','Tuyuhun','Wutun','Ketu','Kamas',
      'Tofa','Dukha','Tuva','Tuvan','Tofalar','Yakut','Dolgan','Yukaghir','Chukchi','Koryak',
      'Alutor','Kerek','Itelmen','Nivkh','Ket','Yugh','Pumpokol','Arin','Kott','Assan',
      'Yenisey','Atayal','Seediq','Taroko','Amis','Bunun','Paiwan','Rukai','Puyuma','Tsou',
      'Saisiyat','Thao','Kavalan','Basay','Taokas','Babuza','Pazeh','Siraya','Makatao','Ketagalan',
      'Buru','Buton','Muna','Wolio','Cia-Cia','Kaili','Ledo','Bantik','Tontemboan','Bolaang',
      'Sangir','Talaund','Gimi','Fuyu','Taworta','Iresim','Asmat','Kamoro','Sempan','Kawe',
      'Waigeo','Matbat','Biga','Waigama','Maden','Kurudu','Pom','Numfor','Biak','Yapen',
      'Waropen','Wabo','Yeretuar','Tunggare','Saponi','Kapasau','Kemberano','Wamesa','Yaur','Mairasi',
      'Semimi','Mekwei','Kwanim','Namla','Sowanda','Taikat','Waris','Awyi','Kombai','Wanggom',
      'Tsaukambo','Wutung','Kwer','Senggi','Rawo','Phrygian','Galatian','Lydian','Lycian','Sidetic',
      'Isaurian','Pisidian','Carian','Milyan','Gutian','Kassite','Elamite','Sumerian','Akkadian','Hurrian',
      'Urartian','Manichaean','Sogdian','Khwarezmian','Bactrian','Parthian','Khotanese','Tumshuqese','Wakhi','Yidgha',
    ],
    families: ['Tungusic','Turkic','Mongolic','Yeniseian','Chukotko-Kamchatkan','Paleosiberian','Japonic','Austronesian','Sino-Tibetan','Austroasiatic','Tai-Kadai','Hmong-Mien','Dravidian','Indo-Aryan','Language Isolate','Nivkh','Anatolian','Elamo-Dravidian','Iranian'],
    countries: ['Japan','Russia','China','Mongolia','Taiwan','India','Indonesia','Malaysia','Philippines','Vietnam','Thailand','Laos','Cambodia','Myanmar','Nepal','Bhutan','Pakistan','Kazakhstan','Turkey','Georgia'],
    anchors: [
      { lat: 43, lng: 142, spread: 4, countries: ['Japan','Russia'] },
      { lat: 26, lng: 128, spread: 3, countries: ['Japan','Taiwan'] },
      { lat: 62, lng: 120, spread: 8, countries: ['Russia'] },
      { lat: 52, lng: 92, spread: 5, countries: ['Russia','Mongolia','Kazakhstan'] },
      { lat: 48, lng: 130, spread: 4, countries: ['China','Russia'] },
      { lat: 24, lng: 121, spread: 1, countries: ['Taiwan'] },
      { lat: 28, lng: 86, spread: 3, countries: ['Nepal','India','China'] },
      { lat: 28, lng: 90, spread: 3, countries: ['Bhutan','India','Nepal','China'] },
      { lat: 22, lng: 88, spread: 3, countries: ['India','Bangladesh','Nepal'] },
      { lat: 25, lng: 96, spread: 3, countries: ['Myanmar','India','China','Thailand'] },
      { lat: 16, lng: 105, spread: 3, countries: ['Vietnam','Laos','Cambodia','Thailand'] },
      { lat: 15, lng: 101, spread: 3, countries: ['Thailand','Myanmar','Laos','Cambodia'] },
      { lat: 0, lng: 115, spread: 4, countries: ['Indonesia','Malaysia'] },
      { lat: -3, lng: 138, spread: 4, countries: ['Indonesia','Papua New Guinea'] },
      { lat: -8, lng: 120, spread: 3, countries: ['Indonesia'] },
      { lat: 14, lng: 122, spread: 3, countries: ['Philippines'] },
      { lat: 34, lng: 73, spread: 3, countries: ['Pakistan','India','Afghanistan'] },
      { lat: 55, lng: 73, spread: 4, countries: ['Kazakhstan','Russia'] },
      { lat: 39, lng: 33, spread: 4, countries: ['Turkey','Georgia','Armenia','Syria'] },
      { lat: 42, lng: 44, spread: 3, countries: ['Georgia','Armenia','Azerbaijan','Turkey','Russia'] },
    ],
    declinePool: ['Economic Displacement','Global Dominance','Urbanization','Forced Assimilation','Colonial Policy','War & Conflict'],
    characteristics: ['Agglutinative','Vowel harmony','Tone system','Polysynthetic','Evidentiality','No grammatical gender','SOV word order','Complex consonant clusters','Reduplication','Classifier system','Ergative alignment','Small phoneme inventory'],
  },
  Europe: {
    baseNames: [
      'Cornish','Manx','Breton','Romani','Basque','Occitan','Catalan','Galician','Asturian','Aragonese',
      'Leonese','Mirandese','Sardinian','Corsican','Sicilian','Venetian','Piedmontese','Friulian','Ladin','Romansh',
      'Walser','Bavarian','Swabian','Platt','Frisian','Saterland','Limburgish','Luxembourgish','Walloon','Picard',
      'Gallo','Jèrriais','Guernésiais','Shelta','Erromintxela','Cant','Karelian','Ludic','Veps','Ingrian',
      'Votic','Seto','Võro','Kven','Meänkieli','Ume','Pite','Lule','Southern','Inari',
      'Skolt','Ter','Kildin','Akkala','Kemi','Udmurt','Komi','Mari','Erzya','Moksha',
      'Mansi','Khanty','Csángó','Gagauz','Karaim','Krymchak','Urum','Crimean','Karachay','Kumyk',
      'Nogai','Rhaetic','Lemnian','Iberian','Tartessian','Celtiberian','Gaulish','Lepontic',
      'Noric','Messapian','Venetic','Oscan','Umbrian','Faliscan','Picene','Liburnian','Illyrian',
      'Thracian','Dacian','Pictish','Cumbric','Shetland','Norn','Faroese','Gaelic',
      'Kashubian','Sorbian','Polabian','Pomeranian','Prussian','Yotvingian','Curonian','Selonian','Semigallian',
      'Latgalian','Livonian','Izhorian','Tavastian','Savonian','Meshcherian',
    ],
    families: ['Indo-European — Celtic','Indo-European — Romance','Indo-European — Germanic','Indo-European — Slavic','Indo-European — Baltic','Indo-European — Greek','Indo-European — Indo-Aryan','Uralic — Finnic','Uralic — Sámi','Uralic — Permic','Uralic — Ugric','Turkic','Language Isolate','Tyrsenian','Vasconic'],
    countries: ['France','Spain','Italy','Germany','Belgium','Netherlands','Switzerland','Austria','United Kingdom','Ireland','Finland','Sweden','Norway','Denmark','Latvia','Estonia','Lithuania','Russia','Romania','Hungary','Moldova','Poland'],
    anchors: [
      { lat: 54, lng: -5, spread: 2, countries: ['United Kingdom','Ireland'] },
      { lat: 50, lng: -4, spread: 2, countries: ['United Kingdom'] },
      { lat: 48, lng: -4, spread: 2, countries: ['France'] },
      { lat: 43, lng: 0, spread: 2, countries: ['Spain','France'] },
      { lat: 40, lng: -3, spread: 3, countries: ['Spain','Portugal'] },
      { lat: 42, lng: -8, spread: 2, countries: ['Spain','Portugal'] },
      { lat: 40, lng: 9, spread: 3, countries: ['Italy','France'] },
      { lat: 46, lng: 10, spread: 2, countries: ['Italy','Switzerland','Austria'] },
      { lat: 47, lng: 8, spread: 2, countries: ['Switzerland','France','Italy','Germany','Austria'] },
      { lat: 64, lng: 26, spread: 3, countries: ['Finland'] },
      { lat: 68, lng: 25, spread: 4, countries: ['Finland','Sweden','Norway'] },
      { lat: 62, lng: 15, spread: 3, countries: ['Sweden','Norway'] },
      { lat: 57, lng: 25, spread: 2, countries: ['Latvia','Estonia','Lithuania','Belarus'] },
      { lat: 55, lng: 24, spread: 2, countries: ['Lithuania','Latvia','Belarus','Poland'] },
      { lat: 52, lng: 14, spread: 3, countries: ['Germany','Poland','Czechia','Slovakia','Austria'] },
      { lat: 47, lng: 39, spread: 3, countries: ['Russia','Ukraine'] },
      { lat: 55, lng: 60, spread: 4, countries: ['Russia','Kazakhstan'] },
      { lat: 46, lng: 25, spread: 2, countries: ['Romania','Hungary','Serbia','Bulgaria'] },
      { lat: 47, lng: 29, spread: 2, countries: ['Moldova','Romania','Ukraine'] },
    ],
    declinePool: ['Economic Displacement','Global Dominance','Urbanization','Colonial Policy','Forced Assimilation','War & Conflict'],
    characteristics: ['VSO word order','Initial consonant mutation','Agglutinative','Consonant gradation','Vowel length contrast','No grammatical gender','SOV word order','Stød-like creaky tone','Vowel harmony','Ergative alignment','Reduplication','No infinitive'],
  },
  Oceania: {
    baseNames: [
      'Dyirbal','Warlpiri','Arrernte','Pitjantjatjara','Luritja','Warlmanpa','Warumungu','Kaytetye','Alyawarr','Anmatyerre',
      'Gurindji','Mudburra','Bilinarra','Ngarinyman','Jaminjung','Wardaman','Dagoman','Yangman','Mayali','Kunwinjku',
      'Kune','Kunbarlang','Ndjébbana','Iwaidja','Amurdak','Garig','Marrku','Mawng','Gija','Miriwoong',
      'Gagudju','Limilngan','Warray','Erre','Mengerrdji','Wurankuwu','Bolmo','Rembarrnga','Dalabon','Wägilak',
      'Ritharrngu','Dhuwal','Dhuwala','Nunggubuyu','Anindilyakwa','Lardil','Yangkaal','Kayardild','Yukulta','Mingangka',
      'Waanyi','Biri','Gugu-Badhun','Warrgamay','Nywaigi','Jirrbal','Nyawaji','Walmajarri','Kukatja','Mangala',
      'Kartujarra','Warnman','Yulparija','Manyjilyjarra','Bunaba','Gooniyandi','Kija','Ngarinyin','Wunambal','Worrorra',
      'Unggumi','Nyigina','Warrwa','Yawuru','Karajarri','Bardi','Nyulnyul','Jabirrjabirr','Nimanburru','Wiilba',
      'Kwini','Miwa','Gambera','Andajin','Djiwarlinyin','Yiiji','Juwaliny','Kartang','Tjupany','Kala',
      'Kuwema','Putijarra','Karla','Mardu','Thalanyji','Bayungu','Yinggarda','Malgana','Nhanda','Wajarri',
      'Badimaya','Widi','Yugunga-Nya','Nyangumarta','Yindjibarndi','Kurrama','Ngarluma','Martuthunira','Yaburarra','Nhuwala',
      'Palyku','Pinikura','Tharrkari','Tiwi','Murrinh-Patha','Marri-Tjavin','Marri-Amu','Marri-Djabin','Emmi','Kungarakany',
      'Umbugarla','Bugula','Giya','Bumburr','Yinangbila','Ngaran','Yuin','Dharawal','Gumbaynggir','Bundjalung',
    ],
    families: ['Pama-Nyungan','Australian — non-Pama-Nyungan','Trans-New Guinea','Austronesian — Polynesian','Austronesian — Micronesian','Austronesian — Melanesian','Torricelli','Sepik','East Bird\u2019s Head','Language Isolate','West Bomberai','Timor-Alor-Pantar'],
    countries: ['Australia','Papua New Guinea','Indonesia','Solomon Islands','Vanuatu','New Caledonia','Fiji','New Zealand'],
    anchors: [
      { lat: -17, lng: 133, spread: 4, countries: ['Australia'] },
      { lat: -25, lng: 121, spread: 4, countries: ['Australia'] },
      { lat: -19, lng: 146, spread: 3, countries: ['Australia'] },
      { lat: -30, lng: 150, spread: 3, countries: ['Australia'] },
      { lat: -33, lng: 116, spread: 3, countries: ['Australia'] },
      { lat: -5, lng: 145, spread: 3, countries: ['Papua New Guinea'] },
      { lat: -9, lng: 148, spread: 3, countries: ['Papua New Guinea'] },
      { lat: -3, lng: 139, spread: 3, countries: ['Indonesia'] },
      { lat: -8, lng: 120, spread: 3, countries: ['Indonesia'] },
      { lat: -17, lng: 168, spread: 2, countries: ['Vanuatu'] },
      { lat: -22, lng: 166, spread: 2, countries: ['New Caledonia'] },
      { lat: -18, lng: 178, spread: 2, countries: ['Fiji'] },
      { lat: -41, lng: 173, spread: 3, countries: ['New Zealand'] },
      { lat: -9, lng: 160, spread: 2, countries: ['Solomon Islands'] },
    ],
    declinePool: ['Forced Assimilation','Colonial Policy','Economic Displacement','Global Dominance','War & Conflict','Urbanization'],
    characteristics: ['Polysynthetic','Ergative alignment','Free word order','Avoidance speech register','Four noun classes','Classifier suffixes','No grammatical gender','Small phoneme inventory','Reduplication','Tone system','Nasalized vowels','Incorporating nouns'],
  },
};

function expandNames(base: string[], count: number): string[] {
  const out = [...base];
  let i = 0;
  while (out.length < count) {
    const b = base[i % base.length];
    const q = QUALIFIERS[Math.floor(i / base.length) % QUALIFIERS.length];
    const name = `${q} ${b}`;
    if (!out.includes(name)) out.push(name);
    i++;
  }
  return out.slice(0, count);
}

function pickN<T>(arr: T[], n: number, rand: () => number): T[] {
  const copy = [...arr];
  const out: T[] = [];
  for (let i = 0; i < n && copy.length; i++) {
    out.push(copy.splice(Math.floor(rand() * copy.length), 1)[0]);
  }
  return out;
}

function generateSummary(
  name: string,
  level: EgidsLevel,
  country: string,
  family: string,
  rand: () => number,
): string {
  const cfg = EGIDS_CONFIG[level];
  switch (level) {
    case '10': {
      const year = 1995 + Math.floor(rand() * 30);
      return `${name} was a ${family} language spoken in ${country}. The last fluent speaker died around ${year}, and ${cfg.label.toLowerCase()} status was confirmed shortly after.`;
    }
    case '9':
      return `${name} is a ${family} language of ${country}. No fluent speakers remain, but the ethnic community retains a distinct identity and reclamation efforts use archival materials.`;
    case '8b':
      return `${name} is a ${family} language of ${country} with only ${1 + Math.floor(rand() * 8)} known elderly speakers remaining.`;
    case '8a':
      return `${name} is a ${family} language of ${country}. Only the grandparent generation speaks it fluently; younger generations have shifted to the national language.`;
    case '7':
      return `${name} is a ${family} language of ${country}. The child-bearing generation can use it, but children are no longer learning it as a first language.`;
    case '6b':
      return `${name} is a ${family} language of ${country}, still used by all generations in some communities, but children are increasingly shifting to the dominant language.`;
  }
}

export function generateLanguages(): LanguageData[] {
  const results: LanguageData[] = [];
  const regions: Region[] = ['Americas', 'Africa', 'Asia', 'Europe', 'Oceania'];

  for (const region of regions) {
    const cfg = REGION_DATA[region];
    const names = expandNames(cfg.baseNames, PER_REGION);
    let idx = 0;

    for (const { level, count } of LEVEL_DIST) {
      for (let c = 0; c < count; c++) {
        const name = names[idx++];
        const seed = hashStr(`${region}-${name}-${level}`);
        const rand = mulberry32(seed);

        const pinned = PINNED_LOCATIONS[name];
        let lat: number, lng: number, country: string;
        if (pinned) {
          lat = pinned.lat + (rand() - 0.5) * 0.4;
          lng = pinned.lng + (rand() - 0.5) * 0.4;
          country = pinned.country;
        } else {
          const anchor = cfg.anchors[Math.floor(rand() * cfg.anchors.length)];
          lat = anchor.lat + (rand() - 0.5) * 2 * anchor.spread;
          lng = anchor.lng + (rand() - 0.5) * 2 * anchor.spread;
          country = nearestCountry(lat, lng, anchor.countries);
        }

        const family = cfg.families[Math.floor(rand() * cfg.families.length)];
        const speakers = speakerCountForLevel(level, rand);
        const numChars = 2 + Math.floor(rand() * 3);
        const characteristics = pickN(cfg.characteristics, numChars, rand);

        const numReasons = 1 + Math.floor(rand() * 2);
        const declineCats = pickN(cfg.declinePool, numReasons, rand);
        const reasons: ReasonForDecline[] = declineCats.map((cat) => {
          const templates = DECLINE_TEMPLATES[cat];
          const tmpl = templates[Math.floor(rand() * templates.length)];
          return {
            category: cat,
            description: tmpl.replace(/{name}/g, name).replace(/{country}/g, country),
          };
        });

        const summary = generateSummary(name, level, country, family, rand);

        const revTmpls = REVITALIZATION_TEMPLATES[level];
        const revitalization = revTmpls
          ? revTmpls[Math.floor(rand() * revTmpls.length)].replace(/{name}/g, name)
          : undefined;

        const glottoBase = name.toLowerCase().replace(/[^a-z]/g, '').slice(0, 4) || 'xxxx';
        const glottoNum = String(seed % 10000).padStart(4, '0');
        const glottocode = `${glottoBase}${glottoNum}`;

        results.push({
          id: `${region.toLowerCase()}-${name.toLowerCase().replace(/\s+/g, '-')}-${seed % 10000}`,
          name,
          autonym: name,
          glottocode,
          egidsLevel: level,
          egidsLabel: EGIDS_CONFIG[level].label,
          speakerCount: speakers,
          region,
          country,
          coordinates: [Math.round(lat * 10000) / 10000, Math.round(lng * 10000) / 10000],
          family,
          characteristics,
          summary,
          reasonsForDecline: reasons,
          revitalizationEfforts: revitalization,
        });
      }
    }
  }

  return results;
}
