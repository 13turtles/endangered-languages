import type { LanguageData } from './types';
import { generateLanguages } from './generate';

const CURATED_LANGUAGES: LanguageData[] = [
  {
    id: 'ainu',
    name: 'Ainu',
    autonym: 'アイヌ・イタㇰ',
    glottocode: 'ainu1252',
    egidsLevel: '8b',
    egidsLabel: 'Nearly Extinct',
    speakerCount: 2,
    region: 'Asia',
    country: 'Japan',
    coordinates: [42.56, 141.12],
    family: 'Language Isolate',
    characteristics: ['Polysynthetic', 'Incorporating nouns', 'Vowel harmony', 'No grammatical gender'],
    summary:
      'Ainu is the ancestral language of the Ainu people of Hokkaido, the Kuril Islands, and southern Sakhalin. Once spoken across a wide maritime region, it is now critically endangered with only a handful of fluent elders remaining.',
    reasonsForDecline: [
      {
        category: 'Forced Assimilation',
        description:
          'The Meiji government (1868–) enacted the Former Aborigines Protection Act, expropriating Ainu land and mandating Japanese-language schooling for Ainu children.',
      },
      {
        category: 'Economic Displacement',
        description:
          'State-sponsored Japanese migration to Hokkaido reduced Ainu communities to a small minority, marginalizing the language in daily and economic life.',
      },
    ],
    revitalizationEfforts:
      'The 2019 Ainu Act recognized the Ainu as an Indigenous people. Hokkaido University hosts a language archive, and immersion radio programs and a small number of community classes operate in Hokkaido.',
  },
  {
    id: 'livonian',
    name: 'Livonian',
    autonym: 'Līvõ kēļ',
    glottocode: 'livv1244',
    egidsLevel: '9',
    egidsLabel: 'Dormant',
    speakerCount: 0,
    region: 'Europe',
    country: 'Latvia',
    coordinates: [57.5, 22.0],
    family: 'Uralic — Finnic',
    characteristics: ['Stød-like creaky tone', 'Vowel length contrast', 'Agglutinative', 'Lack of grammatical gender'],
    summary:
      'Livonian is the southernmost Finnic language, historically spoken along the Livonian Coast of Latvia. The last fluent native speaker died in 2013, but the ethnic community retains a distinct identity and revival is ongoing.',
    reasonsForDecline: [
      {
        category: 'War & Conflict',
        description:
          'World War I and II devastated the Livonian Coast; Soviet occupation of coastal villages forced evacuation and prevented return.',
      },
      {
        category: 'Forced Assimilation',
        description:
          'Soviet-era education and Russification policies eliminated Livonian as a medium of instruction; Latvian became the only language of public life.',
      },
    ],
    revitalizationEfforts:
      'The Livonian Institute at the University of Latvia maintains a digital archive and teaches Livonian. Annual summer immersion camps and an online Livonian community support new learners.',
  },
  {
    id: 'navajo',
    name: 'Navajo',
    autonym: 'Diné bizaad',
    glottocode: 'nava1245',
    egidsLevel: '6b',
    egidsLabel: 'Threatened',
    speakerCount: 170000,
    region: 'Americas',
    country: 'United States',
    coordinates: [35.3, -109.4],
    family: 'Na-Dené — Athabaskan',
    characteristics: ['Polysynthetic', 'Classifier verb stems', 'Tone system (high/low)', 'Evidentiality'],
    summary:
      'Navajo is the most widely spoken Indigenous language north of the US–Mexico border, with a sizable community on the Navajo Nation. Although still learned by children in some areas, intergenerational transmission is weakening.',
    reasonsForDecline: [
      {
        category: 'Forced Assimilation',
        description:
          'From the 1860s through the 1970s, federal and missionary boarding schools punished Native children for speaking their languages, severing transmission for many families.',
      },
      {
        category: 'Global Dominance',
        description:
          'English-language media, employment, and schooling increasingly dominate daily life on and off the reservation.',
      },
    ],
    revitalizationEfforts:
      'The Navajo Nation operates Diné-language immersion schools and a language standards program. The language is used in tribal government and there is a growing body of digital learning materials.',
  },
  {
    id: 'yuchi',
    name: 'Yuchi',
    autonym: 'Wychtʼæ',
    glottocode: 'yuch1247',
    egidsLevel: '8b',
    egidsLabel: 'Nearly Extinct',
    speakerCount: 5,
    region: 'Americas',
    country: 'United States',
    coordinates: [36.2, -96.0],
    family: 'Language Isolate',
    characteristics: ['Language Isolate', 'Ergative alignment', 'Polysynthetic', 'Gendered speech registers'],
    summary:
      'Yuchi is a language isolate historically spoken in the Tennessee River valley and now in northeastern Oklahoma. Only a tiny number of first-language elders remain.',
    reasonsForDecline: [
      {
        category: 'Forced Assimilation',
        description:
          'The Trail of Tears (1830s) forcibly removed the Yuchi from their homeland to Indian Territory, fragmenting the speech community.',
      },
      {
        category: 'Forced Assimilation',
        description:
          'Federal boarding schools punished Yuchi children for speaking their language, breaking intergenerational transmission.',
      },
    ],
    revitalizationEfforts:
      'The Yuchi Language Project conducts elder-led classes and has produced a digital archive and mobile app for learners.',
  },
  {
    id: 'gwichin',
    name: "Gwich'in",
    autonym: 'Dinjii Zhuh Kʼąą',
    glottocode: 'gwich1240',
    egidsLevel: '7',
    egidsLabel: 'Shifting',
    speakerCount: 950,
    region: 'Americas',
    country: 'Canada',
    coordinates: [67.0, -135.0],
    family: 'Na-Dené — Athabaskan',
    characteristics: ['Tone system', 'Agglutinative', 'Classifier verb stems', 'Evidentiality'],
    summary:
      "Gwich'in is a Dene language of the northern Yukon, Northwest Territories, and interior Alaska. Children are increasingly raised in English, though a core of fluent elders and adult learners remains.",
    reasonsForDecline: [
      {
        category: 'Forced Assimilation',
        description:
          'Residential schools run by churches and the Canadian government removed children from families and punished Indigenous languages for over a century.',
      },
      {
        category: 'Global Dominance',
        description:
          'English-language radio, television, and wage labor have become dominant in northern communities.',
      },
    ],
    revitalizationEfforts:
      "The Gwich'in Tribal Council operates language programs and a digital archive, and the language is documented in a comprehensive dictionary and online learning portal.",
  },
  {
    id: 'etruscan',
    name: 'Etruscan',
    autonym: 'Rasna',
    glottocode: 'etru1241',
    egidsLevel: '10',
    egidsLabel: 'Extinct',
    speakerCount: 0,
    region: 'Europe',
    country: 'Italy',
    coordinates: [42.8, 11.5],
    family: 'Tyrsenian',
    characteristics: ['Language Isolate (family)', 'Agglutinative', 'Right-to-left script', 'No grammatical gender in nouns'],
    summary:
      'Etruscan was the language of the Etruscan civilization in pre-Roman Italy. It was gradually replaced by Latin and disappeared as a spoken language by the 1st century AD.',
    reasonsForDecline: [
      {
        category: 'Colonial Policy',
        description:
          'Roman political expansion and the extension of Roman citizenship (90–88 BC) integrated Etruscan cities into the Latin-speaking Roman state.',
      },
      {
        category: 'Global Dominance',
        description:
          'Latin became the language of administration, trade, and prestige across the expanding Roman world, displacing local languages.',
      },
    ],
  },
  {
    id: 'buru',
    name: 'Buru',
    autonym: 'Li Buru',
    glottocode: 'buru1262',
    egidsLevel: '7',
    egidsLabel: 'Shifting',
    speakerCount: 14000,
    region: 'Asia',
    country: 'Indonesia',
    coordinates: [-3.5, 126.5],
    family: 'Austronesian — Malayo-Polynesian',
    characteristics: ['Austronesian alignment', 'Aglutinative', 'Reduplication', 'No grammatical gender'],
    summary:
      'Buru is an Austronesian language of Buru Island in Maluku. While still spoken in rural communities, younger generations increasingly shift to Indonesian in schooling and public life.',
    reasonsForDecline: [
      {
        category: 'Economic Displacement',
        description:
          'Indonesian is the sole medium of schooling, government, and formal employment, creating strong economic pressure to abandon Buru.',
      },
      {
        category: 'Urbanization',
        description:
          'Migration to regional towns and the growth of Indonesian-language media reduce daily use of Buru among youth.',
      },
    ],
    revitalizationEfforts:
      'Local cultural organizations and churches have produced Buru-language hymnals and literacy materials, and a community dictionary is in development.',
  },
  {
    id: 'taushiro',
    name: 'Taushiro',
    autonym: 'Pinche',
    glottocode: 'taus1239',
    egidsLevel: '8b',
    egidsLabel: 'Nearly Extinct',
    speakerCount: 1,
    region: 'Americas',
    country: 'Peru',
    coordinates: [-3.0, -75.5],
    family: 'Language Isolate',
    characteristics: ['Language Isolate', 'Nasalized vowels', 'Ergative alignment', 'Small phoneme inventory'],
    summary:
      'Taushiro is a language isolate of the Peruvian Amazon. Once spoken along the Tigre and Aucayacu rivers, the community was devastated by epidemics and exploitation during the rubber boom.',
    reasonsForDecline: [
      {
        category: 'War & Conflict',
        description:
          'During the rubber boom (1879–1912) Indigenous communities were enslaved and displaced; epidemics introduced by outsiders killed the majority of Taushiro speakers.',
      },
      {
        category: 'Forced Assimilation',
        description:
          'Survivors intermarried with neighboring groups and shifted to Spanish and Quechua, leaving only one fluent elder.',
      },
    ],
    revitalizationEfforts:
      'Documentary linguists from the Peruvian Ministry of Culture have recorded a phrasebook and oral texts with the last speaker.',
  },
  {
    id: 'manx',
    name: 'Manx',
    autonym: 'Gaelg',
    glottocode: 'manx1244',
    egidsLevel: '9',
    egidsLabel: 'Dormant',
    speakerCount: 0,
    region: 'Europe',
    country: 'Isle of Man',
    coordinates: [54.2, -4.5],
    family: 'Indo-European — Goidelic',
    characteristics: ['VSO word order', 'Initial consonant mutation', 'No infinitive', 'Tense–aspect contrast'],
    summary:
      'Manx is the Goidelic Celtic language of the Isle of Man. The last traditional native speaker died in 1974, but the ethnic community has led a sustained revival movement.',
    reasonsForDecline: [
      {
        category: 'Economic Displacement',
        description:
          'Tourism and trade with England made English the language of economic opportunity from the 18th century onward.',
      },
      {
        category: 'Global Dominance',
        description:
          'English-language schooling and the decline of Manx in church services eroded the last domains of use.',
      },
    ],
    revitalizationEfforts:
      "Manx is taught in all island schools, and Bunscoill Ghaelgagh is a Manx-medium primary school. The language is used in Tynwald ceremonies and there are several hundred new speakers.",
  },
  {
    id: 'cornish',
    name: 'Cornish',
    autonym: 'Kernewek',
    glottocode: 'corn1247',
    egidsLevel: '9',
    egidsLabel: 'Dormant',
    speakerCount: 0,
    region: 'Europe',
    country: 'United Kingdom',
    coordinates: [50.3, -5.1],
    family: 'Indo-European — Brythonic',
    characteristics: ['VSO word order', 'Initial consonant mutation', 'Brythonic phonology', 'No infinitive'],
    summary:
      'Cornish is a Brythonic Celtic language of Cornwall. It ceased as a community language in the late 18th century but has been the subject of a successful revival movement.',
    reasonsForDecline: [
      {
        category: 'Economic Displacement',
        description:
          'The Prayer Book Rebellion of 1549 and the introduction of English-language liturgy reduced Cornish to a spoken-only home language.',
      },
      {
        category: 'Global Dominance',
        description:
          'English economic dominance in mining and fishing marginalized Cornish; the last traditional speakers were coastal fishers.',
      },
    ],
    revitalizationEfforts:
      'Cornish is recognized under the European Charter for Regional or Minority Languages, taught in schools, and used in signage and broadcasting. Several hundred fluent new speakers exist.',
  },
  {
    id: 'hawaiian',
    name: 'Hawaiian',
    autonym: 'ʻŌlelo Hawaiʻi',
    glottocode: 'hawa1245',
    egidsLevel: '7',
    egidsLabel: 'Shifting',
    speakerCount: 24000,
    region: 'Oceania',
    country: 'United States',
    coordinates: [19.5, -155.5],
    family: 'Austronesian — Polynesian',
    characteristics: ['Open syllables', 'Small phoneme inventory (5 vowels, 8 consonants)', 'Reduplication', 'No grammatical gender'],
    summary:
      'Hawaiian is the Polynesian language of the Hawaiian Islands. After a catastrophic 19th-century decline, immersion schools have grown a new generation of speakers, though English remains dominant.',
    reasonsForDecline: [
      {
        category: 'Colonial Policy',
        description:
          'After the 1893 overthrow of the Hawaiian Kingdom, English became the sole language of government and schooling; Hawaiian was banned in schools for decades.',
      },
      {
        category: 'Economic Displacement',
        description:
          'The plantation economy and the influx of English- and Pidgin-speaking workers reduced the domains where Hawaiian was used.',
      },
    ],
    revitalizationEfforts:
      'Hawaiian is an official state language. ʻAha Pūnana Leo and Hawaiian-medium immersion schools (K–12) have produced thousands of new speakers, and the language is used in media and government.',
  },
  {
    id: 'maori-te-reo',
    name: 'Māori',
    autonym: 'Te Reo Māori',
    glottocode: 'maor1245',
    egidsLevel: '6b',
    egidsLabel: 'Threatened',
    speakerCount: 185000,
    region: 'Oceania',
    country: 'New Zealand',
    coordinates: [-38.5, 176.0],
    family: 'Austronesian — Polynesian',
    characteristics: ['Open syllables', 'Reduplication', 'Austronesian alignment', 'No grammatical gender'],
    summary:
      'Māori is the Polynesian language of the Indigenous people of Aotearoa New Zealand. It is an official language and widely taught, though intergenerational transmission remains uneven.',
    reasonsForDecline: [
      {
        category: 'Colonial Policy',
        description:
          'The Native Schools Act (1867) made English the sole medium of instruction; Māori was actively discouraged in schools for a century.',
      },
      {
        category: 'Urbanization',
        description:
          'Post-WWII Māori migration to cities broke up speech communities and accelerated the shift to English in the home.',
      },
    ],
    revitalizationEfforts:
      'Te Reo Māori is an official language; kōhanga reo (language nests), kura kaupapa (immersion schools), and Māori Television support ongoing revitalization.',
  },
  {
    id: 'yami',
    name: 'Yami',
    autonym: 'Syamiru',
    glottocode: 'yami1241',
    egidsLevel: '6b',
    egidsLabel: 'Threatened',
    speakerCount: 3600,
    region: 'Asia',
    country: 'Taiwan',
    coordinates: [22.4, 121.5],
    family: 'Austronesian — Malayo-Polynesian',
    characteristics: ['Austronesian alignment', 'Reduplication', 'No grammatical gender', 'Open syllables'],
    summary:
      'Yami (Tao) is the language of Orchid Island (Lanyu), Taiwan, spoken by the Tao people. It is still learned by children but is under pressure from Mandarin-language schooling.',
    reasonsForDecline: [
      {
        category: 'Forced Assimilation',
        description:
          'Mandarin-only schooling policies from the 1960s onward discouraged Indigenous languages in Taiwan.',
      },
      {
        category: 'Economic Displacement',
        description:
          'Integration with the Taiwanese economy and tourism brings Mandarin into daily life on Orchid Island.',
      },
    ],
    revitalizationEfforts:
      "Yami is part of Taiwan's Indigenous Languages Development Act and is taught in local schools with a growing body of digital materials.",
  },
  {
    id: 'saami-inari',
    name: 'Inari Sámi',
    autonym: 'anarâškielâ',
    glottocode: 'inar1238',
    egidsLevel: '8a',
    egidsLabel: 'Moribund',
    speakerCount: 300,
    region: 'Europe',
    country: 'Finland',
    coordinates: [68.9, 27.6],
    family: 'Uralic — Sámi',
    characteristics: ['Consonant gradation', 'Vowel length contrast', 'Agglutinative', 'No grammatical gender'],
    summary:
      'Inari Sámi is spoken around Lake Inari in northern Finland. It is one of the smallest Sámi languages by speakers, but a successful language nest program has produced new young speakers.',
    reasonsForDecline: [
      {
        category: 'Forced Assimilation',
        description:
          'Finnish-language schooling and post-war boarding schools discouraged Sámi languages in the Inari region.',
      },
      {
        category: 'Economic Displacement',
        description:
          'The shift from reindeer herding and fishing to a wage economy increased Finnish-language dominance.',
      },
    ],
    revitalizationEfforts:
      'Anarâškielâ servi (Inari Sámi Language Association) runs language nests and adult immersion; the language is now used in daycare and primary schooling.',
  },
  {
    id: 'nuu-chah-nulth',
    name: 'Nuu-chah-nulth',
    autonym: 'Nuučaan̓uł',
    glottocode: 'nuuc1238',
    egidsLevel: '8a',
    egidsLabel: 'Moribund',
    speakerCount: 600,
    region: 'Americas',
    country: 'Canada',
    coordinates: [49.5, -126.5],
    family: 'Wakashan',
    characteristics: ['Polysynthetic', 'Consonant gradation', 'Glottalized consonants', 'Pharyngeal consonants'],
    summary:
      'Nuu-chah-nulth is a Wakashan language of the Pacific coast of Vancouver Island. It is renowned among linguists for its complex phonology and early documentation by Edward Sapir.',
    reasonsForDecline: [
      {
        category: 'Forced Assimilation',
        description:
          'Residential schools and the potlatch ban suppressed ceremonial and family contexts where the language was used.',
      },
      {
        category: 'Global Dominance',
        description:
          'English became dominant in schooling, media, and the fishing and forestry economies.',
      },
    ],
    revitalizationEfforts:
      'The Nuu-chah-nulth Tribal Council runs language programs, a FirstVoices digital archive, and community classes with elders.',
  },
  {
    id: 'khoekhoe',
    name: 'Khoekhoe',
    autonym: 'Khoekhoegowab',
    glottocode: 'khoi1238',
    egidsLevel: '8a',
    egidsLabel: 'Moribund',
    speakerCount: 200000,
    region: 'Africa',
    country: 'Namibia',
    coordinates: [-24.5, 18.0],
    family: 'Khoe-Kwadi',
    characteristics: ['Click consonants', 'Tone system', 'Gendered noun classes', 'Agglutinative'],
    summary:
      'Khoekhoe (Nama/Damara) is a Khoisan language of Namibia, Botswana, and South Africa. While it has a sizable speaker community, transmission to children is declining in many areas.',
    reasonsForDecline: [
      {
        category: 'Colonial Policy',
        description:
          'German colonial rule and later apartheid policies displaced Khoekhoe communities and promoted Afrikaans and German.',
      },
      {
        category: 'Urbanization',
        description:
          'Migration to Windhoek and other towns shifts families to Afrikaans and English in the home.',
      },
    ],
    revitalizationEfforts:
      'Khoekhoe is a recognized national language in Namibia, used in some schooling and broadcasting, and supported by community organizations.',
  },
  {
    id: 'n|uu',
    name: 'N|uu',
    autonym: 'N|uu',
    glottocode: 'nuuu1239',
    egidsLevel: '8b',
    egidsLabel: 'Nearly Extinct',
    speakerCount: 1,
    region: 'Africa',
    country: 'South Africa',
    coordinates: [-28.0, 22.0],
    family: 'Tuu — ǃKwi',
    characteristics: ['Click consonants (4 types)', 'Tone system', 'Language Isolate family', 'Complex phonology'],
    summary:
      'N|uu is a Tuu language of the Northern Cape, one of the last surviving languages of the ǃKwi branch. Only a single fluent elder remained in recent documentation.',
    reasonsForDecline: [
      {
        category: 'Colonial Policy',
        description:
          'Colonial expansion and apartheid-era relocation pushed N|uu speakers into Afrikaans-speaking communities.',
      },
      {
        category: 'Forced Assimilation',
        description:
          'Intergenerational transmission broke as families shifted to Nama and Afrikaans for economic survival.',
      },
    ],
    revitalizationEfforts:
      'The African Tongue Project and community members have produced a N|uu orthography, dictionary, and teaching materials for the elder and her family.',
  },
  {
    id: 'yagua',
    name: 'Yagua',
    autonym: 'Nijyamïï',
    glottocode: 'yagu1244',
    egidsLevel: '7',
    egidsLabel: 'Shifting',
    speakerCount: 6000,
    region: 'Americas',
    country: 'Peru',
    coordinates: [-3.5, -73.0],
    family: 'Peba-Yagua',
    characteristics: ['Classifier suffixes', 'Polysynthetic', 'No grammatical gender', 'Small phoneme inventory'],
    summary:
      'Yagua is the last surviving language of the Peba-Yagua family, spoken in the Loreto region of the Peruvian Amazon. Children increasingly grow up with Spanish as their first language.',
    reasonsForDecline: [
      {
        category: 'Economic Displacement',
        description:
          'Spanish-language schooling and integration into the regional market economy draw youth away from Yagua.',
      },
      {
        category: 'Urbanization',
        description:
          'Migration to Iquitos and river-trade towns accelerates the shift to Spanish.',
      },
    ],
    revitalizationEfforts:
      'Peru recognizes Yagua as an official Indigenous language; bilingual education programs and community radio support limited revitalization.',
  },
  {
    id: 'udmurt',
    name: 'Udmurt',
    autonym: 'Удмурт кыл',
    glottocode: 'udmu1235',
    egidsLevel: '6b',
    egidsLabel: 'Threatened',
    speakerCount: 324000,
    region: 'Europe',
    country: 'Russia',
    coordinates: [57.0, 52.5],
    family: 'Uralic — Permic',
    characteristics: ['Agglutinative', 'Vowel harmony', 'No grammatical gender', 'Tone (limited)'],
    summary:
      'Udmurt is a Permic language of the Udmurt Republic in Russia. It is still used in rural areas and media, but younger Udmurts increasingly use Russian as their primary language.',
    reasonsForDecline: [
      {
        category: 'Global Dominance',
        description:
          'Russian is the dominant language of higher education, employment, and media across the Russian Federation.',
      },
      {
        category: 'Urbanization',
        description:
          'Migration to Izhevsk and other cities reduces daily use of Udmurt among youth.',
      },
    ],
    revitalizationEfforts:
      'Udmurt is taught in schools and used in regional media; the Udmurt Institute sponsors cultural festivals and online resources.',
  },
  {
    id: 'uduge',
    name: 'Uda',
    autonym: 'Uda',
    glottocode: 'udaa1238',
    egidsLevel: '8b',
    egidsLabel: 'Nearly Extinct',
    speakerCount: 2,
    region: 'Asia',
    country: 'Malaysia',
    coordinates: [4.5, 102.0],
    family: 'Austronesian — Malayo-Polynesian',
    characteristics: ['Austronesian alignment', 'Reduplication', 'Open syllables', 'No grammatical gender'],
    summary:
      'Uda (a variety of the Aslian branch) is spoken in peninsular Malaysia. Only a handful of elders retain fluent speech after decades of shift to Malay.',
    reasonsForDecline: [
      {
        category: 'Economic Displacement',
        description:
          'Malay is the sole medium of schooling and government, creating strong pressure to abandon Aslian languages.',
      },
      {
        category: 'Urbanization',
        description:
          'Resettlement of Orang Asli communities into larger villages fragments speech networks.',
      },
    ],
    revitalizationEfforts:
      'Malaysian university linguists have documented Uda with a wordlist and oral texts; community-led classes are small but ongoing.',
  },
  {
    id: 'bani',
    name: 'Bani',
    autonym: 'Bani',
    glottocode: 'bani1241',
    egidsLevel: '8a',
    egidsLabel: 'Moribund',
    speakerCount: 50,
    region: 'Africa',
    country: 'Nigeria',
    coordinates: [9.5, 8.5],
    family: 'Niger-Congo — Plateau',
    characteristics: ['Tone system', 'Agglutinative', 'Noun class system', 'No grammatical gender'],
    summary:
      'Bani is a Plateau language of central Nigeria. A small community of elders retains the language; younger generations have shifted to Hausa and English.',
    reasonsForDecline: [
      {
        category: 'Global Dominance',
        description:
          'English is the language of education and administration; Hausa dominates regional trade.',
      },
      {
        category: 'Urbanization',
        description:
          'Migration to Jos and other towns disperses the small Bani-speaking community.',
      },
    ],
    revitalizationEfforts:
      'Local cultural associations and Nigerian universities have begun documentation; a basic orthography and primer are in development.',
  },
  {
    id: 'muru',
    name: 'Muru',
    autonym: 'Muru',
    glottocode: 'muru1241',
    egidsLevel: '8a',
    egidsLabel: 'Moribund',
    speakerCount: 150,
    region: 'Asia',
    country: 'India',
    coordinates: [27.5, 88.5],
    family: 'Sino-Tibetan — Tibeto-Burman',
    characteristics: ['Tone system', 'Agglutinative', 'Evidentiality', 'No grammatical gender'],
    summary:
      'Muru is a Tibeto-Burman language of the eastern Himalaya. Only a small community of elders speaks it; younger generations use Nepali and Hindi.',
    reasonsForDecline: [
      {
        category: 'Global Dominance',
        description:
          'Nepali and Hindi dominate schooling, media, and employment in the region.',
      },
      {
        category: 'Economic Displacement',
        description:
          'Outmigration for labor breaks up the small Muru-speaking community.',
      },
    ],
    revitalizationEfforts:
      'Community documentation projects and a local cultural society have produced a Muru phrasebook and audio recordings.',
  },
  {
    id: 'piraha',
    name: 'Pirahã',
    autonym: 'Xapaitíiso',
    glottocode: 'pira1251',
    egidsLevel: '8a',
    egidsLabel: 'Moribund',
    speakerCount: 800,
    region: 'Americas',
    country: 'Brazil',
    coordinates: [-7.0, -62.0],
    family: 'Mura — Pirahã',
    characteristics: ['Polysynthetic', 'No recursion (claimed)', 'Tone system', 'No numerals'],
    summary:
      'Pirahã is the last surviving language of the Mura family, spoken along the Maici River in Amazonas, Brazil. It is famous in linguistics for debates about its grammatical structure.',
    reasonsForDecline: [
      {
        category: 'Economic Displacement',
        description:
          'Portuguese-language schooling and integration into the regional economy draw Pirahã youth away from the language.',
      },
      {
        category: 'Global Dominance',
        description:
          'Portuguese dominates media and trade in the region.',
      },
    ],
    revitalizationEfforts:
      'Pirahã is documented by linguists and used in daily life within the community; bilingual education is limited but growing.',
  },
  {
    id: 'coos',
    name: 'Hanis',
    autonym: 'Hanis',
    glottocode: 'coos1239',
    egidsLevel: '10',
    egidsLabel: 'Extinct',
    speakerCount: 0,
    region: 'Americas',
    country: 'United States',
    coordinates: [43.5, -124.0],
    family: 'Coosan',
    characteristics: ['Polysynthetic', 'Agglutinative', 'No grammatical gender', 'Small phoneme inventory'],
    summary:
      'Hanis was the Coosan language of the Oregon coast. The last fluent speaker died in 1972; the language survives only in archival recordings and documentation.',
    reasonsForDecline: [
      {
        category: 'Forced Assimilation',
        description:
          'Federal removal policies and boarding schools disrupted Coosan communities in the 19th century.',
      },
      {
        category: 'Economic Displacement',
        description:
          'The shift to English in the fishing and timber economies eliminated the last domains of use.',
      },
    ],
    revitalizationEfforts:
      'The Coquille and Coos tribes use archival materials for language reclamation and cultural education programs.',
  },
  {
    id: 'unserdeutsch',
    name: 'Unserdeutsch',
    autonym: 'Unserdeutsch',
    glottocode: 'unse1234',
    egidsLevel: '8a',
    egidsLabel: 'Moribund',
    speakerCount: 100,
    region: 'Oceania',
    country: 'Papua New Guinea',
    coordinates: [-5.5, 150.0],
    family: 'Creole — German-based',
    characteristics: ['Creole', 'German lexicon', 'SVO word order', 'Simplified morphology'],
    summary:
      'Unserdeutsch is a German-based creole spoken in Papua New Guinea, descended from children of German missionaries and local mothers. It is one of the rarest creoles in the world.',
    reasonsForDecline: [
      {
        category: 'Colonial Policy',
        description:
          'After World War I, German colonial influence collapsed and English and Tok Pisin became dominant.',
      },
      {
        category: 'Global Dominance',
        description:
          'Tok Pisin and English are the languages of education and national life, displacing Unserdeutsch.',
      },
    ],
    revitalizationEfforts:
      'Linguists have documented Unserdeutsch with a grammar and dictionary; community interest in preservation is growing.',
  },
  {
    id: 'dyirbal',
    name: 'Dyirbal',
    autonym: 'Dyirbal',
    glottocode: 'dyir1243',
    egidsLevel: '7',
    egidsLabel: 'Shifting',
    speakerCount: 8,
    region: 'Oceania',
    country: 'Australia',
    coordinates: [-17.5, 145.5],
    family: 'Pama-Nyungan',
    characteristics: ['Ergative alignment', 'Four noun classes', 'Polysynthetic', 'Avoidance speech register'],
    summary:
      'Dyirbal is a Pama-Nyungan language of north Queensland, famous among linguists for its four-way noun class system and the "mother-in-law" avoidance register.',
    reasonsForDecline: [
      {
        category: 'Forced Assimilation',
        description:
          'Government assimilation policies and missions removed children from families and punished Indigenous languages.',
      },
      {
        category: 'Economic Displacement',
        description:
          'The shift to English in towns and the cattle industry eroded Dyirbal-speaking communities.',
      },
    ],
    revitalizationEfforts:
      'Dyirbal is documented in a comprehensive grammar and dictionary; community language classes are small but ongoing.',
  },
  {
    id: 'warlpiri',
    name: 'Warlpiri',
    autonym: 'Warlpiri',
    glottocode: 'warl1253',
    egidsLevel: '6b',
    egidsLabel: 'Threatened',
    speakerCount: 3000,
    region: 'Oceania',
    country: 'Australia',
    coordinates: [-21.0, 132.0],
    family: 'Pama-Nyungan',
    characteristics: ['Polysynthetic', 'Free word order', 'Ergative alignment', 'Avoidance speech register'],
    summary:
      'Warlpiri is a Pama-Nyungan language of the Tanami Desert. It is one of the strongest Australian Aboriginal languages, still learned by children in some communities, but under pressure from English and Kriol.',
    reasonsForDecline: [
      {
        category: 'Forced Assimilation',
        description:
          'Assimilation policies and missions disrupted traditional life and language transmission.',
      },
      {
        category: 'Global Dominance',
        description:
          'English and Kriol are increasingly used in media, schooling, and inter-community communication.',
      },
    ],
    revitalizationEfforts:
      'Warlpiri is used in community media, bilingual education programs, and a digital archive; a Warlpiri-English dictionary is widely available.',
  },
  {
    id: 'kawaiisu',
    name: 'Kawaiisu',
    autonym: 'Nɨɨ abigɨtɨ',
    glottocode: 'kawa1271',
    egidsLevel: '8b',
    egidsLabel: 'Nearly Extinct',
    speakerCount: 1,
    region: 'Americas',
    country: 'United States',
    coordinates: [35.4, -118.0],
    family: 'Uto-Aztecan — Numic',
    characteristics: ['Agglutinative', 'Vowel length contrast', 'No grammatical gender', 'Small phoneme inventory'],
    summary:
      'Kawaiisu is a Numic language of southern California. Only a single fluent elder remains, though cultural preservation efforts continue.',
    reasonsForDecline: [
      {
        category: 'Forced Assimilation',
        description:
          'Spanish and English colonization, missionization, and boarding schools disrupted Kawaiisu communities.',
      },
      {
        category: 'Economic Displacement',
        description:
          'Integration into the Californian economy shifted families to English.',
      },
    ],
    revitalizationEfforts:
      'The Kawaiisu Language and Cultural Center runs classes, produces a dictionary, and maintains a digital archive with the last elder.',
  },
  {
    id: 'romani-welsh',
    name: 'Welsh Romani',
    autonym: 'Kālo',
    glottocode: 'wels1237',
    egidsLevel: '10',
    egidsLabel: 'Extinct',
    speakerCount: 0,
    region: 'Europe',
    country: 'United Kingdom',
    coordinates: [52.0, -3.0],
    family: 'Indo-European — Indo-Aryan',
    characteristics: ['Romani lexicon', 'Welsh phonology', 'No grammatical gender', 'Agglutinative'],
    summary:
      'Welsh Romani was a distinct dialect of Romani spoken by the Kale (Welsh Romani) community. It declined through the 20th century and is now extinct as a first language.',
    reasonsForDecline: [
      {
        category: 'Forced Assimilation',
        description:
          'Sedentary schooling and housing policies integrated Romani families into English- and Welsh-speaking society.',
      },
      {
        category: 'Global Dominance',
        description:
          'English became the dominant language of employment and public life for Romani communities in Wales.',
      },
    ],
    revitalizationEfforts:
      'Archival recordings and a community dictionary preserve Welsh Romani for cultural and historical study.',
  },
  {
    id: 'sami-skolt',
    name: 'Skolt Sámi',
    autonym: 'sääʹmǩiõll',
    glottocode: 'skol1238',
    egidsLevel: '8a',
    egidsLabel: 'Moribund',
    speakerCount: 300,
    region: 'Europe',
    country: 'Finland',
    coordinates: [68.7, 28.5],
    family: 'Uralic — Sámi',
    characteristics: ['Consonant gradation', 'Tone (limited)', 'Agglutinative', 'No grammatical gender'],
    summary:
      'Skolt Sámi is spoken by the Skolt Sámi community in the Inari region of Finland and the Kola Peninsula of Russia. It is critically endangered but has a growing number of new speakers through language nests.',
    reasonsForDecline: [
      {
        category: 'War & Conflict',
        description:
          'World War II forced the evacuation and relocation of Skolt Sámi communities, fragmenting the speech network.',
      },
      {
        category: 'Forced Assimilation',
        description:
          'Finnish- and Russian-language schooling suppressed Sámi languages for generations.',
      },
    ],
    revitalizationEfforts:
      'Skolt Sámi is taught in daycare and primary schools; the Sámi Education Institute runs language nest programs and produces digital resources.',
  },
  {
    id: 'bats',
    name: 'Batsbi',
    autonym: 'Batsba motjiti',
    glottocode: 'bats1245',
    egidsLevel: '8a',
    egidsLabel: 'Moribund',
    speakerCount: 500,
    region: 'Asia',
    country: 'Georgia',
    coordinates: [42.4, 44.6],
    family: 'Nakh-Dagestanian — Nakh',
    characteristics: ['Ergative alignment', 'Complex consonant clusters', 'Agglutinative', 'No grammatical gender'],
    summary:
      'Batsbi (Tsova-Tush) is a Nakh language spoken in the Tushetia region of Georgia. It is used by a small community in the village of Zemo Alvani, but children increasingly use Georgian.',
    reasonsForDecline: [
      {
        category: 'Economic Displacement',
        description:
          'Migration from highland Tushetia to lowland villages and cities shifts families to Georgian.',
      },
      {
        category: 'Global Dominance',
        description:
          'Georgian is the sole medium of schooling and public life.',
      },
    ],
    revitalizationEfforts:
      'Batsbi is documented in academic grammars; community and university efforts produce teaching materials and digital archives.',
  },
  {
    id: 'kashaya',
    name: 'Kashaya',
    autonym: 'Kashaya',
    glottocode: 'kash1253',
    egidsLevel: '8a',
    egidsLabel: 'Moribund',
    speakerCount: 45,
    region: 'Americas',
    country: 'United States',
    coordinates: [38.7, -123.3],
    family: 'Pomoan',
    characteristics: ['Polysynthetic', 'Consonant gradation', 'Tone system', 'No grammatical gender'],
    summary:
      'Kashaya is a Pomoan language of the Kashia Pomo community in northern California. A small group of elders speaks the language; documentation is extensive thanks to linguist Robert Oswalt.',
    reasonsForDecline: [
      {
        category: 'Forced Assimilation',
        description:
          'Missionization and boarding schools disrupted Pomo communities and punished Indigenous languages.',
      },
      {
        category: 'Economic Displacement',
        description:
          'Integration into the Californian economy shifted families to English.',
      },
    ],
    revitalizationEfforts:
      'The Kashia Pomo Band operates language classes and a digital archive; a comprehensive dictionary and grammar are available.',
  },
  {
    id: 'wampanoag',
    name: 'Wôpanâak',
    autonym: 'Wôpanâôt8ôk',
    glottocode: 'wamp1236',
    egidsLevel: '9',
    egidsLabel: 'Dormant',
    speakerCount: 0,
    region: 'Americas',
    country: 'United States',
    coordinates: [41.6, -70.5],
    family: 'Algonquian',
    characteristics: ['Polysynthetic', 'Agglutinative', 'No grammatical gender', 'No tone'],
    summary:
      'Wôpanâak (Wampanoag) was spoken in what is now Massachusetts and Rhode Island. It ceased to be spoken in the 19th century but has been the subject of a remarkable revival using colonial-era documents.',
    reasonsForDecline: [
      {
        category: 'Colonial Policy',
        description:
          'English colonization, King Philip\u2019s War (1675–76), and the sale of Indigenous people into slavery devastated Wampanoag communities.',
      },
      {
        category: 'Forced Assimilation',
        description:
          'English-only schooling and Christianization eroded the last domains of Wôpanâak use.',
      },
    ],
    revitalizationEfforts:
      'The Wôpanâak Language Reclamation Project has trained new speakers from colonial-era Bibles and legal documents, and operates a language immersion school.',
  },
  {
    id: 'barasana',
    name: 'Barasana',
    autonym: 'Bārāsāna',
    glottocode: 'bara1304',
    egidsLevel: '7',
    egidsLabel: 'Shifting',
    speakerCount: 1800,
    region: 'Americas',
    country: 'Colombia',
    coordinates: [-0.5, -70.5],
    family: 'Tucanoan',
    characteristics: ['Tone system', 'Agglutinative', 'Exogamous language groups', 'No grammatical gender'],
    summary:
      'Barasana is a Tucanoan language of the Vaupés region of Colombia, where language is tied to patrilineal identity. Spanish-language schooling increasingly draws youth away.',
    reasonsForDecline: [
      {
        category: 'Economic Displacement',
        description:
          'Spanish is the medium of schooling and regional trade in the Vaupés.',
      },
      {
        category: 'Urbanization',
        description:
          'Migration to regional towns weakens the linguistic exogamy system that sustains the language.',
      },
    ],
    revitalizationEfforts:
      'Barasana is documented in a grammar and dictionary; bilingual education programs operate in some communities.',
  },
  {
    id: 'kusunda',
    name: 'Kusunda',
    autonym: 'Gyani Mai',
    glottocode: 'kusu1245',
    egidsLevel: '8b',
    egidsLabel: 'Nearly Extinct',
    speakerCount: 3,
    region: 'Asia',
    country: 'Nepal',
    coordinates: [28.0, 84.5],
    family: 'Language Isolate',
    characteristics: ['Language Isolate', 'Unique pronouns', 'No grammatical gender', 'Small phoneme inventory'],
    summary:
      'Kusunda is a language isolate of central Nepal, traditionally spoken by a semi-nomadic community. Only a few elders retain fluent speech.',
    reasonsForDecline: [
      {
        category: 'Economic Displacement',
        description:
          'Sedentization and integration into the Nepali economy shifted Kusunda families to Nepali.',
      },
      {
        category: 'Global Dominance',
        description:
          'Nepali dominates schooling, media, and public life.',
      },
    ],
    revitalizationEfforts:
      'The Language Commission of Nepal and community elders have produced a Kusunda phrasebook and audio archive; a small school program is in development.',
  },
  {
    id: 'xiri',
    name: 'Xiri',
    autonym: 'Xiri',
    glottocode: 'xiri1238',
    egidsLevel: '8b',
    egidsLabel: 'Nearly Extinct',
    speakerCount: 2,
    region: 'Africa',
    country: 'South Africa',
    coordinates: [-32.0, 18.5],
    family: 'Khoe-Kwadi',
    characteristics: ['Click consonants', 'Tone system', 'Agglutinative', 'No grammatical gender'],
    summary:
      'Xiri (Griqua) is a Khoekhoe-related language of the Northern Cape. Only a handful of elders retain partial fluency after centuries of shift to Afrikaans.',
    reasonsForDecline: [
      {
        category: 'Colonial Policy',
        description:
          'Colonial expansion and apartheid-era relocation pushed Xiri speakers into Afrikaans-speaking communities.',
      },
      {
        category: 'Forced Assimilation',
        description:
          'Intergenerational transmission broke as families shifted to Afrikaans for economic survival.',
      },
    ],
    revitalizationEfforts:
      'Community organizations and linguists have begun documenting Xiri with elder-led recordings and a phrasebook.',
  },
  {
    id: 'sami-ter',
    name: 'Ter Sámi',
    autonym: 'sääʹmǩiõll',
    glottocode: 'ters1234',
    egidsLevel: '10',
    egidsLabel: 'Extinct',
    speakerCount: 0,
    region: 'Europe',
    country: 'Russia',
    coordinates: [68.0, 36.0],
    family: 'Uralic — Sámi',
    characteristics: ['Consonant gradation', 'Agglutinative', 'No grammatical gender', 'Small phoneme inventory'],
    summary:
      'Ter Sámi was the easternmost Sámi language, spoken on the Kola Peninsula. The last speakers died in the late 20th century after Soviet-era relocation of Sámi communities.',
    reasonsForDecline: [
      {
        category: 'War & Conflict',
        description:
          'Soviet relocation of Sámi villages during and after World War II fragmented Ter Sámi communities.',
      },
      {
        category: 'Forced Assimilation',
        description:
          'Russian-language schooling and Soviet assimilation policies eliminated Sámi as a medium of instruction.',
      },
    ],
  },
  {
    id: 'gagauz',
    name: 'Gagauz',
    autonym: 'Gagauzça',
    glottocode: 'gaga1249',
    egidsLevel: '6b',
    egidsLabel: 'Threatened',
    speakerCount: 150000,
    region: 'Europe',
    country: 'Moldova',
    coordinates: [46.2, 28.6],
    family: 'Turkic',
    characteristics: ['Vowel harmony', 'Agglutinative', 'No grammatical gender', 'SOV word order'],
    summary:
      'Gagauz is a Turkic language of the Gagauz Autonomous Region of Moldova. It is used in media and schooling, but Russian increasingly dominates among younger speakers.',
    reasonsForDecline: [
      {
        category: 'Global Dominance',
        description:
          'Russian is the dominant language of higher education and inter-ethnic communication in the region.',
      },
      {
        category: 'Urbanization',
        description:
          'Migration to Chișinău and other cities shifts Gagauz families to Russian.',
      },
    ],
    revitalizationEfforts:
      'Gagauz is an official language of the autonomous region, taught in schools and used in regional media.',
  },
  {
    id: 'eyak',
    name: 'Eyak',
    autonym: 'I·yaq',
    glottocode: 'eyak1238',
    egidsLevel: '10',
    egidsLabel: 'Extinct',
    speakerCount: 0,
    region: 'Americas',
    country: 'United States',
    coordinates: [60.2, -145.0],
    family: 'Na-Dené',
    characteristics: ['Polysynthetic', 'Tone system', 'Classifier verb stems', 'No grammatical gender'],
    summary:
      'Eyak was a Na-Dené language of the Copper River delta in south-central Alaska, unrelated to neighboring Tlingit despite geographic proximity. The last fluent native speaker Marie Smith Jones died in 2008, making Eyak the first Alaska Native language to go extinct in modern times.',
    reasonsForDecline: [
      {
        category: 'Colonial Policy',
        description:
          'Russian and American colonization brought disease and displacement to the Eyak homeland; the Eyak were reduced to a tiny community around Cordova within decades of contact.',
      },
      {
        category: 'Global Dominance',
        description:
          'English and Tlingit became dominant in the region, and Eyak speakers shifted to both as the language lost its daily domains.',
      },
    ],
    revitalizationEfforts:
      'Linguist Michael Krauss produced a comprehensive dictionary and archive. The Eyak Language Revitalization Project uses archival recordings and AI tools to support new learners.',
  },
  {
    id: 'ubykh',
    name: 'Ubykh',
    autonym: 'Tʷaχəbza',
    glottocode: 'ubyk1238',
    egidsLevel: '10',
    egidsLabel: 'Extinct',
    speakerCount: 0,
    region: 'Asia',
    country: 'Russia',
    coordinates: [43.6, 39.7],
    family: 'Northwest Caucasian',
    characteristics: ['Extreme consonant inventory (84 consonants)', 'Agglutinative', 'Ergative alignment', 'No grammatical gender'],
    summary:
      'Ubykh was a Northwest Caucasian language famous for having one of the largest consonant inventories of any language, with 84 consonants and only two vowels. It was spoken along the northeastern Black Sea coast until the Circassian exile of 1864. The last fluent speaker Tevfik Esenç died in 1992.',
    reasonsForDecline: [
      {
        category: 'War & Conflict',
        description:
          'The Russian-Circassian War (1763–1864) ended with the exile of the entire Ubykh population to the Ottoman Empire, removing the language from its ancestral territory.',
      },
      {
        category: 'Forced Assimilation',
        description:
          'In exile the Ubykh dispersed among Circassian and Turkish communities, shifting to Adyghe and Turkish within two generations.',
      },
    ],
    revitalizationEfforts:
      'Linguists Georges Dumézil and Tevfik Esenç produced extensive documentation including a dictionary and grammar. The Ubykh corpus remains a key resource for Caucasian linguistics.',
  },
  {
    id: 'beothuk',
    name: 'Beothuk',
    autonym: 'Beothuk',
    glottocode: 'beot1238',
    egidsLevel: '10',
    egidsLabel: 'Extinct',
    speakerCount: 0,
    region: 'Americas',
    country: 'Canada',
    coordinates: [48.0, -55.0],
    family: 'Language Isolate',
    characteristics: ['Language Isolate', 'No grammatical gender', 'Small phoneme inventory', 'Agglutinative'],
    summary:
      'Beothuk was the language of the Indigenous Beothuk people of Newfoundland. The last known Beothuk, Shanawdithit, died in 1829. The language is poorly documented and its classification remains uncertain.',
    reasonsForDecline: [
      {
        category: 'War & Conflict',
        description:
          'Armed conflict with European settlers and bounty systems encouraged violence against Beothuk communities throughout the 18th and early 19th centuries.',
      },
      {
        category: 'Colonial Policy',
        description:
          'Loss of access to coastal resources and the interior displacement by European fishing settlements pushed the Beothuk into starvation and isolation.',
      },
    ],
    revitalizationEfforts:
      'The Beothuk are extinct as a people; limited documentation by Shanawdithit and settler records preserve fragmentary vocabulary for academic study.',
  },
  {
    id: 'old-prussian',
    name: 'Prussian',
    autonym: 'Prūsiska',
    glottocode: 'prus1238',
    egidsLevel: '10',
    egidsLabel: 'Extinct',
    speakerCount: 0,
    region: 'Europe',
    country: 'Russia',
    coordinates: [54.5, 21.0],
    family: 'Indo-European — Baltic',
    characteristics: ['Agglutinative', 'No grammatical gender', 'Vowel length contrast', 'Small phoneme inventory'],
    summary:
      'Old Prussian was a Baltic language spoken by the Old Prussians of the southeastern Baltic coast, in what is now the Kaliningrad exclave and parts of Poland. It went extinct in the early 18th century after centuries of Germanization.',
    reasonsForDecline: [
      {
        category: 'Colonial Policy',
        description:
          'The Teutonic Knights conquered Prussian lands in the 13th century, imposing German as the language of administration, church, and commerce.',
      },
      {
        category: 'Forced Assimilation',
        description:
          'The Reformation and German-language schooling eliminated the last domains of Prussian use; assimilation into German-speaking society was complete by the early 1700s.',
      },
    ],
    revitalizationEfforts:
      'A small community of enthusiasts and academics works with the Prussian Catechism (1545) and surviving wordlists to reconstruct the language for cultural and historical purposes.',
  },
  {
    id: 'polabian',
    name: 'Polabian',
    autonym: 'Połobske',
    glottocode: 'pola1238',
    egidsLevel: '10',
    egidsLabel: 'Extinct',
    speakerCount: 0,
    region: 'Europe',
    country: 'Germany',
    coordinates: [53.5, 11.5],
    family: 'Indo-European — West Slavic',
    characteristics: ['Agglutinative', 'Vowel length contrast', 'No grammatical gender', 'Small phoneme inventory'],
    summary:
      'Polabian was a West Slavic language spoken along the Elbe River in what is now eastern Germany. It gradually disappeared under centuries of Germanization, with the last known speakers dying in the early 18th century.',
    reasonsForDecline: [
      {
        category: 'Colonial Policy',
        description:
          'German expansion eastward from the 12th century onward displaced Slavic populations and imposed German in administration and church life.',
      },
      {
        category: 'Global Dominance',
        description:
          'German became the sole language of education, commerce, and social mobility, leaving Polabian confined to remote villages until its extinction.',
      },
    ],
    revitalizationEfforts:
      'Polabian is documented in a vocabulary list (1705) and a phrasebook; academic linguists use these sources for comparative Slavic studies.',
  },
  {
    id: 'hittite',
    name: 'Hittite',
    autonym: 'Nesili',
    glottocode: 'hitt1238',
    egidsLevel: '10',
    egidsLabel: 'Extinct',
    speakerCount: 0,
    region: 'Asia',
    country: 'Turkey',
    coordinates: [40.0, 34.6],
    family: 'Indo-European — Anatolian',
    characteristics: ['Agglutinative', 'Cuneiform script', 'No grammatical gender', 'SOV word order'],
    summary:
      'Hittite was the language of the Hittite Empire, spoken in Anatolia from approximately 1600 to 1180 BC. It is the earliest attested Indo-European language, preserved in thousands of cuneiform tablets from the capital Hattusa.',
    reasonsForDecline: [
      {
        category: 'War & Conflict',
        description:
          'The collapse of the Hittite Empire around 1180 BC, driven by internal instability and the Bronze Age collapse, ended Hittite as a written and spoken language.',
      },
      {
        category: 'Global Dominance',
        description:
          'Phrygian and later Greek and Lydian dominance in Anatolia replaced Hittite in all domains of public life.',
      },
    ],
    revitalizationEfforts:
      'Hittite is extensively documented in cuneiform archives excavated at Hattusa (Boğazköy); the Hethitisches Wörterbuch project provides a comprehensive dictionary for scholars.',
  },
  {
    id: 'tocharian',
    name: 'Tocharian',
    autonym: 'Kuchean',
    glottocode: 'toch1238',
    egidsLevel: '10',
    egidsLabel: 'Extinct',
    speakerCount: 0,
    region: 'Asia',
    country: 'China',
    coordinates: [41.7, 82.9],
    family: 'Indo-European — Tocharian',
    characteristics: ['Agglutinative', 'Brahmi script', 'No grammatical gender', 'SOV word order'],
    summary:
      'Tocharian refers to two closely related Indo-European languages (Tocharian A and B) spoken in the Tarim Basin of Xinjiang from around the 5th to 9th centuries AD. They were discovered in manuscript fragments at Silk Road oasis sites and represent a unique branch of Indo-European.',
    reasonsForDecline: [
      {
        category: 'War & Conflict',
        description:
          'The expansion of the Uyghur Khaganate into the Tarim Basin in the 9th century displaced Tocharian-speaking communities.',
      },
      {
        category: 'Global Dominance',
        description:
          'Old Uyghur and other Turkic languages replaced Tocharian in trade, religion, and daily life along the Silk Road.',
      },
    ],
    revitalizationEfforts:
      'Tocharian is documented in thousands of manuscript fragments from Turfan and other Silk Road sites; academic projects continue to edit and translate the corpus.',
  },
  {
    id: 'crimean-gothic',
    name: 'Crimean Gothic',
    autonym: 'Gotisch',
    glottocode: 'crim1238',
    egidsLevel: '10',
    egidsLabel: 'Extinct',
    speakerCount: 0,
    region: 'Europe',
    country: 'Ukraine',
    coordinates: [44.5, 34.0],
    family: 'Indo-European — East Germanic',
    characteristics: ['Germanic lexicon', 'No grammatical gender', 'Agglutinative', 'Small phoneme inventory'],
    summary:
      'Crimean Gothic was the last surviving descendant of the East Germanic Gothic language, spoken by isolated communities in Crimea until the 18th century. It is known primarily from a word list recorded by the Flemish diplomat Ogier Ghiselin de Busbecq in 1562.',
    reasonsForDecline: [
      {
        category: 'War & Conflict',
        description:
          'Ottoman and Russian conflicts in Crimea repeatedly devastated the small Gothic-speaking communities over centuries.',
      },
      {
        category: 'Forced Assimilation',
        description:
          'Assimilation into the Crimean Tatar-speaking majority and the dispersion of Crimean communities eliminated the last speakers by the late 1700s.',
      },
    ],
    revitalizationEfforts:
      'Busbecq\u2019s 16th-century word list and scattered historical references preserve fragmentary Crimean Gothic for comparative Germanic linguistics.',
  },
  {
    id: 'bo',
    name: 'Bo',
    autonym: 'Aka-Bo',
    glottocode: 'boaa1238',
    egidsLevel: '10',
    egidsLabel: 'Extinct',
    speakerCount: 0,
    region: 'Asia',
    country: 'India',
    coordinates: [12.0, 92.8],
    family: 'Great Andamanese',
    characteristics: ['Language Isolate family', 'Agglutinative', 'No grammatical gender', 'Small phoneme inventory'],
    summary:
      'Bo was one of the Great Andamanese languages of the Andaman Islands. The last fluent speaker Boa Sr died in 2010, ending a language that had survived for tens of thousands of years.',
    reasonsForDecline: [
      {
        category: 'Colonial Policy',
        description:
          'The British colonial penal settlement on the Andamans from 1858 onward introduced disease and displaced Andamanese communities from their ancestral territories.',
      },
      {
        category: 'War & Conflict',
        description:
          'Epidemics of measles, pneumonia, and syphilis introduced by colonizers and settlers killed the majority of Great Andamanese speakers within decades.',
      },
    ],
    revitalizationEfforts:
      'Linguist Anvita Abbi documented Bo and the surviving Great Andamanese languages with the last speakers, producing a dictionary and oral text archive.',
  },
  {
    id: 'timucua',
    name: 'Timucua',
    autonym: 'Timucua',
    glottocode: 'timu1238',
    egidsLevel: '10',
    egidsLabel: 'Extinct',
    speakerCount: 0,
    region: 'Americas',
    country: 'United States',
    coordinates: [29.5, -81.5],
    family: 'Language Isolate',
    characteristics: ['Language Isolate', 'Agglutinative', 'No grammatical gender', 'Small phoneme inventory'],
    summary:
      'Timucua was the language of the Timucua people of northern Florida and southern Georgia. It is one of the best-documented extinct Native American languages of the Southeast, thanks to Spanish missionary texts from the 17th century. It went extinct by the early 18th century.',
    reasonsForDecline: [
      {
        category: 'Colonial Policy',
        description:
          'The Spanish mission system concentrated Timucua populations, introducing devastating European diseases that reduced the population by over 90%.',
      },
      {
        category: 'War & Conflict',
        description:
          'English and Creek raids from the north in the early 1700s destroyed the remaining Timucua communities and enslaved survivors.',
      },
    ],
    revitalizationEfforts:
      'Timucua is documented in four catechisms and a grammar compiled by Spanish Franciscan missionaries; the corpus is studied by scholars of Southeastern Native languages.',
  },
  {
    id: 'yaghan',
    name: 'Yaghan',
    autonym: 'Yámana',
    glottocode: 'yaga1245',
    egidsLevel: '9',
    egidsLabel: 'Dormant',
    speakerCount: 0,
    region: 'Americas',
    country: 'Chile',
    coordinates: [54.9, -68.0],
    family: 'Language Isolate',
    characteristics: ['Language Isolate', 'Nasalized vowels', 'Complex consonant clusters', 'No grammatical gender'],
    summary:
      'Yaghan (Yámana) is a language isolate of Tierra del Fuego, once spoken by the southernmost people in the world. The last fluent native speaker Cristina Calderón died in 2022. The Yaghan community retains a distinct cultural identity and revival efforts are ongoing.',
    reasonsForDecline: [
      {
        category: 'Colonial Policy',
        description:
          'European contact from the 19th century introduced disease and displacement; the Yaghan population collapsed from an estimated 3,000 to fewer than 200 within decades.',
      },
      {
        category: 'Economic Displacement',
        description:
          'The shift to Spanish and the collapse of traditional subsistence drew Yaghan families into Chilean and Argentine settlements, abandoning the language.',
      },
    ],
    revitalizationEfforts:
      'Cristina Calderón and her daughter worked with linguists to produce a Yaghan dictionary, CD of songs, and cultural archive. The community in Villa Ukika maintains cultural and language reclamation activities.',
  },
  {
    id: 'lenape',
    name: 'Lenape',
    autonym: 'Lënape',
    glottocode: 'unam1238',
    egidsLevel: '9',
    egidsLabel: 'Dormant',
    speakerCount: 0,
    region: 'Americas',
    country: 'United States',
    coordinates: [40.5, -75.0],
    family: 'Algonquian',
    characteristics: ['Polysynthetic', 'Agglutinative', 'No grammatical gender', 'No tone'],
    summary:
      'Lenape (Unami Delaware) is the Algonquian language of the Lenape people, historically spoken in the Delaware Valley and now scattered across Oklahoma, Ontario, and other diaspora communities. No fluent first-language speakers remain, but the Delaware community retains a strong identity and active revival programs.',
    reasonsForDecline: [
      {
        category: 'Colonial Policy',
        description:
          'Successive forced removals from the Delaware Valley to Ohio, then Kansas, then Indian Territory (Oklahoma) shattered the speech community over the 18th and 19th centuries.',
      },
      {
        category: 'Forced Assimilation',
        description:
          'Federal boarding schools punished Lenape children for speaking their language, severing intergenerational transmission.',
      },
    ],
    revitalizationEfforts:
      'The Lenape Language Preservation Project offers online classes and digital resources. The Delaware Tribe of Indians and Delaware Nation in Oklahoma support community language programs using historical documentation.',
  },
  {
    id: 'tunica',
    name: 'Tunica',
    autonym: 'Tunica',
    glottocode: 'tuni1243',
    egidsLevel: '9',
    egidsLabel: 'Dormant',
    speakerCount: 0,
    region: 'Americas',
    country: 'United States',
    coordinates: [31.0, -91.5],
    family: 'Language Isolate',
    characteristics: ['Language Isolate', 'Polysynthetic', 'No grammatical gender', 'Small phoneme inventory'],
    summary:
      'Tunica is a language isolate of the Lower Mississippi River, historically spoken by the Tunica people in what is now Louisiana and Mississippi. The last fluent speaker Sesostrie Youchigant died in the 1940s. The Tunica-Biloxi Tribe maintains an active reclamation program.',
    reasonsForDecline: [
      {
        category: 'Colonial Policy',
        description:
          'French colonization and the impact of disease epidemics in the 18th century devastated Tunica communities along the Mississippi.',
      },
      {
        category: 'Economic Displacement',
        description:
          'Integration into the English-speaking economy of Louisiana shifted Tunica families to English and French within a few generations.',
      },
    ],
    revitalizationEfforts:
      'The Tunica-Biloxi Language Revitalization Program, in partnership with linguists at the University of Tulane, uses the grammar and texts documented by Mary Haas to teach new speakers and develop a language app.',
  },
  {
    id: 'miami',
    name: 'Miami',
    autonym: 'Myaamia',
    glottocode: 'miam1245',
    egidsLevel: '9',
    egidsLabel: 'Dormant',
    speakerCount: 0,
    region: 'Americas',
    country: 'United States',
    coordinates: [41.0, -86.0],
    family: 'Algonquian',
    characteristics: ['Polysynthetic', 'Agglutinative', 'No grammatical gender', 'No tone'],
    summary:
      'Miami (Myaamia) is an Algonquian language of the Miami tribe, historically spoken in the Wabash River valley of Indiana. The last fluent speaker died in the mid-20th century, but the Miami Tribe of Oklahoma has led one of the most successful language reclamation movements in North America.',
    reasonsForDecline: [
      {
        category: 'Colonial Policy',
        description:
          'Forced removal to Kansas in the 1840s and later to Oklahoma separated the Miami from their homeland and fragmented the speech community.',
      },
      {
        category: 'Forced Assimilation',
        description:
          'Federal boarding schools and English-only education policies eliminated Miami as a home language within two generations.',
      },
    ],
    revitalizationEfforts:
      'The Myaamia Center at Miami University is a leading language reclamation program, producing dictionaries, digital learning tools, and a growing community of second-language speakers from archival missionary documentation.',
  },
  {
    id: 'kaurna',
    name: 'Kaurna',
    autonym: 'Kaurna warra',
    glottocode: 'kaur1242',
    egidsLevel: '9',
    egidsLabel: 'Dormant',
    speakerCount: 0,
    region: 'Oceania',
    country: 'Australia',
    coordinates: [-34.9, 138.6],
    family: 'Pama-Nyungan',
    characteristics: ['Polysynthetic', 'Ergative alignment', 'No grammatical gender', 'Small phoneme inventory'],
    summary:
      'Kaurna is the Aboriginal language of the Adelaide Plains in South Australia. It ceased to be spoken as a first language in the early 20th century, but has become one of the most successful Aboriginal language revival stories, with a growing community of second-language speakers.',
    reasonsForDecline: [
      {
        category: 'Colonial Policy',
        description:
          'British colonization of South Australia from 1836 displaced Kaurna people from their land and introduced disease, reducing the population drastically.',
      },
      {
        category: 'Forced Assimilation',
        description:
          'Mission schools and government assimilation policies punished Aboriginal languages, preventing Kaurna from being passed to children.',
      },
    ],
    revitalizationEfforts:
      'The Kaurna Warra Pintyanthi project at the University of Adelaide has reconstructed Kaurna from 19th-century missionary records. The language is now taught in schools, used in place naming, and spoken at public events.',
  },
  {
    id: 'narragansett',
    name: 'Narragansett',
    autonym: 'Nanhigganeuck',
    glottocode: 'narr1238',
    egidsLevel: '9',
    egidsLabel: 'Dormant',
    speakerCount: 0,
    region: 'Americas',
    country: 'United States',
    coordinates: [41.5, -71.5],
    family: 'Algonquian',
    characteristics: ['Polysynthetic', 'Agglutinative', 'No grammatical gender', 'No tone'],
    summary:
      'Narragansett is an Algonquian language of the Narragansett people of Rhode Island. It ceased to be spoken in the 19th century, but the Narragansett Indian Tribe retains a distinct identity and is reclaiming the language from colonial-era documentation.',
    reasonsForDecline: [
      {
        category: 'Colonial Policy',
        description:
          'King Philip\u2019s War (1675–76) devastated Narragansett communities; the Great Swamp Massacre killed a large portion of the population.',
      },
      {
        category: 'Forced Assimilation',
        description:
          'English-only schooling and the loss of tribal recognition (1880–1978) eroded the last domains of language use.',
      },
    ],
    revitalizationEfforts:
      'The Narragansett Indian Tribe uses Roger Williams\u2019 1643 phrasebook and colonial-era documents to teach language classes and develop learning materials for tribal members.',
  },
  {
    id: 'barngarla',
    name: 'Barngarla',
    autonym: 'Barngarla',
    glottocode: 'barn1239',
    egidsLevel: '9',
    egidsLabel: 'Dormant',
    speakerCount: 0,
    region: 'Oceania',
    country: 'Australia',
    coordinates: [-34.1, 135.9],
    family: 'Pama-Nyungan',
    characteristics: ['Polysynthetic', 'Ergative alignment', 'No grammatical gender', 'Small phoneme inventory'],
    summary:
      'Barngarla is the Aboriginal language of the Eyre Peninsula in South Australia. It ceased to be spoken in the mid-20th century after decades of assimilation policies. The Barngarla people have led a determined language revival using Lutheran missionary records.',
    reasonsForDecline: [
      {
        category: 'Colonial Policy',
        description:
          'European pastoral expansion from the 1840s displaced Barngarla people from their land and introduced disease and violence.',
      },
      {
        category: 'Forced Assimilation',
        description:
          'Mission schools and the Stolen Generations policies removed children from families and punished Aboriginal languages, severing transmission.',
      },
    ],
    revitalizationEfforts:
      'The Barngarla Language Initiative, led by Ghil\u2019ad Zuckermann and the Barngarla community, uses 19th-century Lutheran missionary dictionaries to teach the language through community workshops and digital resources.',
  },
  {
    id: 'arikara',
    name: 'Arikara',
    autonym: 'Sáhniš',
    glottocode: 'arik1245',
    egidsLevel: '9',
    egidsLabel: 'Dormant',
    speakerCount: 0,
    region: 'Americas',
    country: 'United States',
    coordinates: [47.5, -101.5],
    family: 'Caddoan',
    characteristics: ['Polysynthetic', 'Agglutinative', 'No grammatical gender', 'No tone'],
    summary:
      'Arikara (Ree) is a Caddoan language of the Arikara people, now part of the Three Affiliated Tribes at Fort Berthold Reservation in North Dakota. The last fluent first-language speakers died in the early 2000s, but the tribe maintains an active language program.',
    reasonsForDecline: [
      {
        category: 'Colonial Policy',
        description:
          'Smallpox epidemics in the 1780s and 1830s killed the majority of Arikara speakers, reducing the population from thousands to a few hundred.',
      },
      {
        category: 'Forced Assimilation',
        description:
          'Federal boarding schools and the flooding of the Fort Berthold reservation by the Garrison Dam (1953) dispersed Arikara families and disrupted remaining language transmission.',
      },
    ],
    revitalizationEfforts:
      'The Three Affiliated Tribes Language Department offers Arikara classes, produces digital learning materials, and maintains a language archive with elder recordings and historical documentation.',
  },
  {
    id: 'nanticoke',
    name: 'Nanticoke',
    autonym: 'Nentego',
    glottocode: 'nant1238',
    egidsLevel: '9',
    egidsLabel: 'Dormant',
    speakerCount: 0,
    region: 'Americas',
    country: 'United States',
    coordinates: [38.7, -75.7],
    family: 'Algonquian',
    characteristics: ['Polysynthetic', 'Agglutinative', 'No grammatical gender', 'No tone'],
    summary:
      'Nanticoke is an Algonquian language of the Nanticoke people of the Delmarva Peninsula. The language has been dormant since the 19th century, but the Nanticoke Indian Association maintains a cultural identity and is working to reclaim the language from historical records.',
    reasonsForDecline: [
      {
        category: 'Colonial Policy',
        description:
          'European settlement of the Eastern Shore from the 17th century onward displaced Nanticoke communities and restricted access to traditional lands.',
      },
      {
        category: 'Economic Displacement',
        description:
          'Integration into the English-speaking economy of the Chesapeake region shifted Nanticoke families to English within a few generations.',
      },
    ],
    revitalizationEfforts:
      'The Nanticoke Indian Association uses wordlists compiled by colonial-era observers and works with linguists to develop learning materials for community members.',
  },
  {
    id: 'catawba',
    name: 'Catawba',
    autonym: 'Iswa',
    glottocode: 'cata1238',
    egidsLevel: '9',
    egidsLabel: 'Dormant',
    speakerCount: 0,
    region: 'Americas',
    country: 'United States',
    coordinates: [34.5, -81.0],
    family: 'Siouan',
    characteristics: ['Polysynthetic', 'Agglutinative', 'No grammatical gender', 'No tone'],
    summary:
      'Catawba is a Siouan language of the Catawba River valley in South Carolina. The last fluent speaker died in the 1950s, but the Catawba Indian Nation maintains a strong tribal identity and language reclamation efforts are ongoing.',
    reasonsForDecline: [
      {
        category: 'Colonial Policy',
        description:
          'European disease and warfare in the 18th century reduced the Catawba population drastically; the tribe was confined to a small reservation by 1764.',
      },
      {
        category: 'Forced Assimilation',
        description:
          'English-language schooling and economic integration with surrounding South Carolina communities eliminated Catawba as a home language by the mid-20th century.',
      },
    ],
    revitalizationEfforts:
      'The Catawba Cultural Preservation Project uses documentation by linguists Frank Siebert and Blumer to develop language classes and teaching materials for the Catawba Indian Nation.',
  },
  {
    id: 'livonian',
    name: 'Livonian',
    autonym: 'Līvõ kēļ',
    glottocode: 'livv1238',
    egidsLevel: '8b',
    egidsLabel: 'Nearly Extinct',
    speakerCount: 0,
    region: 'Europe',
    country: 'Latvia',
    coordinates: [57.5, 22.0],
    family: 'Uralic — Finnic',
    characteristics: ['Stød-like creaky tone', 'Consonant gradation', 'Agglutinative', 'No grammatical gender'],
    summary:
      'Livonian is a Finnic language of the Livonian Coast in Latvia. The last native speaker Grizelda Kristiņa died in 2013, but a small community of second-language learners and cultural activists keeps the language alive.',
    reasonsForDecline: [
      { category: 'War & Conflict', description: 'World War II and the Soviet occupation devastated the Livonian Coast; many Livonians were killed or deported and communities were dispersed.' },
      { category: 'Global Dominance', description: 'Latvian and Russian dominated public life under Soviet rule, leaving Livonian with no domain of daily use.' },
    ],
    revitalizationEfforts: 'The Livonian Institute at the University of Latvia offers courses and maintains a digital archive; the annual Livonian cultural festival gathers the community on the Livonian Coast.',
  },
  {
    id: 'sami-ak',
    name: 'Akkala Sámi',
    autonym: 'Ču´ktsuõmi',
    glottocode: 'akka1238',
    egidsLevel: '8b',
    egidsLabel: 'Nearly Extinct',
    speakerCount: 0,
    region: 'Europe',
    country: 'Russia',
    coordinates: [67.5, 31.0],
    family: 'Uralic — Sámi',
    characteristics: ['Consonant gradation', 'Agglutinative', 'No grammatical gender', 'Vowel length contrast'],
    summary:
      'Akkala Sámi is the most endangered of the Sámi languages, spoken on the Kola Peninsula in Russia. The last known fluent speaker died in 2003, though a few individuals retain partial knowledge.',
    reasonsForDecline: [
      { category: 'Forced Assimilation', description: 'Soviet boarding school policies removed Sámi children from families and enforced Russian-only education, severing transmission.' },
      { category: 'Urbanization', description: 'Relocation of Sámi families to industrial towns on the Kola Peninsula replaced daily Sámi use with Russian.' },
    ],
    revitalizationEfforts: 'Sámi cultural organizations on the Kola Peninsula work with archival documentation to teach Akkala Sámi words and phrases to community members.',
  },
  {
    id: 'yaghan-8b',
    name: 'Patwín',
    autonym: 'Patwin',
    glottocode: 'patw1238',
    egidsLevel: '8b',
    egidsLabel: 'Nearly Extinct',
    speakerCount: 1,
    region: 'Americas',
    country: 'United States',
    coordinates: [38.8, -122.0],
    family: 'Wintuan',
    characteristics: ['Agglutinative', 'No grammatical gender', 'Small phoneme inventory', 'Vowel length contrast'],
    summary:
      'Patwín is a Wintuan language of the Sacramento Valley in California. Only a single semi-speaker remains, but the Wintu community is actively reclaiming the language from archival materials.',
    reasonsForDecline: [
      { category: 'Colonial Policy', description: 'The California Gold Rush and subsequent state-sanctioned violence against Indigenous peoples devastated Patwín communities in the mid-19th century.' },
      { category: 'Forced Assimilation', description: 'English-only boarding schools and the destruction of traditional village life eliminated Patwín as a home language within two generations.' },
    ],
    revitalizationEfforts: 'The Wintu Tribe uses documentation by linguist Theodora Kroeber and others to develop language learning materials for community classes.',
  },
  {
    id: 'sarsi',
    name: 'Tsuut\'ina',
    autonym: 'Tsuut\'ina',
    glottocode: 'sars1238',
    egidsLevel: '8b',
    egidsLabel: 'Nearly Extinct',
    speakerCount: 5,
    region: 'Americas',
    country: 'Canada',
    coordinates: [51.0, -114.0],
    family: 'Na-Dené',
    characteristics: ['Polysynthetic', 'Tone system', 'Ergative alignment', 'No grammatical gender'],
    summary:
      'Tsuut\'ina (Sarsi) is an Athabaskan language spoken on the Tsuut\'ina Nation reserve near Calgary, Alberta. Only a handful of elderly fluent speakers remain, but the nation runs an immersive language program.',
    reasonsForDecline: [
      { category: 'Forced Assimilation', description: 'Canadian residential schools punished Tsuut\'ina children for speaking their language, breaking intergenerational transmission for multiple generations.' },
      { category: 'Urbanization', description: 'Proximity to Calgary drew younger Tsuut\'ina into English-dominant urban life, leaving the language without a daily domain.' },
    ],
    revitalizationEfforts: 'The Tsuut\'ina Gunaha Institute runs immersion programs, a language app, and elder-led classes to produce new fluent speakers.',
  },
  {
    id: 'yurok',
    name: 'Yurok',
    autonym: 'Puliklah',
    glottocode: 'yuro1245',
    egidsLevel: '8b',
    egidsLabel: 'Nearly Extinct',
    speakerCount: 7,
    region: 'Americas',
    country: 'United States',
    coordinates: [41.4, -124.0],
    family: 'Algic',
    characteristics: ['Polysynthetic', 'Vowel length contrast', 'No grammatical gender', 'Agglutinative'],
    summary:
      'Yurok is the language of the Yurok people of the Klamath River in northwestern California. It has only a few elderly fluent speakers but is the focus of a vigorous revitalization movement that has produced new second-language speakers.',
    reasonsForDecline: [
      { category: 'Colonial Policy', description: 'The Gold Rush and the Hoopa Valley Reservation system concentrated Yurok people away from their river villages and into English-speaking institutions.' },
      { category: 'Forced Assimilation', description: 'Boarding schools in California punished Yurok children for speaking their language, severing transmission by the mid-20th century.' },
    ],
    revitalizationEfforts: 'The Yurok Tribe\'s Language Program runs immersion schools, a master-apprentice program, and digital learning tools, and has successfully produced new fluent speakers.',
  },
  {
    id: 'kung-ekoka',
    name: 'K\'ung-Ekoka',
    autonym: 'ǃʼUngkue',
    glottocode: 'kung1282',
    egidsLevel: '8b',
    egidsLabel: 'Nearly Extinct',
    speakerCount: 4,
    region: 'Africa',
    country: 'Namibia',
    coordinates: [-19.5, 21.0],
    family: 'Kx\'a',
    characteristics: ['Click consonants', 'Tone system', 'No grammatical gender', 'Small phoneme inventory'],
    summary:
      'K\'ung-Ekoka is a Kx\'a language of the Kalahari Basin, spoken by small communities in Namibia and Botswana. Only a few elderly speakers remain, though related varieties are more robust.',
    reasonsForDecline: [
      { category: 'Economic Displacement', description: 'Displacement from the Kalahari by conservation and ranching policies forced K\'ung communities into settlements where dominant languages prevail.' },
      { category: 'Global Dominance', description: 'Afrikaans, English, and Tswana dominate education and employment, leaving K\'ung-Ekoka without a public domain.' },
    ],
    revitalizationEfforts: 'Community organizations document K\'ung-Ekoka with the last speakers and produce teaching materials for local schools.',
  },
  {
    id: 'taushiro-8b',
    name: 'Oro Win',
    autonym: 'Oro Win',
    glottocode: 'orow1238',
    egidsLevel: '8b',
    egidsLabel: 'Nearly Extinct',
    speakerCount: 5,
    region: 'Americas',
    country: 'Brazil',
    coordinates: [-11.3, -65.5],
    family: 'Chapacuran',
    characteristics: ['Agglutinative', 'No grammatical gender', 'Small phoneme inventory', 'Nasalized vowels'],
    summary:
      'Oro Win is a Chapacuran language of the Amazon basin in Rondônia, Brazil. Only a handful of elderly speakers remain after the group was nearly exterminated by rubber tappers in the mid-20th century.',
    reasonsForDecline: [
      { category: 'War & Conflict', description: 'Rubber tappers massacred the Oro Win in the 1960s, reducing the population to a few families and destroying the speech community.' },
      { category: 'Global Dominance', description: 'Portuguese dominates all public life in Rondônia; Oro Win survives only in the memories of a few elderly individuals.' },
    ],
    revitalizationEfforts: 'The Oro Win community works with linguists at the University of Brasília to document the language and teach it to younger members.',
  },
  {
    id: 'pawnee-8b',
    name: 'Pawnee',
    autonym: 'Skiri',
    glottocode: 'pawp1245',
    egidsLevel: '8b',
    egidsLabel: 'Nearly Extinct',
    speakerCount: 6,
    region: 'Americas',
    country: 'United States',
    coordinates: [41.0, -97.5],
    family: 'Caddoan',
    characteristics: ['Polysynthetic', 'Agglutinative', 'No grammatical gender', 'No tone'],
    summary:
      'Pawnee (Skiri) is a Caddoan language of the Pawnee Nation of Oklahoma. Only a few elderly speakers remain, but the tribe runs a robust language program producing new learners.',
    reasonsForDecline: [
      { category: 'Colonial Policy', description: 'Forced removal from Nebraska to Indian Territory (Oklahoma) in the 1870s shattered Pawnee communities and their language ecology.' },
      { category: 'Forced Assimilation', description: 'Federal boarding schools punished Pawnee children for speaking their language, breaking transmission across multiple generations.' },
    ],
    revitalizationEfforts: 'The Pawnee Nation Language Program offers classes, produces a dictionary and digital resources, and runs elder-led immersion sessions.',
  },
  {
    id: 'sireniki',
    name: 'Sireniki',
    autonym: 'Uqeghristun',
    glottocode: 'sire1238',
    egidsLevel: '8b',
    egidsLabel: 'Nearly Extinct',
    speakerCount: 0,
    region: 'Asia',
    country: 'Russia',
    coordinates: [64.0, -173.0],
    family: 'Eskimo-Aleut',
    characteristics: ['Polysynthetic', 'Agglutinative', 'Ergative alignment', 'Small phoneme inventory'],
    summary:
      'Sireniki is an Eskimo language of the Chukchi Peninsula in far eastern Russia, possibly a distinct branch within the Eskimo family. The last fluent speaker died in 1997, though archival documentation preserves some of the language.',
    reasonsForDecline: [
      { category: 'Forced Assimilation', description: 'Soviet boarding schools enforced Russian-only education for Indigenous children of Chukotka, eliminating Sireniki transmission.' },
      { category: 'Urbanization', description: 'Consolidation of Sireniki villages into larger settlements replaced the language with Chukchi and Russian.' },
    ],
    revitalizationEfforts: 'Linguist Nikolai Vakhtin documented Sireniki with the last speakers, producing a grammar and vocabulary archive for academic use.',
  },
  {
    id: 'chemehuevi',
    name: 'Chemehuevi',
    autonym: 'Nüwügantci',
    glottocode: 'chem1238',
    egidsLevel: '8b',
    egidsLabel: 'Nearly Extinct',
    speakerCount: 3,
    region: 'Americas',
    country: 'United States',
    coordinates: [34.3, -114.6],
    family: 'Uto-Aztecan',
    characteristics: ['Agglutinative', 'No grammatical gender', 'Vowel length contrast', 'Small phoneme inventory'],
    summary:
      'Chemehuevi is a Uto-Aztecan language of the Chemehuevi people of the Colorado River basin in California and Arizona. Only a few elderly speakers remain, but the tribe runs language classes.',
    reasonsForDecline: [
      { category: 'Colonial Policy', description: 'European settlement of the Colorado River basin displaced Chemehuevi communities and restricted access to traditional lands and resources.' },
      { category: 'Forced Assimilation', description: 'English-only schooling and integration into the regional economy shifted Chemehuevi families to English within two generations.' },
    ],
    revitalizationEfforts: 'The Colorado River Indian Tribes and Chemehuevi Tribe offer language classes using documentation by linguist Margaret Press and elder recordings.',
  },
  {
    id: 'khalaj',
    name: 'Khalaj',
    autonym: 'Qalayce',
    glottocode: 'khal1264',
    egidsLevel: '8b',
    egidsLabel: 'Nearly Extinct',
    speakerCount: 8,
    region: 'Asia',
    country: 'Iran',
    coordinates: [34.8, 49.0],
    family: 'Turkic',
    characteristics: ['Vowel harmony', 'Agglutinative', 'SOV word order', 'No grammatical gender'],
    summary:
      'Khalaj is a unique Turkic language spoken in central Iran, notable for preserving features not found in any other Turkic language. Only a small number of elderly speakers remain in scattered villages.',
    reasonsForDecline: [
      { category: 'Global Dominance', description: 'Persian dominates education, media, and government in Iran, leaving Khalaj with no public domain of use.' },
      { category: 'Urbanization', description: 'Younger Khalaj speakers have shifted to Persian and Azerbaijani Turkish for economic and social mobility.' },
    ],
    revitalizationEfforts: 'Linguist Gerhard Doerfer documented Khalaj extensively in the 1960s–70s; the archive is used by scholars and interested community members.',
  },
  {
    id: 'wardaman',
    name: 'Wardaman',
    autonym: 'Wardaman',
    glottocode: 'ward1238',
    egidsLevel: '8b',
    egidsLabel: 'Nearly Extinct',
    speakerCount: 4,
    region: 'Oceania',
    country: 'Australia',
    coordinates: [-15.5, 131.0],
    family: 'Australian — non-Pama-Nyungan',
    characteristics: ['Polysynthetic', 'Ergative alignment', 'No grammatical gender', 'Small phoneme inventory'],
    summary:
      'Wardaman is an Australian Aboriginal language of the Katherine region of the Northern Territory. Only a handful of elderly speakers remain, but the community is documenting the language with linguists.',
    reasonsForDecline: [
      { category: 'Colonial Policy', description: 'European pastoral expansion in the Northern Territory displaced Wardaman people from their country and introduced disease and violence.' },
      { category: 'Forced Assimilation', description: 'Mission schools and the Stolen Generations policies removed children from families and punished Aboriginal languages, severing transmission.' },
    ],
    revitalizationEfforts: 'The Wardaman community works with linguists to produce a dictionary and teaching materials; elder recordings are used in local cultural programs.',
  },
  {
    id: 'ngalakan',
    name: 'Ngalakan',
    autonym: 'Ngalakan',
    glottocode: 'ngal1245',
    egidsLevel: '8b',
    egidsLabel: 'Nearly Extinct',
    speakerCount: 3,
    region: 'Oceania',
    country: 'Australia',
    coordinates: [-14.0, 134.5],
    family: 'Australian — non-Pama-Nyungan',
    characteristics: ['Polysynthetic', 'Ergative alignment', 'No grammatical gender', 'Small phoneme inventory'],
    summary:
      'Ngalakan is an Australian Aboriginal language of Arnhem Land in the Northern Territory. Only a few elderly speakers remain, though the community retains a strong cultural identity.',
    reasonsForDecline: [
      { category: 'Forced Assimilation', description: 'Mission settlements and government assimilation policies concentrated Ngalakan people into mixed-language communities, replacing daily language use.' },
      { category: 'Global Dominance', description: 'English and Kriol have become the dominant languages in Arnhem Land communities, leaving Ngalakan without a daily domain.' },
    ],
    revitalizationEfforts: 'Community organizations document Ngalakan with the last speakers and use archival recordings in cultural education programs.',
  },
  {
    id: 'wappo',
    name: 'Wappo',
    autonym: 'Wappo',
    glottocode: 'wapp1238',
    egidsLevel: '8b',
    egidsLabel: 'Nearly Extinct',
    speakerCount: 1,
    region: 'Americas',
    country: 'United States',
    coordinates: [38.5, -122.5],
    family: 'Language Isolate',
    characteristics: ['Language Isolate', 'Agglutinative', 'No grammatical gender', 'Small phoneme inventory'],
    summary:
      'Wappo is a language isolate of the Napa Valley and Sonoma County in California. Only a single semi-speaker remains, but the Wappo community is reclaiming the language from archival documentation.',
    reasonsForDecline: [
      { category: 'Colonial Policy', description: 'Spanish missions, Mexican ranchos, and American settlement successively displaced Wappo communities from their ancestral lands in the Napa Valley.' },
      { category: 'Forced Assimilation', description: 'English-only schooling and the economic dominance of English eliminated Wappo as a home language by the mid-20th century.' },
    ],
    revitalizationEfforts: 'The Wappo community uses documentation by linguists Robert Oswalt and others to develop language learning resources.',
  },
  {
    id: 'ainu-8b',
    name: 'Sakhalin Ainu',
    autonym: 'Aynu itak',
    glottocode: 'ainu1258',
    egidsLevel: '8b',
    egidsLabel: 'Nearly Extinct',
    speakerCount: 2,
    region: 'Asia',
    country: 'Japan',
    coordinates: [46.5, 142.0],
    family: 'Language Isolate',
    characteristics: ['Language Isolate', 'Agglutinative', 'No grammatical gender', 'Small phoneme inventory'],
    summary:
      'Sakhalin Ainu is a distinct variety of the Ainu language, spoken on Sakhalin Island. Only a handful of elderly speakers remain, though Hokkaido Ainu is the focus of more active revitalization.',
    reasonsForDecline: [
      { category: 'Colonial Policy', description: 'Japanese colonization of Hokkaido and Sakhalin from the 19th century onward imposed Japanese as the sole language of education and government.' },
      { category: 'Forced Assimilation', description: 'The Former Aborigines Protection Act (1899) forced Ainu into Japanese-language schooling and agriculture, eliminating language transmission.' },
    ],
    revitalizationEfforts: 'The Ainu Cultural Promotion Act (1997) supports Ainu language classes and cultural programs; the Foundation for Ainu Culture offers Sakhalin Ainu resources.',
  },
  {
    id: 'unserdeutsch-8b',
    name: 'Jering',
    autonym: 'Jering',
    glottocode: 'jeri1238',
    egidsLevel: '8b',
    egidsLabel: 'Nearly Extinct',
    speakerCount: 5,
    region: 'Asia',
    country: 'Nepal',
    coordinates: [27.5, 87.0],
    family: 'Sino-Tibetan',
    characteristics: ['Tone system', 'Agglutinative', 'No grammatical gender', 'SOV word order'],
    summary:
      'Jering is a Sino-Tibetan language of the Taplejung district of eastern Nepal. Only a small number of elderly speakers remain in scattered villages.',
    reasonsForDecline: [
      { category: 'Global Dominance', description: 'Nepali dominates education, government, and media in Nepal, leaving Jering with no public domain of use.' },
      { category: 'Urbanization', description: 'Younger Jering speakers have migrated to towns and cities, shifting to Nepali for daily life.' },
    ],
    revitalizationEfforts: 'Community organizations work with linguists to document Jering and produce basic literacy materials for local schools.',
  },
  {
    id: 'gagauz-8b',
    name: 'Tofa',
    autonym: 'Tofa',
    glottocode: 'tofa1238',
    egidsLevel: '8b',
    egidsLabel: 'Nearly Extinct',
    speakerCount: 5,
    region: 'Asia',
    country: 'Russia',
    coordinates: [53.0, 93.5],
    family: 'Turkic',
    characteristics: ['Vowel harmony', 'Agglutinative', 'SOV word order', 'Evidentiality'],
    summary:
      'Tofa is a severely endangered Turkic language spoken by the Tofalar (Tofa) people of the Sayan Mountains in southern Siberia. Only a handful of elderly speakers remain.',
    reasonsForDecline: [
      { category: 'Forced Assimilation', description: 'Soviet boarding schools enforced Russian-only education for Tofalar children, eliminating intergenerational transmission.' },
      { category: 'Economic Displacement', description: 'The Soviet collectivization of reindeer herding forced Tofalar into settled communities where Russian became the daily language.' },
    ],
    revitalizationEfforts: 'Linguists have documented Tofa extensively; community members and academics use the documentation to develop language learning materials.',
  },
  {
    id: 'xiri-8b',
    name: 'N|uu',
    autonym: 'N|uu',
    glottocode: 'nuuu1238',
    egidsLevel: '8b',
    egidsLabel: 'Nearly Extinct',
    speakerCount: 1,
    region: 'Africa',
    country: 'South Africa',
    coordinates: [-28.0, 22.0],
    family: 'Tuu',
    characteristics: ['Click consonants', 'Tone system', 'No grammatical gender', 'Small phoneme inventory'],
    summary:
      'N|uu is a Tuu language of the Northern Cape, South Africa. It has one of the richest click consonant inventories in the world. Only a single fluent speaker, Ouma Katrina Esau, remains.',
    reasonsForDecline: [
      { category: 'Colonial Policy', description: 'Apartheid-era policies classified N|uu speakers as "Coloured" and enforced Afrikaans, displacing the language from all public domains.' },
      { category: 'Global Dominance', description: 'Afrikaans and English dominate education and employment in the Northern Cape, leaving N|uu with no daily domain.' },
    ],
    revitalizationEfforts: 'Ouma Katrina Esau teaches N|uu to her grandchildren and community members; the Centre for African Language Diversity at UCT documents the language.',
  },
  {
    id: 'diamond',
    name: 'Dëgishe',
    autonym: 'Dëgishe',
    glottocode: 'degi1238',
    egidsLevel: '8b',
    egidsLabel: 'Nearly Extinct',
    speakerCount: 4,
    region: 'Asia',
    country: 'Turkey',
    coordinates: [41.0, 43.5],
    family: 'Indo-European — Armenian',
    characteristics: ['Agglutinative', 'No grammatical gender', 'Vowel length contrast', 'Small phoneme inventory'],
    summary:
      'Dëgishe (Homshetsi) is a dialect of Armenian spoken by the Hemshin people of the Black Sea coast of Turkey. Only a few elderly speakers remain in isolated mountain villages.',
    reasonsForDecline: [
      { category: 'Forced Assimilation', description: 'Turkish national policy enforces Turkish as the sole language of education and public life, leaving no domain for Dëgishe.' },
      { category: 'Urbanization', description: 'Migration from Hemshin villages to Turkish cities has shifted younger generations entirely to Turkish.' },
    ],
    revitalizationEfforts: 'Academic linguists document Dëgishe with the last speakers; the diaspora community in Armenia and Russia maintains cultural organizations.',
  },
  {
    id: 'muru-8b',
    name: 'Womo',
    autonym: 'Womo',
    glottocode: 'womo1238',
    egidsLevel: '8b',
    egidsLabel: 'Nearly Extinct',
    speakerCount: 2,
    region: 'Oceania',
    country: 'Papua New Guinea',
    coordinates: [-5.5, 147.0],
    family: 'Trans-New Guinea',
    characteristics: ['Agglutinative', 'No grammatical gender', 'Small phoneme inventory', 'SOV word order'],
    summary:
      'Womo is a Trans-New Guinea language of Morobe Province, Papua New Guinea. Only a couple of elderly speakers remain in a single village.',
    reasonsForDecline: [
      { category: 'Global Dominance', description: 'Tok Pisin and English dominate education and inter-group communication, leaving Womo with no public domain.' },
      { category: 'Urbanization', description: 'Younger Womo speakers have migrated to towns, shifting to Tok Pisin for daily life.' },
    ],
    revitalizationEfforts: 'The Papua New Guinea National Language Curriculum supports vernacular education; community members document Womo with support from linguists.',
  },
  {
    id: 'chickasaw',
    name: 'Chickasaw',
    autonym: 'Chikasha',
    glottocode: 'chic1245',
    egidsLevel: '8a',
    egidsLabel: 'Moribund',
    speakerCount: 65,
    region: 'Americas',
    country: 'United States',
    coordinates: [34.5, -96.5],
    family: 'Muskogean',
    characteristics: ['Polysynthetic', 'Agglutinative', 'No grammatical gender', 'No tone'],
    summary:
      'Chickasaw is a Muskogean language of the Chickasaw Nation in south-central Oklahoma. Only a small number of elderly fluent speakers remain, but the Chickasaw Nation runs one of the most well-funded language programs in the US.',
    reasonsForDecline: [
      { category: 'Colonial Policy', description: 'Forced removal from Mississippi and Alabama to Indian Territory (Oklahoma) on the Trail of Tears in the 1830s devastated Chickasaw communities.' },
      { category: 'Forced Assimilation', description: 'Federal boarding schools punished Chickasaw children for speaking their language, severing transmission for multiple generations.' },
    ],
    revitalizationEfforts: 'The Chickasaw Nation Language Department runs immersion schools, a master-apprentice program, an online learning platform, and a language app.',
  },
  {
    id: 'choctaw-8a',
    name: 'Choctaw',
    autonym: 'Chahta',
    glottocode: 'choc1250',
    egidsLevel: '8a',
    egidsLabel: 'Moribund',
    speakerCount: 200,
    region: 'Americas',
    country: 'United States',
    coordinates: [34.0, -95.5],
    family: 'Muskogean',
    characteristics: ['Polysynthetic', 'Agglutinative', 'No grammatical gender', 'No tone'],
    summary:
      'Choctaw is a Muskogean language of the Choctaw Nation of Oklahoma and the Mississippi Band of Choctaw Indians. Several hundred elderly speakers remain, making it one of the more robust of the critically endangered Native American languages.',
    reasonsForDecline: [
      { category: 'Colonial Policy', description: 'The Treaty of Dancing Rabbit Creek (1830) and subsequent removal to Indian Territory displaced the majority of Choctaw speakers from their homeland.' },
      { category: 'Forced Assimilation', description: 'Boarding schools and English-only education policies broke transmission of Choctaw to children over multiple generations.' },
    ],
    revitalizationEfforts: 'The Choctaw Nation and Mississippi Band operate language programs, community classes, school programs, and a digital learning platform.',
  },
  {
    id: 'comanche-8a',
    name: 'Comanche',
    autonym: 'Nʉmʉ tekwapʉ',
    glottocode: 'coma1275',
    egidsLevel: '8a',
    egidsLabel: 'Moribund',
    speakerCount: 100,
    region: 'Americas',
    country: 'United States',
    coordinates: [34.5, -99.0],
    family: 'Uto-Aztecan',
    characteristics: ['Polysynthetic', 'Vowel length contrast', 'No grammatical gender', 'Agglutinative'],
    summary:
      'Comanche is a Uto-Aztecan language of the Comanche Nation in southwestern Oklahoma. Around 100 elderly speakers remain, but the Comanche Nation Language Preservation Committee runs active programs.',
    reasonsForDecline: [
      { category: 'Forced Assimilation', description: 'Boarding schools and the imposition of English-only education broke Comanche transmission across multiple generations.' },
      { category: 'Economic Displacement', description: 'The transition from horse-based buffalo economy to reservation life and wage labor drew Comanche families into English-speaking contexts.' },
    ],
    revitalizationEfforts: 'The Comanche Nation Language Preservation Committee offers classes, a master-apprentice program, and digital learning tools.',
  },
  {
    id: 'rose-springs',
    name: 'Assiniboine',
    autonym: 'Nakoda',
    glottocode: 'assi1248',
    egidsLevel: '8a',
    egidsLabel: 'Moribund',
    speakerCount: 150,
    region: 'Americas',
    country: 'United States',
    coordinates: [48.0, -105.5],
    family: 'Siouan',
    characteristics: ['Polysynthetic', 'Agglutinative', 'No grammatical gender', 'No tone'],
    summary:
      'Assiniboine (Nakoda) is a Siouan language of the Assiniboine and Sioux Tribes of Fort Peck and Fort Belknap in Montana. Around 150 elderly speakers remain across several communities.',
    reasonsForDecline: [
      { category: 'Forced Assimilation', description: 'Federal boarding schools punished Assiniboine children for speaking their language, severing transmission across multiple generations.' },
      { category: 'Global Dominance', description: 'English dominates education, media, and employment on and around the reservations, leaving Assiniboine without a daily domain.' },
    ],
    revitalizationEfforts: 'The Fort Peck and Fort Belknap tribes offer Assiniboine language classes in schools and community centers, supported by elder recordings and digital resources.',
  },
  {
    id: 'galice-8a',
    name: 'Gros Ventre',
    autonym: 'A\'ani',
    glottocode: 'gros1238',
    egidsLevel: '8a',
    egidsLabel: 'Moribund',
    speakerCount: 10,
    region: 'Americas',
    country: 'United States',
    coordinates: [48.5, -108.5],
    family: 'Algonquian',
    characteristics: ['Polysynthetic', 'Agglutinative', 'No grammatical gender', 'No tone'],
    summary:
      'Gros Ventre (A\'ani, White Clay) is an Algonquian language of the Gros Ventre Tribe of Fort Belknap, Montana. Only a small number of elderly speakers remain, but the tribe runs language classes.',
    reasonsForDecline: [
      { category: 'Forced Assimilation', description: 'Boarding schools and English-only education policies broke Gros Ventre transmission by the mid-20th century.' },
      { category: 'Economic Displacement', description: 'The shift to a reservation economy drew Gros Ventre families into English-dominant contexts, eliminating daily language use.' },
    ],
    revitalizationEfforts: 'The Fort Belknap Indian Community offers Gros Ventre language classes and works with linguists to develop teaching materials from elder recordings.',
  },
  {
    id: 'nuu-chah-nulth-8a',
    name: 'Haida',
    autonym: 'X̱aat Kíl',
    glottocode: 'haid1247',
    egidsLevel: '8a',
    egidsLabel: 'Moribund',
    speakerCount: 50,
    region: 'Americas',
    country: 'Canada',
    coordinates: [53.0, -132.0],
    family: 'Language Isolate',
    characteristics: ['Language Isolate', 'Polysynthetic', 'Ergative alignment', 'Vowel length contrast'],
    summary:
      'Haida is a language isolate of the Haida Gwaii archipelago in British Columbia and Prince of Wales Island in Alaska. About 50 elderly speakers remain, but the Haida community runs active revitalization programs.',
    reasonsForDecline: [
      { category: 'Colonial Policy', description: 'Residential schools in Canada and the US punished Haida children for speaking their language, severing transmission for multiple generations.' },
      { category: 'Global Dominance', description: 'English dominates education, media, and employment in Haida communities, leaving the language with limited daily domains.' },
    ],
    revitalizationEfforts: 'The Haida Language Program offers immersion programs, a digital dictionary, and community classes in Massett, Skidegate, and Hydaburg.',
  },
  {
    id: 'inuktitut-8a',
    name: 'Innu-aimun',
    autonym: 'Innu-aimun',
    glottocode: 'innu1245',
    egidsLevel: '8a',
    egidsLabel: 'Moribund',
    speakerCount: 300,
    region: 'Americas',
    country: 'Canada',
    coordinates: [52.0, -66.0],
    family: 'Algonquian',
    characteristics: ['Polysynthetic', 'Agglutinative', 'No grammatical gender', 'No tone'],
    summary:
      'Innu-aimun is an Algonquian language of the Innu people of Labrador and Quebec. A few hundred speakers remain, mostly elderly, but the language is still heard in some communities.',
    reasonsForDecline: [
      { category: 'Forced Assimilation', description: 'Canadian residential schools and provincial education policies shifted Innu children to English or French, reducing language transmission.' },
      { category: 'Global Dominance', description: 'English and French increasingly dominate education and media in Innu communities, particularly among younger generations.' },
    ],
    revitalizationEfforts: 'The Innu Education Authority and community schools offer Innu-aimun classes; cultural organizations produce media and learning resources in the language.',
  },
  {
    id: 'breton-8a',
    name: 'Breton',
    autonym: 'Brezhoneg',
    glottocode: 'bret1244',
    egidsLevel: '8a',
    egidsLabel: 'Moribund',
    speakerCount: 200000,
    region: 'Europe',
    country: 'France',
    coordinates: [48.0, -3.5],
    family: 'Indo-European — Celtic',
    characteristics: ['VSO word order', 'Initial consonant mutation', 'No grammatical gender', 'Vowel length contrast'],
    summary:
      'Breton is a Celtic language of Brittany in northwestern France. While it has over 200,000 speakers, the vast majority are elderly; fewer than 5% of Breton children learn the language at home. The language has shifted from intergenerational transmission to a heritage language.',
    reasonsForDecline: [
      { category: 'Colonial Policy', description: 'French government policy from the Revolution onward suppressed Breton in schools; children were punished for speaking it as late as the 1950s.' },
      { category: 'Global Dominance', description: 'French dominates education, media, and employment; Breton is no longer transmitted to children in most families.' },
    ],
    revitalizationEfforts: 'Diwan immersion schools teach Breton to thousands of children; cultural organizations produce media, music, and digital resources in Breton.',
  },
  {
    id: 'irish-8a',
    name: 'Irish',
    autonym: 'Gaeilge',
    glottocode: 'iris1253',
    egidsLevel: '8a',
    egidsLabel: 'Moribund',
    speakerCount: 170000,
    region: 'Europe',
    country: 'Ireland',
    coordinates: [53.0, -8.0],
    family: 'Indo-European — Celtic',
    characteristics: ['VSO word order', 'Initial consonant mutation', 'No grammatical gender', 'Vowel length contrast'],
    summary:
      'Irish is a Celtic language of Ireland, the country\'s first official language. While taught in all schools and spoken by over 1.8 million people to some degree, the number of daily speakers in the Gaeltacht (Irish-speaking regions) is roughly 20,000 and declining. The language is no longer being learned as a first language by most children in the Gaeltacht.',
    reasonsForDecline: [
      { category: 'Colonial Policy', description: 'British colonial rule marginalized Irish from government, law, and education; the National Schools system imposed English from 1831 onward.' },
      { category: 'Economic Displacement', description: 'The Great Famine (1845–52) devastated Irish-speaking communities, and emigration made English essential for economic survival.' },
    ],
    revitalizationEfforts: 'Irish is a mandatory school subject; Gaeltacht areas receive government support; TG4 broadcasts in Irish; and the 20-Year Strategy for the Irish Language 2010–2030 aims to increase daily speakers.',
  },
  {
    id: 'romansh-8a',
    name: 'Romansh',
    autonym: 'Rumantsch',
    glottocode: 'roma1326',
    egidsLevel: '8a',
    egidsLabel: 'Moribund',
    speakerCount: 60000,
    region: 'Europe',
    country: 'Switzerland',
    coordinates: [46.8, 9.5],
    family: 'Indo-European — Romance',
    characteristics: ['VSO word order', 'No grammatical gender', 'Agglutinative', 'Vowel length contrast'],
    summary:
      'Romansh is a Romance language of the Grisons (Grischun) canton in southeastern Switzerland. It is one of Switzerland\'s four national languages. About 60,000 people speak it, but children in many Romansh-speaking valleys are increasingly shifting to German.',
    reasonsForDecline: [
      { category: 'Global Dominance', description: 'German dominates education, media, and employment in Switzerland, creating strong pressure for Romansh speakers to shift.' },
      { category: 'Urbanization', description: 'Migration from Romansh-speaking valleys to German-speaking cities for work has reduced daily use and transmission.' },
    ],
    revitalizationEfforts: 'Romansh is a co-official language of Switzerland; the Lia Rumantscha organization promotes the language, and schools in the Grisons teach it.',
  },
  {
    id: 'sami-8a',
    name: 'Ter Sámi',
    autonym: 'Sääm\'ǩiõll',
    glottocode: 'ters1238',
    egidsLevel: '8a',
    egidsLabel: 'Moribund',
    speakerCount: 2,
    region: 'Europe',
    country: 'Russia',
    coordinates: [69.0, 35.0],
    family: 'Uralic — Sámi',
    characteristics: ['Consonant gradation', 'Agglutinative', 'No grammatical gender', 'Vowel length contrast'],
    summary:
      'Ter Sámi is the easternmost Sámi language, spoken on the Kola Peninsula in Russia. Only two elderly speakers are known to remain. The language is critically endangered despite being part of the broader Sámi cultural revival.',
    reasonsForDecline: [
      { category: 'Forced Assimilation', description: 'Soviet boarding school policies enforced Russian-only education for Sámi children, severing intergenerational transmission.' },
      { category: 'Urbanization', description: 'Relocation of Sámi families to industrial towns on the Kola Peninsula replaced daily Sámi use with Russian.' },
    ],
    revitalizationEfforts: 'Sámi cultural organizations work with archival documentation to teach Ter Sámi words and phrases to interested community members.',
  },
  {
    id: 'sorbian-8a',
    name: 'Upper Sorbian',
    autonym: 'Hornjoserbšćina',
    glottocode: 'uppe1392',
    egidsLevel: '8a',
    egidsLabel: 'Moribund',
    speakerCount: 13000,
    region: 'Europe',
    country: 'Germany',
    coordinates: [51.5, 14.3],
    family: 'Indo-European — West Slavic',
    characteristics: ['Agglutinative', 'Vowel length contrast', 'No grammatical gender', 'Small phoneme inventory'],
    summary:
      'Upper Sorbian is a West Slavic language of Upper Lusatia in eastern Germany. About 13,000 speakers remain, mostly elderly. It is one of two Sorbian languages, both critically endangered due to Germanization.',
    reasonsForDecline: [
      { category: 'Forced Assimilation', description: 'German unification and Nazi policy suppressed Sorbian; the GDR supported the language but forced industrialization destroyed Sorbian villages.' },
      { category: 'Global Dominance', description: 'German dominates education, media, and employment in Lusatia; Sorbian children increasingly grow up as German monolinguals.' },
    ],
    revitalizationEfforts: 'The Witaj Project runs Sorbian immersion schools; the Domowina federation promotes Sorbian culture; Sorbian is recognized as a minority language in Saxony.',
  },
  {
    id: 'kornish-8a',
    name: 'Cornish',
    autonym: 'Kernewek',
    glottocode: 'corn1247',
    egidsLevel: '8a',
    egidsLabel: 'Moribund',
    speakerCount: 600,
    region: 'Europe',
    country: 'United Kingdom',
    coordinates: [50.3, -5.1],
    family: 'Indo-European — Celtic',
    characteristics: ['VSO word order', 'Initial consonant mutation', 'No grammatical gender', 'Vowel length contrast'],
    summary:
      'Cornish is a Celtic language of Cornwall that died as a community language in the late 18th century but has been successfully revived. It now has several hundred fluent second-language speakers and is recognized as a living language by the UK government.',
    reasonsForDecline: [
      { category: 'Colonial Policy', description: 'English domination from the medieval period onward pushed Cornish out of public life; the Prayer Book Rebellion of 1549 enforced English in worship.' },
      { category: 'Economic Displacement', description: 'Cornwall\'s economic integration with England made English essential for trade and social mobility, replacing Cornish by the 1700s.' },
    ],
    revitalizationEfforts: 'Cornish is recognized under the European Charter for Regional or Minority Languages; the Cornish Language Partnership promotes it in schools, media, and public signage.',
  },
  {
    id: 'duala-8a',
    name: 'El Molo',
    autonym: 'Gurr El Molo',
    glottocode: 'elmo1238',
    egidsLevel: '8a',
    egidsLabel: 'Moribund',
    speakerCount: 50,
    region: 'Africa',
    country: 'Kenya',
    coordinates: [3.6, 36.0],
    family: 'Afroasiatic — Cushitic',
    characteristics: ['Agglutinative', 'No grammatical gender', 'Small phoneme inventory', 'Tone system'],
    summary:
      'El Molo is a Cushitic language spoken on the shores of Lake Turkana in northern Kenya. Only a few dozen elderly speakers remain in two small villages, though the El Molo community retains a distinct cultural identity.',
    reasonsForDecline: [
      { category: 'Global Dominance', description: 'Swahili and English dominate education and government in Kenya, leaving El Molo with no public domain.' },
      { category: 'Economic Displacement', description: 'Integration into the regional economy and intermarriage with neighboring Turkana and Samburu communities has shifted El Molo families to Turkana.' },
    ],
    revitalizationEfforts: 'The El Molo community works with linguists to document the language and teach it to younger members in local schools.',
  },
  {
    id: 'sandawe-8a',
    name: 'Dahalo',
    autonym: 'Dahalo',
    glottocode: 'daha1245',
    egidsLevel: '8a',
    egidsLabel: 'Moribund',
    speakerCount: 400,
    region: 'Africa',
    country: 'Kenya',
    coordinates: [-2.5, 40.5],
    family: 'Afroasiatic — Cushitic',
    characteristics: ['Click consonants', 'Tone system', 'Agglutinative', 'No grammatical gender'],
    summary:
      'Dahalo is a Cushitic language of the Lamu and Tana River districts of coastal Kenya, notable for being one of the few Afroasiatic languages with click consonants. About 400 speakers remain, mostly elderly.',
    reasonsForDecline: [
      { category: 'Economic Displacement', description: 'Integration into the Swahili-speaking coastal economy has shifted Dahalo families to Swahili for daily life.' },
      { category: 'Global Dominance', description: 'Swahili and English dominate education and media in coastal Kenya, leaving Dahalo with no public domain.' },
    ],
    revitalizationEfforts: 'Linguists have documented Dahalo; the community uses the documentation in local cultural education programs.',
  },
  {
    id: 'khoekhoe-8a',
    name: 'Khoe',
    autonym: 'Khoe',
    glottocode: 'khoe1238',
    egidsLevel: '8a',
    egidsLabel: 'Moribund',
    speakerCount: 200,
    region: 'Africa',
    country: 'Botswana',
    coordinates: [-22.0, 24.0],
    family: 'Khoisan',
    characteristics: ['Click consonants', 'Tone system', 'No grammatical gender', 'Small phoneme inventory'],
    summary:
      'Khoe (Khoekhoe) is a Khoisan language of the Kalahari in Botswana and Namibia. A few hundred speakers remain, but the language is declining as younger generations shift to Setswana and Afrikaans.',
    reasonsForDecline: [
      { category: 'Colonial Policy', description: 'German and South African colonial policies marginalized Khoisan peoples and their languages in Namibia and Botswana.' },
      { category: 'Global Dominance', description: 'Setswana, Afrikaans, and English dominate education and employment, leaving Khoe with no public domain.' },
    ],
    revitalizationEfforts: 'The Kuru Family of Organizations and other San community groups promote Khoe language and culture through schools and cultural centers.',
  },
  {
    id: 'evenki-8a',
    name: 'Oroch',
    autonym: 'Orochen',
    glottocode: 'oroc1238',
    egidsLevel: '8a',
    egidsLabel: 'Moribund',
    speakerCount: 80,
    region: 'Asia',
    country: 'Russia',
    coordinates: [49.0, 139.5],
    family: 'Tungusic',
    characteristics: ['Agglutinative', 'Vowel harmony', 'SOV word order', 'No grammatical gender'],
    summary:
      'Oroch is a Tungusic language of the Russian Far East, spoken along the rivers of Khabarovsk Krai. Only about 80 elderly speakers remain, though the Oroch community retains a cultural identity.',
    reasonsForDecline: [
      { category: 'Forced Assimilation', description: 'Soviet boarding schools enforced Russian-only education for Oroch children, severing intergenerational transmission.' },
      { category: 'Urbanization', description: 'Relocation of Oroch families to larger settlements replaced daily language use with Russian.' },
    ],
    revitalizationEfforts: 'Linguists document Oroch with the last speakers; community organizations use the documentation in cultural education programs.',
  },
  {
    id: 'kavalan-8a',
    name: 'Kavalan',
    autonym: 'Kbalan',
    glottocode: 'kava1276',
    egidsLevel: '8a',
    egidsLabel: 'Moribund',
    speakerCount: 100,
    region: 'Asia',
    country: 'Taiwan',
    coordinates: [24.8, 121.8],
    family: 'Austronesian',
    characteristics: ['Austronesian alignment', 'Agglutinative', 'No grammatical gender', 'Reduplication'],
    summary:
      'Kavalan is an Austronesian language of the Kavalan people of eastern Taiwan. About 100 speakers remain, mostly elderly. The language is part of Taiwan\'s Indigenous language revitalization movement.',
    reasonsForDecline: [
      { category: 'Forced Assimilation', description: 'Successive regimes (Qing, Japanese, KMT) imposed Mandarin and Japanese on Taiwan\'s Indigenous peoples, suppressing Kavalan.' },
      { category: 'Global Dominance', description: 'Mandarin Chinese dominates education, media, and employment in Taiwan, leaving Kavalan with no public domain.' },
    ],
    revitalizationEfforts: 'The Indigenous Languages Development Act (2017) supports Kavalan classes; community organizations and academics teach the language and produce digital resources.',
  },
  {
    id: 'thao-8a',
    name: 'Thao',
    autonym: 'Thau',
    glottocode: 'thao1238',
    egidsLevel: '8a',
    egidsLabel: 'Moribund',
    speakerCount: 10,
    region: 'Asia',
    country: 'Taiwan',
    coordinates: [23.8, 120.9],
    family: 'Austronesian',
    characteristics: ['Austronesian alignment', 'Agglutinative', 'No grammatical gender', 'Reduplication'],
    summary:
      'Thao is an Austronesian language of the Thao people around Sun Moon Lake in central Taiwan. Only a handful of elderly fluent speakers remain, but the community is reclaiming the language.',
    reasonsForDecline: [
      { category: 'Forced Assimilation', description: 'Japanese and KMT regimes imposed Japanese and Mandarin on the Thao, eliminating language transmission by the late 20th century.' },
      { category: 'Economic Displacement', description: 'Tourism development around Sun Moon Lake drew Thao families into Mandarin-dominant economic contexts.' },
    ],
    revitalizationEfforts: 'The Indigenous Languages Development Act supports Thao language classes; community organizations teach the language using documentation by linguists Robert Blust and others.',
  },
  {
    id: 'nauru-8a',
    name: 'Nauruan',
    autonym: 'Dorerin Naoero',
    glottocode: 'naur1238',
    egidsLevel: '8a',
    egidsLabel: 'Moribund',
    speakerCount: 6000,
    region: 'Oceania',
    country: 'Nauru',
    coordinates: [-0.5, 166.9],
    family: 'Austronesian — Micronesian',
    characteristics: ['Agglutinative', 'No grammatical gender', 'Small phoneme inventory', 'Reduplication'],
    summary:
      'Nauruan is an Austronesian language of Nauru, spoken by about 6,000 people. While still spoken at home by older generations, younger Nauruans are shifting to English, and the language is losing ground in education and media.',
    reasonsForDecline: [
      { category: 'Global Dominance', description: 'English dominates education, government, and media in Nauru; younger generations increasingly prefer English.' },
      { category: 'Economic Displacement', description: 'Nauru\'s economy is heavily dependent on Australian aid and phosphate mining, making English essential for employment.' },
    ],
    revitalizationEfforts: 'The Nauru Education Department supports Nauruan-language instruction in primary schools; community organizations produce media content in Nauruan.',
  },
  {
    id: 'dieri-8a',
    name: 'Dieri',
    autonym: 'Diyari',
    glottocode: 'diya1238',
    egidsLevel: '8a',
    egidsLabel: 'Moribund',
    speakerCount: 20,
    region: 'Oceania',
    country: 'Australia',
    coordinates: [-28.0, 138.0],
    family: 'Pama-Nyungan',
    characteristics: ['Polysynthetic', 'Ergative alignment', 'No grammatical gender', 'Small phoneme inventory'],
    summary:
      'Dieri (Diyari) is a Pama-Nyungan language of the Far North region of South Australia. A small number of elderly speakers remain, but the Dieri community has been actively reclaiming the language from extensive missionary documentation.',
    reasonsForDecline: [
      { category: 'Colonial Policy', description: 'European pastoral expansion from the 1860s displaced Dieri people from their country; mission settlements concentrated them into mixed-language communities.' },
      { category: 'Forced Assimilation', description: 'Mission schools and the Stolen Generations policies removed children from families and punished Aboriginal languages, severing transmission.' },
    ],
    revitalizationEfforts: 'The Dieri Aboriginal Corporation runs language workshops using the extensive documentation by Lutheran missionary Johann Reuther and linguist Peter Austin.',
  },
  {
    id: 'murle-8a',
    name: 'Murle',
    autonym: 'Murle',
    glottocode: 'murl1238',
    egidsLevel: '8a',
    egidsLabel: 'Moribund',
    speakerCount: 300,
    region: 'Africa',
    country: 'Ethiopia',
    coordinates: [5.5, 36.0],
    family: 'Nilo-Saharan — Surmic',
    characteristics: ['Tone system', 'Agglutinative', 'No grammatical gender', 'Small phoneme inventory'],
    summary:
      'Murle is a Surmic language of the Murle people of the Gambela region in southwestern Ethiopia. A few hundred mostly elderly speakers remain, as younger Murle shift to Amharic and Anuak.',
    reasonsForDecline: [
      { category: 'War & Conflict', description: 'Ongoing conflict in the Gambela region between Murle, Anuak, and Nuer groups has displaced Murle communities and disrupted language transmission.' },
      { category: 'Global Dominance', description: 'Amharic and English dominate education and government in Ethiopia, leaving Murle with no public domain.' },
    ],
    revitalizationEfforts: 'Community organizations document Murle with elder speakers and produce basic literacy materials for local use.',
  },
  {
    id: 'navajo-7',
    name: 'Navajo',
    autonym: 'Diné bizaad',
    glottocode: 'navj1238',
    egidsLevel: '7',
    egidsLabel: 'Shifting',
    speakerCount: 170000,
    region: 'Americas',
    country: 'United States',
    coordinates: [35.3, -109.4],
    family: 'Na-Dené',
    characteristics: ['Polysynthetic', 'Tone system', 'Ergative alignment', 'No grammatical gender'],
    summary:
      'Navajo (Diné bizaad) is the most widely spoken Native American language north of Mexico, with about 170,000 speakers. Despite its relatively large speaker base, children are increasingly shifting to English, and the language is classified as shifting.',
    reasonsForDecline: [
      { category: 'Forced Assimilation', description: 'Federal boarding schools punished Navajo children for speaking their language through the mid-20th century, disrupting transmission.' },
      { category: 'Global Dominance', description: 'English dominates media, education, and employment on and around the Navajo Nation, creating strong pressure for younger Navajos to shift.' },
    ],
    revitalizationEfforts: 'The Navajo Nation runs Diné language programs in schools, a language immersion school network, and bilingual education programs supported by tribal policy.',
  },
  {
    id: 'quechua-7',
    name: 'Quechua',
    autonym: 'Runa Simi',
    glottocode: 'quec1387',
    egidsLevel: '7',
    egidsLabel: 'Shifting',
    speakerCount: 8000000,
    region: 'Americas',
    country: 'Peru',
    coordinates: [-13.0, -74.0],
    family: 'Quechuan',
    characteristics: ['Agglutinative', 'SOV word order', 'No grammatical gender', 'Evidentiality'],
    summary:
      'Quechua is a family of indigenous languages of the Andes, spoken by approximately 8 million people across Peru, Bolivia, Ecuador, Colombia, and Argentina. While it has the largest speaker base of any indigenous language in the Americas, children in many communities are shifting to Spanish.',
    reasonsForDecline: [
      { category: 'Global Dominance', description: 'Spanish dominates education, media, and employment throughout the Andes, creating strong pressure for Quechua-speaking families to shift.' },
      { category: 'Urbanization', description: 'Migration from Andean villages to cities like Lima and La Paz places Quechua speakers in Spanish-dominant environments, reducing daily use.' },
    ],
    revitalizationEfforts: 'Quechua is an official language in Peru and Bolivia; bilingual education programs, Quechua-language radio and TV, and digital resources support ongoing vitality.',
  },
  {
    id: 'guarani-7',
    name: 'Guaraní',
    autonym: 'Avañeʼẽ',
    glottocode: 'para1311',
    egidsLevel: '7',
    egidsLabel: 'Shifting',
    speakerCount: 6000000,
    region: 'Americas',
    country: 'Paraguay',
    coordinates: [-23.0, -58.0],
    family: 'Tupian',
    characteristics: ['Agglutinative', 'Nasalized vowels', 'No grammatical gender', 'SOV word order'],
    summary:
      'Guaraní is a Tupian language and one of the two official languages of Paraguay, spoken by the majority of the population. It is unique among indigenous American languages for its co-official status and widespread use. Despite its prestige, rural-to-urban migration is causing a gradual shift toward Spanish-dominant bilingualism.',
    reasonsForDecline: [
      { category: 'Global Dominance', description: 'Spanish dominates higher education, formal employment, and media in Paraguay, creating pressure for urban Guaraní speakers to shift toward Spanish.' },
      { category: 'Urbanization', description: 'Rural-to-urban migration brings Guaraní speakers into Spanish-dominant environments, reducing intergenerational transmission of Guaraní in cities.' },
    ],
    revitalizationEfforts: 'Guaraní is a mandatory subject in Paraguayan schools; the Guaraní Language Academy standardizes the language, and media outlets produce content in Guaraní.',
  },
  {
    id: 'mapudungun-7',
    name: 'Mapudungun',
    autonym: 'Mapudungun',
    glottocode: 'mapu1245',
    egidsLevel: '7',
    egidsLabel: 'Shifting',
    speakerCount: 200000,
    region: 'Americas',
    country: 'Chile',
    coordinates: [-38.5, -72.5],
    family: 'Araucanian',
    characteristics: ['Agglutinative', 'No grammatical gender', 'SOV word order', 'Small phoneme inventory'],
    summary:
      'Mapudungun is the language of the Mapuche people of south-central Chile and Argentina. About 200,000 speakers remain, but children are increasingly shifting to Spanish, and the language is no longer being learned as a first language in most communities.',
    reasonsForDecline: [
      { category: 'Colonial Policy', description: 'The Chilean state\'s occupation of Mapuche territory (1860s–1880s) and assimilation policies marginalized Mapudungun from public life.' },
      { category: 'Global Dominance', description: 'Spanish dominates education, media, and employment in Chile, creating strong pressure for Mapuche families to shift.' },
    ],
    revitalizationEfforts: 'The Mapuche community runs language classes and cultural programs; Chile introduced Mapudungun as an elective in some schools, though progress has been limited.',
  },
  {
    id: 'maori-7',
    name: 'Māori',
    autonym: 'Te Reo Māori',
    glottocode: 'maor1246',
    egidsLevel: '7',
    egidsLabel: 'Shifting',
    speakerCount: 150000,
    region: 'Oceania',
    country: 'New Zealand',
    coordinates: [-38.0, 175.0],
    family: 'Austronesian — Polynesian',
    characteristics: ['Agglutinative', 'No grammatical gender', 'Small phoneme inventory', 'Reduplication'],
    summary:
      'Māori is the indigenous language of New Zealand and an official language of the country. About 150,000 people can speak it, but the language went through a period of rapid decline in the mid-20th century. Revitalization efforts have been among the most successful in the world, though children are still not universally learning it as a first language.',
    reasonsForDecline: [
      { category: 'Colonial Policy', description: 'The Native Schools Act (1867) imposed English-medium education, punishing Māori children for speaking their language and stigmatizing it as backward.' },
      { category: 'Urbanization', description: 'Post-WWII migration of Māori from rural areas to cities placed families in English-dominant environments, accelerating the shift away from Māori.' },
    ],
    revitalizationEfforts: 'The Māori Language Act (1987) made Māori official; kōhanga reo (language nests), kura kaupapa (immersion schools), Māori TV, and the Māori Language Commission support revitalization.',
  },
  {
    id: 'hawaiian-7',
    name: 'Niuean',
    autonym: 'Ko e vagahau Niuē',
    glottocode: 'niue1242',
    egidsLevel: '7',
    egidsLabel: 'Shifting',
    speakerCount: 8000,
    region: 'Oceania',
    country: 'Niue',
    coordinates: [-19.0, -170.0],
    family: 'Austronesian — Polynesian',
    characteristics: ['Agglutinative', 'No grammatical gender', 'Small phoneme inventory', 'Reduplication'],
    summary:
      'Niuean is a Polynesian language of Niue island. About 8,000 speakers remain, mostly elderly, as younger Niueans increasingly shift to English. The large Niuean diaspora in New Zealand has also affected transmission.',
    reasonsForDecline: [
      { category: 'Global Dominance', description: 'English dominates education, government, and media in Niue (a self-governing state in free association with New Zealand).' },
      { category: 'Urbanization', description: 'Large-scale emigration to New Zealand has placed Niuean families in English-dominant environments, reducing daily language use.' },
    ],
    revitalizationEfforts: 'The Niue Language Commission and the Niuean community in New Zealand run language classes and produce learning resources and media content.',
  },
  {
    id: 'tongan-7',
    name: 'Tongan',
    autonym: 'Lea faka-Tonga',
    glottocode: 'tong1325',
    egidsLevel: '7',
    egidsLabel: 'Shifting',
    speakerCount: 100000,
    region: 'Oceania',
    country: 'Tonga',
    coordinates: [-21.2, -175.2],
    family: 'Austronesian — Polynesian',
    characteristics: ['Agglutinative', 'No grammatical gender', 'Small phoneme inventory', 'Reduplication'],
    summary:
      'Tongan is the national language of Tonga, spoken by about 100,000 people. While it remains strong in Tonga, the large Tongan diaspora in New Zealand, Australia, and the US is experiencing increasing shift to English.',
    reasonsForDecline: [
      { category: 'Urbanization', description: 'Emigration to New Zealand, Australia, and the US places Tongan families in English-dominant environments, reducing transmission to children.' },
      { category: 'Global Dominance', description: 'English dominates education and media in diaspora communities, creating pressure for younger Tongans to shift.' },
    ],
    revitalizationEfforts: 'Tongan is the language of instruction in early education in Tonga; diaspora communities run Tongan language schools and produce media content.',
  },
  {
    id: 'samoan-7',
    name: 'Samoan',
    autonym: 'Gagana Sāmoa',
    glottocode: 'samo1305',
    egidsLevel: '7',
    egidsLabel: 'Shifting',
    speakerCount: 500000,
    region: 'Oceania',
    country: 'Samoa',
    coordinates: [-13.8, -172.1],
    family: 'Austronesian — Polynesian',
    characteristics: ['Agglutinative', 'No grammatical gender', 'Small phoneme inventory', 'Reduplication'],
    summary:
      'Samoan is the language of Samoa and American Samoa, spoken by about 500,000 people worldwide. While it remains strong in Samoa itself, the large Samoan diaspora is experiencing gradual shift to English.',
    reasonsForDecline: [
      { category: 'Urbanization', description: 'Emigration to New Zealand, Australia, and the US places Samoan families in English-dominant environments, reducing transmission to children.' },
      { category: 'Global Dominance', description: 'English dominates education and employment in diaspora communities, creating pressure for younger Samoans to shift.' },
    ],
    revitalizationEfforts: 'Samoan is the language of instruction in early education in Samoa; diaspora communities run Samoan language schools and produce media content in Samoan.',
  },
  {
    id: 'tlingit-7',
    name: 'Tlingit',
    autonym: 'Lingít',
    glottocode: 'tlin1235',
    egidsLevel: '7',
    egidsLabel: 'Shifting',
    speakerCount: 500,
    region: 'Americas',
    country: 'United States',
    coordinates: [57.0, -133.0],
    family: 'Na-Dené',
    characteristics: ['Polysynthetic', 'Tone system', 'Ergative alignment', 'Glottalized consonants'],
    summary:
      'Tlingit is a Na-Dené language of southeastern Alaska and adjacent Canada. Several hundred mostly elderly speakers remain, but the language is no longer being learned by children as a first language despite active revitalization efforts.',
    reasonsForDecline: [
      { category: 'Colonial Policy', description: 'American boarding schools punished Tlingit children for speaking their language, severing transmission across multiple generations.' },
      { category: 'Global Dominance', description: 'English dominates education, media, and employment in southeastern Alaska, leaving Tlingit with limited daily domains.' },
    ],
    revitalizationEfforts: 'The Sealaska Heritage Institute and Tlingit communities run immersion programs, a master-apprentice program, and digital language resources.',
  },
  {
    id: 'cherokee-7',
    name: 'Cherokee',
    autonym: 'Tsalagi Gawonihisdi',
    glottocode: 'cher1273',
    egidsLevel: '7',
    egidsLabel: 'Shifting',
    speakerCount: 1500,
    region: 'Americas',
    country: 'United States',
    coordinates: [35.6, -83.2],
    family: 'Iroquoian',
    characteristics: ['Polysynthetic', 'Tone system', 'No grammatical gender', 'Agglutinative'],
    summary:
      'Cherokee is an Iroquoian language of the Cherokee Nation in Oklahoma and the Eastern Band of Cherokee in North Carolina. About 1,500 mostly elderly speakers remain. It is one of the few indigenous languages with its own writing system, the Cherokee syllabary.',
    reasonsForDecline: [
      { category: 'Colonial Policy', description: 'The Trail of Tears (1838) forcibly removed the Cherokee from their homeland to Indian Territory, fragmenting the speech community.' },
      { category: 'Forced Assimilation', description: 'Boarding schools punished Cherokee children for speaking their language, severing transmission across multiple generations.' },
    ],
    revitalizationEfforts: 'The Cherokee Nation runs immersion schools, a language technology program, and adult language classes; the Cherokee syllabary is used in signage and media.',
  },
  {
    id: 'apache-7',
    name: 'Western Apache',
    autonym: 'Ndee biyáʼátʼiʼ',
    glottocode: 'west2390',
    egidsLevel: '7',
    egidsLabel: 'Shifting',
    speakerCount: 14000,
    region: 'Americas',
    country: 'United States',
    coordinates: [33.8, -110.0],
    family: 'Na-Dené',
    characteristics: ['Polysynthetic', 'Tone system', 'Ergative alignment', 'No grammatical gender'],
    summary:
      'Western Apache is a Na-Dené language of the White Mountain, San Carlos, and Tonto Apache tribes in east-central Arizona. About 14,000 speakers remain, but children are increasingly shifting to English.',
    reasonsForDecline: [
      { category: 'Forced Assimilation', description: 'Federal boarding schools punished Apache children for speaking their language, disrupting transmission across generations.' },
      { category: 'Global Dominance', description: 'English dominates education, media, and employment on and around the Apache reservations, creating pressure to shift.' },
    ],
    revitalizationEfforts: 'The White Mountain and San Carlos Apache tribes run language programs, immersion schools, and digital learning resources for community members.',
  },
  {
    id: 'fula-7',
    name: 'Fula',
    autonym: 'Fulfulde',
    glottocode: 'fula1264',
    egidsLevel: '7',
    egidsLabel: 'Shifting',
    speakerCount: 25000000,
    region: 'Africa',
    country: 'Senegal',
    coordinates: [14.0, -10.0],
    family: 'Niger-Congo — Atlantic',
    characteristics: ['Tone system', 'Agglutinative', 'Noun class system', 'No grammatical gender'],
    summary:
      'Fula (Fulfulde, Pulaar) is a Niger-Congo language of the Fulani people, spoken across a vast swath of West and Central Africa from Senegal to Cameroon. While it has about 25 million speakers, urbanization and the dominance of official languages like French, English, and Arabic are causing a shift among younger generations.',
    reasonsForDecline: [
      { category: 'Global Dominance', description: 'French, English, and Arabic dominate education, government, and media across the Sahel, reducing the daily domains of Fula.' },
      { category: 'Urbanization', description: 'Migration from rural pastoralist communities to cities places Fula speakers in multilingual, dominant-language environments.' },
    ],
    revitalizationEfforts: 'Fula is recognized as a national language in several West African countries; literacy programs using both Latin and Ajami scripts support education in Fula.',
  },
  {
    id: 'wolof-7',
    name: 'Wolof',
    autonym: 'Wolof',
    glottocode: 'wolo1238',
    egidsLevel: '7',
    egidsLabel: 'Shifting',
    speakerCount: 7000000,
    region: 'Africa',
    country: 'Senegal',
    coordinates: [14.5, -16.5],
    family: 'Niger-Congo — Atlantic',
    characteristics: ['Tone system', 'Agglutinative', 'No grammatical gender', 'Noun class system'],
    summary:
      'Wolof is the most widely spoken language in Senegal, with about 7 million speakers. While it remains vigorous as a lingua franca, French dominates formal education and government, and urban youth increasingly use a Wolof-French mixed variety.',
    reasonsForDecline: [
      { category: 'Global Dominance', description: 'French dominates formal education, government, and high-prestige employment in Senegal, limiting Wolof to informal domains.' },
      { category: 'Urbanization', description: 'Urban Wolof, heavily mixed with French, is replacing traditional Wolof among younger city dwellers.' },
    ],
    revitalizationEfforts: 'Wolof is recognized as a national language in Senegal; literacy programs and Wolof-language media support ongoing use and standardization.',
  },
  {
    id: 'tigrinya-7',
    name: 'Tigrinya',
    autonym: 'ትግርኛ',
    glottocode: 'tigr1275',
    egidsLevel: '7',
    egidsLabel: 'Shifting',
    speakerCount: 7000000,
    region: 'Africa',
    country: 'Eritrea',
    coordinates: [15.3, 39.0],
    family: 'Afroasiatic — Semitic',
    characteristics: ['Agglutinative', 'SOV word order', 'Ge\'ez script', 'No grammatical gender'],
    summary:
      'Tigrinya is a Semitic language of Eritrea and the Tigray region of Ethiopia, spoken by about 7 million people. While it is the most widely spoken language in Eritrea and has official status, younger speakers in diaspora communities are shifting to Arabic, English, and other European languages.',
    reasonsForDecline: [
      { category: 'Global Dominance', description: 'English and Arabic dominate some domains of education and international communication in Eritrea and diaspora communities.' },
      { category: 'Urbanization', description: 'The large Eritrean diaspora in Europe, North America, and the Middle East is experiencing language shift among second-generation youth.' },
    ],
    revitalizationEfforts: 'Tigrinya is an official language of Eritrea, used in education, media, and government; diaspora communities run Tigrinya language schools.',
  },
  {
    id: 'amharic-7',
    name: 'Sidamo',
    autonym: 'Sidaamu Afo',
    glottocode: 'sida1238',
    egidsLevel: '7',
    egidsLabel: 'Shifting',
    speakerCount: 3000000,
    region: 'Africa',
    country: 'Ethiopia',
    coordinates: [6.5, 38.5],
    family: 'Afroasiatic — Cushitic',
    characteristics: ['Tone system', 'Agglutinative', 'SOV word order', 'No grammatical gender'],
    summary:
      'Sidamo is a Cushitic language of the Sidama Region of southern Ethiopia, spoken by about 3 million people. While still widely spoken in rural areas, younger Sidama are increasingly shifting to Amharic for education and employment.',
    reasonsForDecline: [
      { category: 'Global Dominance', description: 'Amharic dominates education, government, and media in Ethiopia, reducing Sidamo to informal and home domains.' },
      { category: 'Urbanization', description: 'Migration from the Sidama Region to Addis Ababa and other cities places Sidamo speakers in Amharic-dominant environments.' },
    ],
    revitalizationEfforts: 'Sidamo is used as a medium of instruction in primary schools in the Sidama Region; the Sidama regional government supports literacy and media in Sidamo.',
  },
  {
    id: 'manchu-7',
    name: 'Manchu',
    autonym: 'Manju gisun',
    glottocode: 'manx1238',
    egidsLevel: '7',
    egidsLabel: 'Shifting',
    speakerCount: 20,
    region: 'Asia',
    country: 'China',
    coordinates: [45.0, 127.0],
    family: 'Tungusic',
    characteristics: ['Agglutinative', 'Vowel harmony', 'SOV word order', 'No grammatical gender'],
    summary:
      'Manchu was the language of the Qing Dynasty, the last imperial dynasty of China. Despite its historical importance, only a handful of elderly speakers remain in Sanjiazi village, Heilongjiang. The Xibe language, a Manchu dialect spoken in Xinjiang, has several thousand speakers.',
    reasonsForDecline: [
      { category: 'Forced Assimilation', description: 'The assimilation of Manchu elites into Han Chinese culture over centuries of Qing rule led to the adoption of Mandarin as the daily language.' },
      { category: 'Global Dominance', description: 'Mandarin Chinese dominates education, government, and all public life in China, leaving Manchu with no domain of use.' },
    ],
    revitalizationEfforts: 'Academic institutions in China and abroad teach Manchu from archival sources; the Xibe community in Xinjiang maintains a related spoken variety.',
  },
  {
    id: 'evenki-7',
    name: 'Evenki',
    autonym: 'Эвэды̄ турэ̄н',
    glottocode: 'even1259',
    egidsLevel: '7',
    egidsLabel: 'Shifting',
    speakerCount: 5000,
    region: 'Asia',
    country: 'Russia',
    coordinates: [56.0, 110.0],
    family: 'Tungusic',
    characteristics: ['Agglutinative', 'Vowel harmony', 'SOV word order', 'No grammatical gender'],
    summary:
      'Evenki is a Tungusic language spoken across a vast area of Siberia from the Yenisei River to Sakhalin. About 5,000 speakers remain scattered across small communities, and children are no longer learning the language in most areas.',
    reasonsForDecline: [
      { category: 'Forced Assimilation', description: 'Soviet boarding schools enforced Russian-only education for Evenki children, severing intergenerational transmission.' },
      { category: 'Urbanization', description: 'Consolidation of Evenki villages into larger settlements and migration to cities has replaced daily Evenki use with Russian.' },
    ],
    revitalizationEfforts: 'Evenki is taught in a few schools in the Evenk Autonomous Okrug; academic linguists maintain documentation and learning materials.',
  },
  {
    id: 'yakut-7',
    name: 'Yakut',
    autonym: 'Саха тыла',
    glottocode: 'yaku1245',
    egidsLevel: '7',
    egidsLabel: 'Shifting',
    speakerCount: 450000,
    region: 'Asia',
    country: 'Russia',
    coordinates: [62.0, 130.0],
    family: 'Turkic',
    characteristics: ['Vowel harmony', 'Agglutinative', 'SOV word order', 'No grammatical gender'],
    summary:
      'Yakut (Sakha) is a Turkic language of the Sakha Republic (Yakutia) in northeastern Siberia, spoken by about 450,000 people. While it is one of the more robust minority languages of Russia, younger urban Yakut are increasingly bilingual with Russian.',
    reasonsForDecline: [
      { category: 'Global Dominance', description: 'Russian dominates federal education, media, and employment, creating pressure for younger Yakut to shift.' },
      { category: 'Urbanization', description: 'Migration from rural villages to Yakutsk and other cities places Yakut speakers in Russian-dominant environments.' },
    ],
    revitalizationEfforts: 'Yakut is an official language of the Sakha Republic, used in regional government and education; Sakha-language media and literature are widely produced.',
  },
  {
    id: 'tuvan-7',
    name: 'Tuvan',
    autonym: 'Тыва дыл',
    glottocode: 'tuva1245',
    egidsLevel: '7',
    egidsLabel: 'Shifting',
    speakerCount: 280000,
    region: 'Asia',
    country: 'Russia',
    coordinates: [52.0, 95.0],
    family: 'Turkic',
    characteristics: ['Vowel harmony', 'Agglutinative', 'SOV word order', 'No grammatical gender'],
    summary:
      'Tuvan is a Turkic language of the Tuva Republic in southern Siberia, spoken by about 280,000 people. While still widely spoken in rural areas, younger urban Tuvans are increasingly shifting to Russian.',
    reasonsForDecline: [
      { category: 'Global Dominance', description: 'Russian dominates federal education, media, and employment, creating pressure for younger Tuvans to shift.' },
      { category: 'Urbanization', description: 'Migration from rural communities to Kyzyl and other cities places Tuvan speakers in Russian-dominant environments.' },
    ],
    revitalizationEfforts: 'Tuvan is an official language of the Tuva Republic, used in regional education and media; Tuvan-language newspapers, TV, and literature are produced.',
  },
  {
    id: 'kurdish-7',
    name: 'Kurmanji',
    autonym: 'Kurmancî',
    glottocode: 'nort2698',
    egidsLevel: '7',
    egidsLabel: 'Shifting',
    speakerCount: 20000000,
    region: 'Asia',
    country: 'Turkey',
    coordinates: [38.0, 41.0],
    family: 'Indo-European — Iranian',
    characteristics: ['Agglutinative', 'Ergative alignment', 'SOV word order', 'No grammatical gender'],
    summary:
      'Kurmanji (Northern Kurdish) is the most widely spoken Kurdish language, with about 20 million speakers across Turkey, Syria, Iraq, and Iran. While it has a large speaker base, decades of suppression in Turkey and the dominance of Turkish have caused many younger Kurds to shift.',
    reasonsForDecline: [
      { category: 'Forced Assimilation', description: 'Turkey historically banned Kurdish in public life, education, and media; the language was stigmatized and its use punished through the late 20th century.' },
      { category: 'Global Dominance', description: 'Turkish dominates education, employment, and media in Turkey, creating pressure for younger Kurdish speakers to shift.' },
    ],
    revitalizationEfforts: 'Kurdish language rights have expanded in Turkey since the 2000s; Kurmanji is used in some schools, TV channels, and publications, and is official in the Kurdish Region of Iraq.',
  },
  {
    id: 'breton-7',
    name: 'Welsh',
    autonym: 'Cymraeg',
    glottocode: 'wels1247',
    egidsLevel: '7',
    egidsLabel: 'Shifting',
    speakerCount: 700000,
    region: 'Europe',
    country: 'United Kingdom',
    coordinates: [52.3, -3.8],
    family: 'Indo-European — Celtic',
    characteristics: ['VSO word order', 'Initial consonant mutation', 'No grammatical gender', 'Vowel length contrast'],
    summary:
      'Welsh is a Celtic language of Wales, spoken by about 700,000 people. While it has official status and is taught in all Welsh schools, the number of children learning it as a first language in the home is declining, particularly in traditionally Welsh-speaking areas of the north and west.',
    reasonsForDecline: [
      { category: 'Global Dominance', description: 'English dominates education, employment, and media in Wales, creating pressure for Welsh speakers to shift, particularly in urban areas.' },
      { category: 'Urbanization', description: 'In-migration of English speakers to traditionally Welsh-speaking areas and out-migration of Welsh speakers to England has reduced daily use.' },
    ],
    revitalizationEfforts: 'Welsh is an official language; Welsh-medium education serves about 20% of pupils; S4C broadcasts in Welsh; the Welsh Language Measure (2011) created a Language Commissioner.',
  },
  {
    id: 'scots-gaelic-7',
    name: 'Scottish Gaelic',
    autonym: 'Gàidhlig',
    glottocode: 'scot1245',
    egidsLevel: '7',
    egidsLabel: 'Shifting',
    speakerCount: 60000,
    region: 'Europe',
    country: 'United Kingdom',
    coordinates: [57.0, -5.0],
    family: 'Indo-European — Celtic',
    characteristics: ['VSO word order', 'Initial consonant mutation', 'No grammatical gender', 'Vowel length contrast'],
    summary:
      'Scottish Gaelic is a Celtic language of the Scottish Highlands and Islands, spoken by about 60,000 people. While Gaelic-medium education has grown, the traditional Gaelic-speaking communities of the Western Isles are experiencing a shift to English among younger generations.',
    reasonsForDecline: [
      { category: 'Colonial Policy', description: 'The Statutes of Iona (1609) and the Highland Clearances (18th–19th centuries) displaced Gaelic-speaking communities and marginalized the language.' },
      { category: 'Global Dominance', description: 'English dominates education, employment, and media in Scotland, creating pressure for Gaelic speakers to shift.' },
    ],
    revitalizationEfforts: 'Gaelic is recognized under the Gaelic Language Act (2005); Gaelic-medium education is growing; BBC Alba broadcasts in Gaelic; Bòrd na Gàidhlig promotes the language.',
  },
  {
    id: 'occitan-7',
    name: 'Occitan',
    autonym: 'Occitan',
    glottocode: 'occi1239',
    egidsLevel: '7',
    egidsLabel: 'Shifting',
    speakerCount: 200000,
    region: 'Europe',
    country: 'France',
    coordinates: [44.0, 2.0],
    family: 'Indo-European — Romance',
    characteristics: ['VSO word order', 'No grammatical gender', 'Vowel length contrast', 'Small phoneme inventory'],
    summary:
      'Occitan is a Romance language of southern France, historically spoken across a vast region from the Atlantic to the Alps. About 200,000 daily speakers remain, mostly elderly, as French has replaced Occitan in nearly all domains of public life.',
    reasonsForDecline: [
      { category: 'Colonial Policy', description: 'French government policy from the Revolution onward suppressed regional languages in schools; the Abbé Grégoire Report (1794) branded them "patois."' },
      { category: 'Global Dominance', description: 'French dominates education, media, and employment throughout France, leaving Occitan with no public domain.' },
    ],
    revitalizationEfforts: 'Occitan is taught in some schools (calandretas); the Institut d\'Estudis Occitans standardizes and promotes the language; cultural organizations produce media and literature.',
  },
  {
    id: 'sardinian-7',
    name: 'Sardinian',
    autonym: 'Sardu',
    glottocode: 'sard1257',
    egidsLevel: '7',
    egidsLabel: 'Shifting',
    speakerCount: 1000000,
    region: 'Europe',
    country: 'Italy',
    coordinates: [40.0, 9.0],
    family: 'Indo-European — Romance',
    characteristics: ['VSO word order', 'No grammatical gender', 'Vowel length contrast', 'Small phoneme inventory'],
    summary:
      'Sardinian is a Romance language of the island of Sardinia, spoken by about 1 million people. While still used by older generations, younger Sardinians increasingly shift to Italian, particularly in urban areas.',
    reasonsForDecline: [
      { category: 'Global Dominance', description: 'Italian dominates education, media, and employment in Sardinia, creating pressure for younger speakers to shift.' },
      { category: 'Urbanization', description: 'Migration from rural communities to cities like Cagliari places Sardinian speakers in Italian-dominant environments.' },
    ],
    revitalizationEfforts: 'Sardinian is recognized under Italy\'s Law 482 (1999) as a protected minority language; regional language programs support teaching in schools and media production.',
  },
  {
    id: 'catalan-7',
    name: 'Catalan',
    autonym: 'Català',
    glottocode: 'cata1256',
    egidsLevel: '7',
    egidsLabel: 'Shifting',
    speakerCount: 9000000,
    region: 'Europe',
    country: 'Spain',
    coordinates: [41.5, 1.5],
    family: 'Indo-European — Romance',
    characteristics: ['VSO word order', 'No grammatical gender', 'Vowel length contrast', 'Small phoneme inventory'],
    summary:
      'Catalan is a Romance language of Catalonia, Valencia, the Balearic Islands, and parts of southern France and Sardinia, with about 9 million speakers. While it is one of the most robust regional languages in Europe, Spanish dominance and political tensions have created pressure in some domains.',
    reasonsForDecline: [
      { category: 'Forced Assimilation', description: 'The Franco dictatorship (1939–1975) banned Catalan from public life, education, and media, severely disrupting transmission.' },
      { category: 'Global Dominance', description: 'Spanish dominates national media, employment, and inter-regional communication, creating pressure in bilingual contexts.' },
    ],
    revitalizationEfforts: 'Catalan is co-official in Catalonia, Valencia, and the Balearics; Catalan-medium education is standard; TV3 and other media broadcast in Catalan; the Institut d\'Estudis Catalans standardizes the language.',
  },
  {
    id: 'basque-7',
    name: 'Basque',
    autonym: 'Euskara',
    glottocode: 'basq1248',
    egidsLevel: '7',
    egidsLabel: 'Shifting',
    speakerCount: 750000,
    region: 'Europe',
    country: 'Spain',
    coordinates: [43.0, -2.5],
    family: 'Language Isolate',
    characteristics: ['Language Isolate', 'Agglutinative', 'Ergative alignment', 'No grammatical gender'],
    summary:
      'Basque (Euskara) is a language isolate of the Basque Country in northern Spain and southwestern France, spoken by about 750,000 people. While it has official status and is taught in schools, the proportion of young people who learn it as a first language in the home remains limited.',
    reasonsForDecline: [
      { category: 'Forced Assimilation', description: 'The Franco dictatorship suppressed Basque in public life; the language was banned from administration, education, and media.' },
      { category: 'Global Dominance', description: 'Spanish and French dominate national media, employment, and inter-regional communication, creating pressure in bilingual contexts.' },
    ],
    revitalizationEfforts: 'Basque is co-official in the Basque Country and Navarre; ikastolak (Basque-medium schools) educate about 90% of students; EITB broadcasts in Basque; the Euskaltzaindia regulates the language.',
  },
  {
    id: 'frisian-7',
    name: 'Frisian',
    autonym: 'Frysk',
    glottocode: 'frie1238',
    egidsLevel: '7',
    egidsLabel: 'Shifting',
    speakerCount: 450000,
    region: 'Europe',
    country: 'Netherlands',
    coordinates: [53.2, 5.8],
    family: 'Indo-European — Germanic',
    characteristics: ['VSO word order', 'No grammatical gender', 'Vowel length contrast', 'Small phoneme inventory'],
    summary:
      'Frisian (West Frisian) is a Germanic language of the province of Friesland in the Netherlands, spoken by about 450,000 people. While it has official status and is taught in schools, Dutch dominance in media and employment has caused a gradual shift among younger generations.',
    reasonsForDecline: [
      { category: 'Global Dominance', description: 'Dutch dominates national media, higher education, and employment, creating pressure for younger Frisians to shift.' },
      { category: 'Urbanization', description: 'Migration from Frisian villages to Dutch cities and the influx of non-Frisian speakers into Friesland reduce daily language use.' },
    ],
    revitalizationEfforts: 'Frisian is co-official in Friesland; it is a mandatory subject in primary and secondary schools; the Fryske Akademy researches and promotes the language.',
  },
];

const GENERATED = generateLanguages();

const curatedNames = new Set(CURATED_LANGUAGES.map((l) => l.name));

export const LANGUAGES: LanguageData[] = [
  ...CURATED_LANGUAGES,
  ...GENERATED.filter((l) => !curatedNames.has(l.name)),
];
