import type { LanguageData } from './types';

const CURATED_LANGUAGES: LanguageData[] = [
  {
    id: 'ainu',
    name: 'Ainu',
    autonym: 'アイヌ・イタㇰ',
    glottocode: 'ainu1240',
    wikipedia: "https://en.wikipedia.org/wiki/Ainu_language",
    egidsLevel: '8b',
    egidsLabel: 'Nearly Extinct',
    speakerCount: 2,
    region: 'Asia',
    country: 'Japan',
    coordinates: [42.56, 141.12],
    family: 'Language Isolate',
    characteristics: ['Polysynthetic', 'Incorporating nouns', 'Vowel harmony', 'No grammatical gender'],
    summary:
      "Ainu (here Hokkaido Ainu) is the language of the Ainu people of northern Japan. By 2008 only two elderly native speakers remained, and it now survives mainly as a heritage language with some semi-speakers.",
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
    wikipedia: "https://en.wikipedia.org/wiki/Livonian_language",
    egidsLevel: '9',
    egidsLabel: 'Dormant',
    speakerCount: 0,
    region: 'Europe',
    country: 'Latvia',
    coordinates: [57.5, 22.0],
    family: 'Uralic — Finnic',
    characteristics: ['Stød-like creaky tone', 'Agglutinative', 'Lack of grammatical gender'],
    summary:
      "Livonian is a Finnic language of the Livonian Coast in Latvia. Its last known native speaker of the older generation died in 2013. Revival is under way, and a child born in 2020 is reported to be a native speaker.",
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
    glottocode: 'nava1243',
    wikipedia: "https://en.wikipedia.org/wiki/Navajo_language",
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
    wikipedia: "https://en.wikipedia.org/wiki/Yuchi_language",
    egidsLevel: '9',
    egidsLabel: 'Dormant',
    speakerCount: 0,
    speakerSource: "Wikipedia: last fluent elder died in 2021",
    region: 'Americas',
    country: 'United States',
    coordinates: [36.2, -96.0],
    family: 'Language Isolate',
    characteristics: ['Language Isolate', 'Polysynthetic', 'Gendered speech registers'],
    summary:
      "Yuchi is a language isolate once spoken in what is now the southeastern United States and now associated with Oklahoma. Maxine Wildcat Barnett, the last tribal elder to speak it fluently, died in 2021.",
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
      "The Yuchi Language Project opened the Yuchi Immersion School in 2018, where English is not spoken.",
  },
  {
    id: 'gwichin',
    name: "Gwich'in",
    autonym: 'Dinjii Zhuh Kʼąą',
    glottocode: 'gwic1235',
    wikipedia: "https://en.wikipedia.org/wiki/Gwich%CA%BCin_language",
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
    wikipedia: "https://en.wikipedia.org/wiki/Etruscan_language",
    egidsLevel: '10',
    egidsLabel: 'Extinct',
    speakerCount: 0,
    region: 'Europe',
    country: 'Italy',
    coordinates: [42.8, 11.5],
    family: 'Tyrsenian',
    characteristics: ['Language Isolate (family)', 'Agglutinative', 'Right-to-left script'],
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
    glottocode: 'buru1303',
    wikipedia: "https://en.wikipedia.org/wiki/Buru_language",
    egidsLevel: '7',
    egidsLabel: 'Shifting',
    speakerCount: 45000,
    speakerSource: "Wikipedia: about 45,000 (1991)",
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
    glottocode: 'taus1253',
    wikipedia: "https://en.wikipedia.org/wiki/Taushiro_language",
    egidsLevel: '8b',
    egidsLabel: 'Nearly Extinct',
    speakerCount: 1,
    region: 'Americas',
    country: 'Peru',
    coordinates: [-3.0, -75.5],
    family: 'Language Isolate',
    characteristics: ['Language Isolate', 'Small phoneme inventory'],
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
    glottocode: 'manx1243',
    wikipedia: "https://en.wikipedia.org/wiki/Manx_language",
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
      "Manx is taught in island schools, has a Manx-medium primary school (Bunscoill Ghaelgagh) and is used in Tynwald ceremonies. In 2021 about 2,000 people had some second-language conversational ability.",
  },
  {
    id: 'cornish',
    name: 'Cornish',
    autonym: 'Kernewek',
    glottocode: 'corn1251',
    wikipedia: "https://en.wikipedia.org/wiki/Cornish_language",
    egidsLevel: '8b',
    egidsLabel: 'Nearly Extinct',
    speakerCount: 563,
    speakerSource: "Wikipedia: 2021 census, 563 speakers",
    region: 'Europe',
    country: 'United Kingdom',
    coordinates: [50.3, -5.1],
    family: 'Indo-European — Brythonic',
    characteristics: ['Initial consonant mutation', 'Brythonic phonology', 'No infinitive'],
    summary:
      "Cornish is a Brittonic Celtic language of Cornwall. It died out as a community language by the end of the 18th century. A revival began in the early 20th century, and UNESCO reclassified it as critically endangered in 2010.",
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
    wikipedia: "https://en.wikipedia.org/wiki/Hawaiian_language",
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
    id: 'yami',
    name: 'Yami',
    autonym: 'Syamiru',
    glottocode: 'yami1254',
    wikipedia: "https://en.wikipedia.org/wiki/Yami_language",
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
    glottocode: 'inar1241',
    wikipedia: "https://en.wikipedia.org/wiki/Inari_S%C3%A1mi_language",
    egidsLevel: '8a',
    egidsLabel: 'Moribund',
    speakerCount: 400,
    speakerSource: "Wikipedia: about 400 (2018)",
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
    glottocode: 'nuuc1236',
    wikipedia: "https://en.wikipedia.org/wiki/Nuu-chah-nulth_language",
    egidsLevel: '8a',
    egidsLabel: 'Moribund',
    speakerCount: 665,
    speakerSource: "Wikipedia: 2021 Canadian census, 665 able to converse",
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
    glottocode: 'nama1264',
    wikipedia: "https://en.wikipedia.org/wiki/Khoekhoe_language",
    egidsLevel: '8a',
    egidsLabel: 'Moribund',
    speakerCount: 167000,
    speakerSource: "Wikipedia: around 167,000",
    region: 'Africa',
    country: 'Namibia',
    coordinates: [-24.5, 18.0],
    family: 'Khoe-Kwadi',
    characteristics: ['Click consonants', 'Tone system', 'Gendered noun classes', 'Agglutinative'],
    summary:
      "Khoekhoe (Nama/Damara) is a click language of southern Africa, spoken especially in Namibia. It has a sizable speaker community, but it is considered endangered.",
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
    glottocode: 'nngg1234',
    wikipedia: "https://en.wikipedia.org/wiki/N%C7%81ng_language",
    egidsLevel: '8b',
    egidsLabel: 'Nearly Extinct',
    speakerCount: 1,
    region: 'Africa',
    country: 'South Africa',
    coordinates: [-28.0, 22.0],
    family: 'Tuu — ǃKwi',
    characteristics: ['Click consonants (4 types)', 'Tone system', 'Language Isolate family', 'Complex phonology'],
    summary:
      "N|uu (Nǁng) is a Tuu language of South Africa, displaced mainly by Afrikaans and Nama. As of October 2025, all but one of the remaining fluent speakers of the N|uu dialect had died.",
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
      "Katrina Esau, the last native speaker, has been teaching the language since 2002.",
  },
  {
    id: 'yagua',
    name: 'Yagua',
    autonym: 'Nijyamïï',
    glottocode: 'yagu1244',
    wikipedia: "https://en.wikipedia.org/wiki/Yagua_language",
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
    glottocode: 'udmu1245',
    wikipedia: "https://en.wikipedia.org/wiki/Udmurt_language",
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
    id: 'piraha',
    name: 'Pirahã',
    autonym: 'Xapaitíiso',
    glottocode: 'pira1253',
    wikipedia: "https://en.wikipedia.org/wiki/Pirah%C3%A3_language",
    egidsLevel: '6b',
    egidsLabel: 'Threatened',
    speakerCount: 380,
    speakerSource: "Wikipedia: estimated 250 to 380",
    region: 'Americas',
    country: 'Brazil',
    coordinates: [-7.0, -62.0],
    family: 'Mura — Pirahã',
    characteristics: ['Polysynthetic', 'No recursion (claimed)', 'Tone system', 'No numerals'],
    summary:
      "Pirahã is the only surviving dialect of the Mura language, spoken along the Maici River in Amazonas, Brazil. Its use is vigorous and most of the community is monolingual, although the speaker population is very small.",
    reasonsForDecline: [],
    
  },
  {
    id: 'coos',
    name: 'Hanis',
    autonym: 'Hanis',
    glottocode: 'coos1249',
    wikipedia: "https://en.wikipedia.org/wiki/Hanis_language",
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
    glottocode: 'unse1236',
    wikipedia: "https://en.wikipedia.org/wiki/Unserdeutsch",
    egidsLevel: '8a',
    egidsLabel: 'Moribund',
    speakerCount: 110,
    speakerSource: "Wikipedia: about 100 in Australia and 10 in Papua New Guinea (2014–2017)",
    region: 'Oceania',
    country: 'Papua New Guinea',
    coordinates: [-5.5, 150.0],
    family: 'Creole — German-based',
    characteristics: ['Creole', 'German lexicon', 'SVO word order', 'Simplified morphology'],
    summary:
      "Unserdeutsch (Rabaul Creole German) is a German-based creole that emerged among mixed-race children at a Catholic orphanage and school in Vunapope, Papua New Guinea. Most speakers and their families moved to Australia after 1975.",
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
    glottocode: 'dyir1250',
    wikipedia: "https://en.wikipedia.org/wiki/Dyirbal_language",
    egidsLevel: '7',
    egidsLabel: 'Shifting',
    speakerCount: 24,
    speakerSource: "Wikipedia: 2021 Australian census, 24 speakers",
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
    glottocode: 'warl1254',
    wikipedia: "https://en.wikipedia.org/wiki/Warlpiri_language",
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
    glottocode: 'kawa1283',
    wikipedia: "https://en.wikipedia.org/wiki/Kawaiisu_language",
    egidsLevel: '8b',
    egidsLabel: 'Nearly Extinct',
    speakerCount: 1,
    region: 'Americas',
    country: 'United States',
    coordinates: [35.4, -118.0],
    family: 'Uto-Aztecan — Numic',
    characteristics: ['Agglutinative', 'No grammatical gender', 'Small phoneme inventory'],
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
    glottocode: 'wels1246',
    wikipedia: "https://en.wikipedia.org/wiki/Welsh_Romani_language",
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
    glottocode: 'skol1241',
    wikipedia: "https://en.wikipedia.org/wiki/Skolt_S%C3%A1mi",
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
    glottocode: 'bats1242',
    wikipedia: "https://en.wikipedia.org/wiki/Bats_language",
    egidsLevel: '8a',
    egidsLabel: 'Moribund',
    speakerCount: 500,
    region: 'Asia',
    country: 'Georgia',
    coordinates: [42.4, 44.6],
    family: 'Nakh-Dagestanian — Nakh',
    characteristics: ['Ergative alignment', 'Complex consonant clusters', 'Agglutinative'],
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
    glottocode: 'kash1280',
    wikipedia: "https://en.wikipedia.org/wiki/Kashaya_language",
    egidsLevel: '8b',
    egidsLabel: 'Nearly Extinct',
    speakerCount: 12,
    speakerSource: "Wikipedia: around a dozen (2021)",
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
    glottocode: 'wamp1249',
    wikipedia: "https://en.wikipedia.org/wiki/Massachusett_dialects",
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
    glottocode: 'bara1380',
    wikipedia: "https://en.wikipedia.org/wiki/Barasana-Eduria_language",
    egidsLevel: '7',
    egidsLabel: 'Shifting',
    speakerCount: 1800,
    region: 'Americas',
    country: 'Colombia',
    coordinates: [-0.5, -70.5],
    family: 'Tucanoan',
    characteristics: ['Tone system', 'Agglutinative', 'Exogamous language groups'],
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
    glottocode: 'kusu1250',
    wikipedia: "https://en.wikipedia.org/wiki/Kusunda_language",
    egidsLevel: '8b',
    egidsLabel: 'Nearly Extinct',
    speakerCount: 1,
    speakerSource: "Wikipedia: one fluent speaker (2023)",
    region: 'Asia',
    country: 'Nepal',
    coordinates: [28.0, 84.5],
    family: 'Language Isolate',
    characteristics: ['Language Isolate', 'Unique pronouns', 'No grammatical gender'],
    summary:
      "Kusunda is a language isolate of western and central Nepal. As of 2023 it had a single fluent speaker, Kamala Sen-Khatri, although efforts are under way to keep it alive.",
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
    glottocode: 'xiri1242',
    wikipedia: "https://en.wikipedia.org/wiki/Khoemana",
    egidsLevel: '8b',
    egidsLabel: 'Nearly Extinct',
    speakerCount: 2,
    region: 'Africa',
    country: 'South Africa',
    coordinates: [-32.0, 18.5],
    family: 'Khoe-Kwadi',
    characteristics: ['Click consonants', 'Tone system', 'Agglutinative', 'No grammatical gender'],
    summary:
      "Xiri (Griqua) is one of the names of ǃOra (Khoemana), a moribund Khoe language of South Africa. Reports of speaker numbers are contradictory; a 2009 report estimated fewer than 30.",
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
    id: 'gagauz',
    name: 'Gagauz',
    autonym: 'Gagauzça',
    glottocode: 'gaga1249',
    wikipedia: "https://en.wikipedia.org/wiki/Gagauz_language",
    egidsLevel: '6b',
    egidsLabel: 'Threatened',
    speakerCount: 150000,
    region: 'Europe',
    country: 'Moldova',
    coordinates: [46.2, 28.6],
    family: 'Turkic',
    characteristics: ['Vowel harmony', 'Agglutinative', 'No grammatical gender', 'SOV word order'],
    summary:
      "Gagauz is a Turkic language spoken mainly in the Gagauz Autonomous Region of Moldova. Russian dominates schooling and official publications.",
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
      "Gagauz is official in the autonomous region, but schools teach almost everything in Russian, with Gagauz as a class for a few hours a week.",
  },
  {
    id: 'eyak',
    name: 'Eyak',
    autonym: 'I·yaq',
    glottocode: 'eyak1241',
    wikipedia: "https://en.wikipedia.org/wiki/Eyak_language",
    egidsLevel: '10',
    egidsLabel: 'Extinct',
    speakerCount: 0,
    region: 'Americas',
    country: 'United States',
    coordinates: [60.2, -145.0],
    family: 'Na-Dené',
    characteristics: ['Polysynthetic', 'Classifier verb stems'],
    summary:
      "Eyak was a Na-Dené language of south-central Alaska, near the mouth of the Copper River. Its last native speaker, Marie Smith Jones, died in 2008. A revival is under way.",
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
      "Linguist Michael Krauss produced a dictionary and archive. The Eyak Language Project offers immersion workshops, an online dictionary with audio and e-learning lessons.",
  },
  {
    id: 'ubykh',
    name: 'Ubykh',
    autonym: 'Tʷaχəbza',
    glottocode: 'ubyk1235',
    wikipedia: "https://en.wikipedia.org/wiki/Ubykh_language",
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
    glottocode: 'beot1247',
    wikipedia: "https://en.wikipedia.org/wiki/Beothuk_language",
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
    wikipedia: "https://en.wikipedia.org/wiki/Old_Prussian_language",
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
      "Scholars began reconstructing Old Prussian in the 1980s. A revival movement has followed, with some families reported in 2021 to use it as a first language.",
  },
  {
    id: 'polabian',
    name: 'Polabian',
    autonym: 'Połobske',
    glottocode: 'pola1255',
    wikipedia: "https://en.wikipedia.org/wiki/Polabian_language",
    egidsLevel: '10',
    egidsLabel: 'Extinct',
    speakerCount: 0,
    region: 'Europe',
    country: 'Germany',
    coordinates: [53.5, 11.5],
    family: 'Indo-European — West Slavic',
    characteristics: ['Agglutinative', 'Vowel length contrast', 'No grammatical gender', 'Small phoneme inventory'],
    summary:
      "Polabian was a West Slavic language spoken around the Elbe River in what is now northeastern Germany. Its last native speaker died in 1756, after centuries of Germanization.",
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
    glottocode: 'hitt1242',
    wikipedia: "https://en.wikipedia.org/wiki/Hittite_language",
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
    glottocode: 'tokh1243',
    wikipedia: "https://en.wikipedia.org/wiki/Tocharian_languages",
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
    glottocode: 'crim1255',
    wikipedia: "https://en.wikipedia.org/wiki/Crimean_Gothic",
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
    glottocode: 'akab1248',
    wikipedia: "https://en.wikipedia.org/wiki/Akabo_dialect",
    egidsLevel: '10',
    egidsLabel: 'Extinct',
    speakerCount: 0,
    region: 'Asia',
    country: 'India',
    coordinates: [12.0, 92.8],
    family: 'Great Andamanese',
    characteristics: ['Language Isolate family', 'Agglutinative', 'No grammatical gender', 'Small phoneme inventory'],
    summary:
      "Bo (Aka-Bo) was a Great Andamanese variety of North Andaman Island, mutually intelligible with Aka-Jeru. Its last fluent speaker, Boa Sr, died in 2010.",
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
    glottocode: 'timu1245',
    wikipedia: "https://en.wikipedia.org/wiki/Timucua_language",
    egidsLevel: '10',
    egidsLabel: 'Extinct',
    speakerCount: 0,
    region: 'Americas',
    country: 'United States',
    coordinates: [29.5, -81.5],
    family: 'Language Isolate',
    characteristics: ['Language Isolate', 'Agglutinative', 'No grammatical gender', 'Small phoneme inventory'],
    summary:
      "Timucua was the language of the Timucua people of northern Florida and southern Georgia. It is known largely from 17th-century Spanish missionary texts and became extinct in the 18th century.",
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
    glottocode: 'yama1264',
    wikipedia: "https://en.wikipedia.org/wiki/Yahgan_language",
    egidsLevel: '9',
    egidsLabel: 'Dormant',
    speakerCount: 0,
    region: 'Americas',
    country: 'Chile',
    coordinates: [-54.9, -68.0],
    family: 'Language Isolate',
    characteristics: ['Language Isolate', 'Complex consonant clusters', 'No grammatical gender'],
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
    glottocode: 'unam1242',
    wikipedia: "https://en.wikipedia.org/wiki/Delaware_languages",
    egidsLevel: '9',
    egidsLabel: 'Dormant',
    speakerCount: 0,
    region: 'Americas',
    country: 'United States',
    coordinates: [40.5, -75.0],
    family: 'Algonquian',
    characteristics: ['Polysynthetic', 'Agglutinative', 'No grammatical gender', 'No tone'],
    summary:
      "Lenape (Delaware) comprises two related languages, Unami and Munsee. Unami, this entry, has no first-language speakers left but is spoken fluently by some who learned it.",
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
    glottocode: 'tuni1252',
    wikipedia: "https://en.wikipedia.org/wiki/Tunica_language",
    egidsLevel: '9',
    egidsLabel: 'Dormant',
    speakerCount: 0,
    region: 'Americas',
    country: 'United States',
    coordinates: [31.0, -91.5],
    family: 'Language Isolate',
    characteristics: ['Language Isolate', 'Polysynthetic', 'Small phoneme inventory'],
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
      "The Tunica-Biloxi Tribe and Tulane University have run a revitalization project since 2010. There were an estimated 60 second-language speakers in 2023.",
  },
  {
    id: 'miami',
    name: 'Miami',
    autonym: 'Myaamia',
    glottocode: 'miam1252',
    wikipedia: "https://en.wikipedia.org/wiki/Miami%E2%80%93Illinois_language",
    egidsLevel: '9',
    egidsLabel: 'Dormant',
    speakerCount: 0,
    region: 'Americas',
    country: 'United States',
    coordinates: [41.0, -86.0],
    family: 'Algonquian',
    characteristics: ['Polysynthetic', 'Agglutinative', 'No tone'],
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
    glottocode: 'kaur1267',
    wikipedia: "https://en.wikipedia.org/wiki/Kaurna_language",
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
    glottocode: 'mohe1244',
    wikipedia: "https://en.wikipedia.org/wiki/Narragansett_language",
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
      "The Narragansett Indian Tribe has begun revival efforts with new teaching programs. Roger Williams’ 1643 book is an early record of the language.",
  },
  {
    id: 'barngarla',
    name: 'Barngarla',
    autonym: 'Barngarla',
    glottocode: 'bang1339',
    wikipedia: "https://en.wikipedia.org/wiki/Barngarla_language",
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
    glottocode: 'arik1262',
    wikipedia: "https://en.wikipedia.org/wiki/Arikara_language",
    egidsLevel: '9',
    egidsLabel: 'Dormant',
    speakerCount: 0,
    region: 'Americas',
    country: 'United States',
    coordinates: [47.5, -101.5],
    family: 'Caddoan',
    characteristics: ['Polysynthetic', 'Agglutinative', 'No grammatical gender', 'No tone'],
    summary:
      "Arikara (Sáhniš) is a Caddoan language of the Arikara people of Fort Berthold Reservation, North Dakota. One of the last fluent speakers, Maude Starr, died in 2010; revitalization continues.",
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
    glottocode: 'nant1249',
    wikipedia: "https://en.wikipedia.org/wiki/Nanticoke_language",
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
      "The Nanticoke Indian Association and linguists are working to revive the language; a revitalization book was published in 2023.",
  },
  {
    id: 'catawba',
    name: 'Catawba',
    autonym: 'Iswa',
    glottocode: 'cata1286',
    wikipedia: "https://en.wikipedia.org/wiki/Catawba_language",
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
      "The Catawba people are working to revitalize the language, including through an alphabet and app from the Catawba Language Project.",
  },
  {
    id: 'sami-ak',
    name: 'Akkala Sámi',
    autonym: 'Ču´ktsuõmi',
    glottocode: 'akka1237',
    wikipedia: "https://en.wikipedia.org/wiki/Akkala_S%C3%A1mi",
    egidsLevel: '9',
    egidsLabel: 'Dormant',
    speakerCount: 0,
    region: 'Europe',
    country: 'Russia',
    coordinates: [67.5, 31.0],
    family: 'Uralic — Sámi',
    characteristics: ['Consonant gradation', 'Agglutinative', 'No grammatical gender', 'Vowel length contrast'],
    summary:
      "Akkala Sámi was a Sámi language of the inland Kola Peninsula in Russia. The last fluent native speaker, Maria Sergina, died in 2003, and UNESCO listed the language as extinct in 2010.",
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
    glottocode: 'patw1250',
    wikipedia: "https://en.wikipedia.org/wiki/Patwin_language",
    egidsLevel: '8b',
    egidsLabel: 'Nearly Extinct',
    speakerCount: 1,
    region: 'Americas',
    country: 'United States',
    coordinates: [38.8, -122.0],
    family: 'Wintuan',
    characteristics: ['Agglutinative', 'No grammatical gender', 'Small phoneme inventory', 'Vowel length contrast'],
    summary:
      "Patwin is a Wintuan language of northern California. One first-language speaker was documented as of 2021.",
    reasonsForDecline: [
      { category: 'Colonial Policy', description: 'The California Gold Rush and subsequent state-sanctioned violence against Indigenous peoples devastated Patwín communities in the mid-19th century.' },
      { category: 'Forced Assimilation', description: 'English-only boarding schools and the destruction of traditional village life eliminated Patwín as a home language within two generations.' },
    ],
    revitalizationEfforts:
      "Patwin language classes have been taught at the Yocha Dehe Wintun Nation tribal school, and its cultural center holds a Patwin research collection.",
  },
  {
    id: 'sarsi',
    name: 'Tsuut\'ina',
    autonym: 'Tsuut\'ina',
    glottocode: 'sars1236',
    wikipedia: "https://en.wikipedia.org/wiki/Tsuut%CA%BCina_language",
    egidsLevel: '8a',
    egidsLabel: 'Moribund',
    speakerCount: 150,
    speakerSource: "Wikipedia: 2016 Canadian census, 150 speakers",
    region: 'Americas',
    country: 'Canada',
    coordinates: [51.0, -114.0],
    family: 'Na-Dené',
    characteristics: ['Polysynthetic', 'Tone system'],
    summary:
      "Tsuut'ina (Sarsi) is an Athabaskan language of the Tsuut'ina Nation near Calgary, Alberta. It is critically endangered: the 2016 census counted 150 speakers, 80 of them with it as mother tongue.",
    reasonsForDecline: [
      { category: 'Forced Assimilation', description: 'Canadian residential schools punished Tsuut\'ina children for speaking their language, breaking intergenerational transmission for multiple generations.' },
      { category: 'Urbanization', description: 'Proximity to Calgary drew younger Tsuut\'ina into English-dominant urban life, leaving the language without a daily domain.' },
    ],
    revitalizationEfforts:
      "The Tsuut'ina Gunaha Institute works to create new fluent speakers, including full K–4 immersion schooling on the Nation.",
  },
  {
    id: 'yurok',
    name: 'Yurok',
    autonym: 'Puliklah',
    glottocode: 'yuro1248',
    wikipedia: "https://en.wikipedia.org/wiki/Yurok_language",
    egidsLevel: '9',
    egidsLabel: 'Dormant',
    speakerCount: 0,
    speakerSource: "Wikipedia: last native speaker died 2013 (second-language speakers not counted)",
    region: 'Americas',
    country: 'United States',
    coordinates: [41.4, -124.0],
    family: 'Algic',
    characteristics: ['Polysynthetic', 'Vowel length contrast', 'No grammatical gender', 'Agglutinative'],
    summary:
      "Yurok is an Algic language of the Yurok people of northwestern California. The last known native speaker, Archie Thompson, died in 2013. A strong revival has produced second-language speakers.",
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
    wikipedia: "https://en.wikipedia.org/wiki/%C7%83Kung_languages",
    egidsLevel: '8b',
    egidsLabel: 'Nearly Extinct',
    speakerCount: 4,
    region: 'Africa',
    country: 'Namibia',
    coordinates: [-19.5, 21.0],
    family: 'Kx\'a',
    characteristics: ['Click consonants', 'Tone system', 'No grammatical gender', 'Small phoneme inventory'],
    summary:
      "K'ung-Ekoka refers to a variety of the ǃKung (Ju) dialect continuum of Namibia, Botswana and Angola. ǃKung as a whole has roughly 15,000 speakers; the figure for this variety is not confirmed.",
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
    glottocode: 'orow1243',
    wikipedia: "https://en.wikipedia.org/wiki/Oro_Win_language",
    egidsLevel: '8b',
    egidsLabel: 'Nearly Extinct',
    speakerCount: 12,
    speakerSource: "Wikipedia: 12 speakers reported (2015)",
    region: 'Americas',
    country: 'Brazil',
    coordinates: [-11.3, -65.5],
    family: 'Chapacuran',
    characteristics: ['Agglutinative', 'No grammatical gender', 'Small phoneme inventory'],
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
    glottocode: 'pawn1254',
    wikipedia: "https://en.wikipedia.org/wiki/Pawnee_language",
    egidsLevel: '8b',
    egidsLabel: 'Nearly Extinct',
    speakerCount: 6,
    region: 'Americas',
    country: 'United States',
    coordinates: [41.0, -97.5],
    family: 'Caddoan',
    characteristics: ['Polysynthetic', 'Agglutinative', 'No grammatical gender', 'No tone'],
    summary:
      "Pawnee is a Caddoan language of the Pawnee people of Oklahoma. Fewer than 10 native speakers remained as of 2007, and the Skiri dialect became extinct in 2001.",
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
    glottocode: 'sire1246',
    wikipedia: "https://en.wikipedia.org/wiki/Sirenik_language",
    egidsLevel: '9',
    egidsLabel: 'Dormant',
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
    glottocode: 'chem1251',
    wikipedia: "https://en.wikipedia.org/wiki/Colorado_River_Numic_language",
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
    glottocode: 'turk1303',
    wikipedia: "https://en.wikipedia.org/wiki/Khalaj_language",
    egidsLevel: '6b',
    egidsLabel: 'Threatened',
    speakerCount: 20000,
    speakerSource: 'ELCat: 20,000 (data from the 1970s)',
    region: 'Asia',
    country: 'Iran',
    coordinates: [34.8, 49.0],
    family: 'Turkic',
    characteristics: ['Vowel harmony', 'Agglutinative', 'SOV word order', 'No grammatical gender'],
    summary:
      'Khalaj is a unique Turkic language spoken in central Iran, notable for preserving features not found in any other Turkic language.',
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
    glottocode: 'ward1246',
    wikipedia: "https://en.wikipedia.org/wiki/Wardaman_language",
    egidsLevel: '8b',
    egidsLabel: 'Nearly Extinct',
    speakerCount: 4,
    region: 'Oceania',
    country: 'Australia',
    coordinates: [-15.5, 131.0],
    family: 'Australian — non-Pama-Nyungan',
    characteristics: ['Polysynthetic', 'Ergative alignment', 'Small phoneme inventory'],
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
    glottocode: 'ngal1293',
    wikipedia: "https://en.wikipedia.org/wiki/Ngalakgan_language",
    egidsLevel: '8b',
    egidsLabel: 'Nearly Extinct',
    speakerCount: 2,
    speakerSource: "Wikipedia: two partial speakers (2018)",
    region: 'Oceania',
    country: 'Australia',
    coordinates: [-14.0, 134.5],
    family: 'Australian — non-Pama-Nyungan',
    characteristics: ['Polysynthetic', 'Ergative alignment', 'No grammatical gender', 'Small phoneme inventory'],
    summary:
      "Ngalakan is an Aboriginal language of the Northern Territory that children have not fully acquired since the 1930s. Only two partial speakers remained as of 2018.",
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
    glottocode: 'wapp1239',
    wikipedia: "https://en.wikipedia.org/wiki/Wappo_language",
    egidsLevel: '9',
    egidsLabel: 'Dormant',
    speakerCount: 0,
    speakerSource: "Wikipedia: last fluent speaker died 1990",
    region: 'Americas',
    country: 'United States',
    coordinates: [38.5, -122.5],
    family: 'Language Isolate',
    characteristics: ['Language Isolate', 'Agglutinative', 'Small phoneme inventory'],
    summary:
      "Wappo was spoken in the Alexander Valley north of San Francisco. The last fluent speaker, Laura Fish Somersal, died in 1990; there are some revival efforts.",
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
    glottocode: 'sakh1245',
    wikipedia: "https://en.wikipedia.org/wiki/Sakhalin_Ainu_language",
    egidsLevel: '9',
    egidsLabel: 'Dormant',
    speakerCount: 0,
    speakerSource: "Wikipedia: extinct since 1994",
    region: 'Asia',
    country: 'Japan',
    coordinates: [46.5, 142.0],
    family: 'Language Isolate',
    characteristics: ['Language Isolate', 'Agglutinative', 'No grammatical gender', 'Small phoneme inventory'],
    summary:
      "Sakhalin Ainu was the Ainu language, or group of languages, of Sakhalin Island. It became extinct in 1994 with the death of Tahkonanna in Japan.",
    reasonsForDecline: [
      { category: 'Colonial Policy', description: 'Japanese colonization of Hokkaido and Sakhalin from the 19th century onward imposed Japanese as the sole language of education and government.' },
      { category: 'Forced Assimilation', description: 'The Former Aborigines Protection Act (1899) forced Ainu into Japanese-language schooling and agriculture, eliminating language transmission.' },
    ],
    revitalizationEfforts:
      "Recorded narratives, including those collected by Piłsudski, document the language.",
  },
  {
    id: 'gagauz-8b',
    name: 'Tofa',
    autonym: 'Tofa',
    glottocode: 'kara1462',
    wikipedia: "https://en.wikipedia.org/wiki/Tofa_language",
    egidsLevel: '8b',
    egidsLabel: 'Nearly Extinct',
    speakerCount: 40,
    speakerSource: "Wikipedia: estimates range from fewer than 40 to 67",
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
    id: 'diamond',
    name: 'Homshetsi',
    autonym: 'Հոմշեցի',
    glottocode: 'degi1238',
    wikipedia: "https://en.wikipedia.org/wiki/Homshetsi_dialect",
    egidsLevel: '8b',
    egidsLabel: 'Nearly Extinct',
    speakerCount: 4,
    region: 'Asia',
    country: 'Turkey',
    coordinates: [41.39, 41.42],
    family: 'Indo-European — Armenian',
    characteristics: ['Agglutinative', 'No grammatical gender', 'Vowel length contrast', 'Small phoneme inventory'],
    summary:
      "Homshetsi is an archaic Armenian variety spoken by some Hemshin communities in northeastern Turkey, Abkhazia, Russia and Central Asia. UNESCO classes it as severely endangered. The speaker figure shown here is not confirmed.",
    reasonsForDecline: [
      { category: 'Forced Assimilation', description: 'Turkish national policy enforces Turkish as the sole language of education and public life, leaving no domain for Homshetsi.' },
      { category: 'Urbanization', description: 'Migration from Hemshin villages to Turkish cities has shifted younger generations entirely to Turkish.' },
    ],
    revitalizationEfforts: 'Academic linguists document Homshetsi; the diaspora community in Armenia and Russia maintains cultural organizations.',
  },
  {
    id: 'muru-8b',
    name: 'Womo',
    autonym: 'Womo',
    glottocode: 'womo1238',
    wikipedia: "https://en.wikipedia.org/wiki/Womo_language",
    egidsLevel: '8b',
    egidsLabel: 'Nearly Extinct',
    speakerCount: 2,
    region: 'Oceania',
    country: 'Papua New Guinea',
    coordinates: [-2.946, 141.848],
    family: 'Sko',
    characteristics: ['Agglutinative', 'No grammatical gender', 'Small phoneme inventory', 'SOV word order'],
    summary:
      "Womo is a Papuan language of Sandaun Province, Papua New Guinea, spoken in Onei village. It is closely paired with Sumararu.",
    reasonsForDecline: [],
    
  },
  {
    id: 'chickasaw',
    name: 'Chickasaw',
    autonym: 'Chikasha',
    glottocode: 'chic1270',
    wikipedia: "https://en.wikipedia.org/wiki/Chickasaw_language",
    egidsLevel: '8a',
    egidsLabel: 'Moribund',
    speakerCount: 50,
    speakerSource: "Wikipedia: UNESCO, about 50 speakers (2019)",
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
    glottocode: 'choc1276',
    wikipedia: "https://en.wikipedia.org/wiki/Choctaw_language",
    egidsLevel: '6b',
    egidsLabel: 'Threatened',
    speakerCount: 10000,
    speakerSource: 'ELCat: 9,000–11,000 (year not given)',
    region: 'Americas',
    country: 'United States',
    coordinates: [34.0, -95.5],
    family: 'Muskogean',
    characteristics: ['Polysynthetic', 'Agglutinative', 'No grammatical gender', 'No tone'],
    summary:
      'Choctaw is a Muskogean language of the Choctaw Nation of Oklahoma and the Mississippi Band of Choctaw Indians.',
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
    glottocode: 'coma1245',
    wikipedia: "https://en.wikipedia.org/wiki/Comanche_language",
    egidsLevel: '8b',
    egidsLabel: 'Nearly Extinct',
    speakerCount: 8,
    speakerSource: "Wikipedia: fewer than nine fluent native speakers (2022)",
    region: 'Americas',
    country: 'United States',
    coordinates: [34.5, -99.0],
    family: 'Uto-Aztecan',
    characteristics: ['Polysynthetic', 'No grammatical gender', 'Agglutinative'],
    summary:
      "Comanche is a Uto-Aztecan language closely related to Shoshone. As of 2022 there were fewer than nine fluent native speakers, although efforts are under way to keep it alive.",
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
    glottocode: 'assi1247',
    wikipedia: "https://en.wikipedia.org/wiki/Assiniboine_language",
    egidsLevel: '8a',
    egidsLabel: 'Moribund',
    speakerCount: 150,
    region: 'Americas',
    country: 'United States',
    coordinates: [48.0, -105.5],
    family: 'Siouan',
    characteristics: ['Polysynthetic', 'Agglutinative', 'No tone'],
    summary:
      "Assiniboine (Nakoda) is a Siouan language of the Northern Plains. Estimates of native speakers range from under 50 to about 150, most of them elderly.",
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
    glottocode: 'gros1243',
    wikipedia: "https://en.wikipedia.org/wiki/Gros_Ventre_language",
    egidsLevel: '9',
    egidsLabel: 'Dormant',
    speakerCount: 0,
    speakerSource: "Wikipedia: last fluent speaker died 2007",
    region: 'Americas',
    country: 'United States',
    coordinates: [48.5, -108.5],
    family: 'Algonquian',
    characteristics: ['Polysynthetic', 'Agglutinative', 'No tone'],
    summary:
      "Gros Ventre (A'ani) is an Algonquian language of Montana. The last fluent speaker, Theresa Lamebull, died in 2007, and revitalization efforts are under way.",
    reasonsForDecline: [
      { category: 'Forced Assimilation', description: 'Boarding schools and English-only education policies broke Gros Ventre transmission by the mid-20th century.' },
      { category: 'Economic Displacement', description: 'The shift to a reservation economy drew Gros Ventre families into English-dominant contexts, eliminating daily language use.' },
    ],
    revitalizationEfforts:
      "The White Clay Immersion School at Aaniiih Nakoda College teaches the language; it had 26 students in 2012.",
  },
  {
    id: 'nuu-chah-nulth-8a',
    name: 'Haida',
    autonym: 'X̱aat Kíl',
    glottocode: 'nort2938',
    wikipedia: "https://en.wikipedia.org/wiki/Haida_language",
    egidsLevel: '8a',
    egidsLabel: 'Moribund',
    speakerCount: 105,
    speakerSource: "Wikipedia: 105 native speakers (2021)",
    region: 'Americas',
    country: 'Canada',
    coordinates: [53.0, -132.0],
    family: 'Language Isolate',
    characteristics: ['Language Isolate', 'Polysynthetic', 'Ergative alignment', 'Vowel length contrast'],
    summary:
      "Haida is a language isolate of Haida Gwaii in British Columbia and Prince of Wales Island in Alaska. It is endangered, with 105 native speakers reported in 2021 and revitalization under way.",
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
    glottocode: 'mont1268',
    wikipedia: "https://en.wikipedia.org/wiki/Innu_language",
    egidsLevel: '6b',
    egidsLabel: 'Threatened',
    speakerCount: 10495,
    speakerSource: 'ELCat: 10,495 (2016)',
    region: 'Americas',
    country: 'Canada',
    coordinates: [52.0, -66.0],
    family: 'Algonquian',
    characteristics: ['Polysynthetic', 'Agglutinative', 'No tone'],
    summary:
      'Innu-aimun is an Algonquian language of the Innu people of Labrador and Quebec. The language is still spoken in Innu communities.',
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
    wikipedia: "https://en.wikipedia.org/wiki/Breton_language",
    egidsLevel: '8a',
    egidsLabel: 'Moribund',
    speakerCount: 107000,
    speakerSource: "Wikipedia: 107,000 speakers (2024)",
    region: 'Europe',
    country: 'France',
    coordinates: [48.0, -3.5],
    family: 'Indo-European — Celtic',
    characteristics: ['Initial consonant mutation', 'Vowel length contrast'],
    summary:
      "Breton is a Celtic language of Brittany in northwestern France. Speakers declined from over a million around 1950 to 107,000 in 2024, and UNESCO classes it as severely endangered.",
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
    wikipedia: "https://en.wikipedia.org/wiki/Irish_language",
    egidsLevel: '8a',
    egidsLabel: 'Moribund',
    speakerCount: 72000,
    speakerSource: "Wikipedia: about 72,000 daily speakers outside education in the Republic of Ireland (2022)",
    region: 'Europe',
    country: 'Ireland',
    coordinates: [53.0, -8.0],
    family: 'Indo-European — Celtic',
    characteristics: ['VSO word order', 'Initial consonant mutation', 'Vowel length contrast'],
    summary:
      "Irish is a Celtic language of Ireland and its first official language. In 2022 about 72,000 people used it daily outside the education system, around 20,000 of them in the Gaeltacht.",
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
    wikipedia: "https://en.wikipedia.org/wiki/Romansh_language",
    egidsLevel: '8a',
    egidsLabel: 'Moribund',
    speakerCount: 60000,
    region: 'Europe',
    country: 'Switzerland',
    coordinates: [46.8, 9.5],
    family: 'Indo-European — Romance',
    characteristics: ['Agglutinative', 'Vowel length contrast'],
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
    glottocode: 'ters1235',
    wikipedia: "https://en.wikipedia.org/wiki/Ter_S%C3%A1mi",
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
    glottocode: 'uppe1395',
    wikipedia: "https://en.wikipedia.org/wiki/Upper_Sorbian_language",
    egidsLevel: '8a',
    egidsLabel: 'Moribund',
    speakerCount: 18000,
    speakerSource: "Wikipedia: estimated 18,000 speakers",
    region: 'Europe',
    country: 'Germany',
    coordinates: [51.5, 14.3],
    family: 'Indo-European — West Slavic',
    characteristics: ['Agglutinative', 'No grammatical gender'],
    summary:
      "Upper Sorbian is a West Slavic language of Upper Lusatia in Saxony, Germany. An estimated 18,000 people speak it, and the number is declining as German dominates daily life.",
    reasonsForDecline: [
      { category: 'Forced Assimilation', description: 'German unification and Nazi policy suppressed Sorbian; the GDR supported the language but forced industrialization destroyed Sorbian villages.' },
      { category: 'Global Dominance', description: 'German dominates education, media, and employment in Lusatia; Sorbian children increasingly grow up as German monolinguals.' },
    ],
    revitalizationEfforts: 'The Witaj Project runs Sorbian immersion schools; the Domowina federation promotes Sorbian culture; Sorbian is recognized as a minority language in Saxony.',
  },
  {
    id: 'duala-8a',
    name: 'El Molo',
    autonym: 'Gurr El Molo',
    glottocode: 'elmo1238',
    wikipedia: "https://en.wikipedia.org/wiki/El_Molo_language",
    egidsLevel: '8b',
    egidsLabel: 'Nearly Extinct',
    speakerCount: 50,
    region: 'Africa',
    country: 'Kenya',
    coordinates: [3.6, 36.0],
    family: 'Afroasiatic — Cushitic',
    characteristics: ['Agglutinative', 'Small phoneme inventory', 'Tone system'],
    summary:
      "El Molo is a Cushitic language of the southeastern shore of Lake Turkana in Kenya. It is moribund or extinct: most El Molo have shifted to Samburu and only semi-speakers remain. The speaker figure shown is not confirmed.",
    reasonsForDecline: [
      { category: 'Global Dominance', description: 'Swahili and English dominate education and government in Kenya, leaving El Molo with no public domain.' },
      { category: 'Economic Displacement', description: 'Integration into the regional economy and intermarriage with neighboring Turkana and Samburu communities has shifted El Molo families to Samburu.' },
    ],
    revitalizationEfforts:
      "The remaining speakers are trying to keep the language alive.",
  },
  {
    id: 'sandawe-8a',
    name: 'Dahalo',
    autonym: 'Dahalo',
    glottocode: 'daha1245',
    wikipedia: "https://en.wikipedia.org/wiki/Dahalo_language",
    egidsLevel: '8a',
    egidsLabel: 'Moribund',
    speakerCount: 500,
    speakerSource: "Wikipedia: around 500 to 600",
    region: 'Africa',
    country: 'Kenya',
    coordinates: [-2.5, 40.5],
    family: 'Afroasiatic — Cushitic',
    characteristics: ['Click consonants', 'Tone system', 'Agglutinative'],
    summary:
      "Dahalo is an endangered Cushitic language of coastal Kenya near the mouth of the Tana River, notable for using clicks. Children are reported no longer to learn it.",
    reasonsForDecline: [
      { category: 'Economic Displacement', description: 'Integration into the Swahili-speaking coastal economy has shifted Dahalo families to Swahili for daily life.' },
      { category: 'Global Dominance', description: 'Swahili and English dominate education and media in coastal Kenya, leaving Dahalo with no public domain.' },
    ],
    revitalizationEfforts: 'Linguists have documented Dahalo; the community uses the documentation in local cultural education programs.',
  },
  {
    id: 'evenki-8a',
    name: 'Oroch',
    autonym: 'Orochen',
    glottocode: 'oroc1248',
    wikipedia: "https://en.wikipedia.org/wiki/Oroch_language",
    egidsLevel: '9',
    egidsLabel: 'Dormant',
    speakerCount: 0,
    speakerSource: "Wikipedia: last fluent speaker died 2008",
    region: 'Asia',
    country: 'Russia',
    coordinates: [49.0, 139.5],
    family: 'Tungusic',
    characteristics: ['Agglutinative', 'Vowel harmony', 'SOV word order', 'No grammatical gender'],
    summary:
      "Oroch is a Tungusic language of the Russian Far East. A regional Indigenous association states that the last fluent speaker died in 2008; some people still remember parts of it.",
    reasonsForDecline: [
      { category: 'Forced Assimilation', description: 'Soviet boarding schools enforced Russian-only education for Oroch children, severing intergenerational transmission.' },
      { category: 'Urbanization', description: 'Relocation of Oroch families to larger settlements replaced daily language use with Russian.' },
    ],
    revitalizationEfforts:
      "Existing documentation can be used in cultural education.",
  },
  {
    id: 'kavalan-8a',
    name: 'Kavalan',
    autonym: 'Kbalan',
    glottocode: 'kava1241',
    wikipedia: "https://en.wikipedia.org/wiki/Kavalan_language",
    egidsLevel: '8b',
    egidsLabel: 'Nearly Extinct',
    speakerCount: 24,
    speakerSource: "Wikipedia: 24 speakers (2000)",
    region: 'Asia',
    country: 'Taiwan',
    coordinates: [24.8, 121.8],
    family: 'Austronesian',
    characteristics: ['Austronesian alignment', 'Agglutinative', 'No grammatical gender', 'Reduplication'],
    summary:
      "Kavalan is an East Formosan language once spoken on the northeast coast of Taiwan. It is critically endangered; 24 speakers were reported in 2000.",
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
    glottocode: 'thao1240',
    wikipedia: "https://en.wikipedia.org/wiki/Thao_language",
    egidsLevel: '8b',
    egidsLabel: 'Nearly Extinct',
    speakerCount: 4,
    speakerSource: "Wikipedia: four elderly first-language speakers (2021)",
    region: 'Asia',
    country: 'Taiwan',
    coordinates: [23.8, 120.9],
    family: 'Austronesian',
    characteristics: ['Austronesian alignment', 'Agglutinative', 'No grammatical gender', 'Reduplication'],
    summary:
      "Thao is a nearly extinct Austronesian language of the Sun Moon Lake region in central Taiwan. Four elderly first-language speakers and some semi-speakers were reported in 2021.",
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
    glottocode: 'naur1243',
    wikipedia: "https://en.wikipedia.org/wiki/Nauruan_language",
    egidsLevel: '8a',
    egidsLabel: 'Moribund',
    speakerCount: 6000,
    region: 'Oceania',
    country: 'Nauru',
    coordinates: [-0.5, 166.9],
    family: 'Austronesian — Micronesian',
    characteristics: ['Agglutinative', 'Small phoneme inventory', 'Reduplication'],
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
    glottocode: 'dier1241',
    wikipedia: "https://en.wikipedia.org/wiki/Diyari_language",
    egidsLevel: '8b',
    egidsLabel: 'Nearly Extinct',
    speakerCount: 5,
    speakerSource: "Wikipedia: Ethnologue, from the 2016 census",
    region: 'Oceania',
    country: 'Australia',
    coordinates: [-28.0, 138.0],
    family: 'Pama-Nyungan',
    characteristics: ['Polysynthetic', 'Ergative alignment', 'Small phoneme inventory'],
    summary:
      "Dieri (Diyari) is a Pama-Nyungan language of northern South Australia. Very few speakers remain, but early missionary writing and later linguistic work document it extensively.",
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
    glottocode: 'murl1244',
    wikipedia: "https://en.wikipedia.org/wiki/Murle_language",
    egidsLevel: '6b',
    egidsLabel: 'Threatened',
    speakerCount: 60200,
    speakerSource: 'ELCat: 60,200 (SIL 1982, counted in Sudan)',
    region: 'Africa',
    country: 'South Sudan',
    coordinates: [6.70, 33.99],
    family: 'Nilo-Saharan — Surmic',
    characteristics: ['Tone system', 'Agglutinative', 'No grammatical gender', 'Small phoneme inventory'],
    summary:
      "Murle is a Surmic language of the Murle people, spoken in southeastern South Sudan near the Ethiopian border, with a very small number of speakers across the border in Ethiopia.",
    reasonsForDecline: [],
    
  },
  {
    id: 'quechua-7',
    name: 'Quechua',
    autonym: 'Runa Simi',
    glottocode: 'cusc1236',
    wikipedia: "https://en.wikipedia.org/wiki/Quechuan_languages",
    egidsLevel: '7',
    egidsLabel: 'Shifting',
    speakerCount: 7000000,
    speakerSource: "Wikipedia: roughly 7 million",
    region: 'Americas',
    country: 'Peru',
    coordinates: [-13.0, -74.0],
    family: 'Quechuan',
    characteristics: ['Agglutinative', 'SOV word order', 'No grammatical gender', 'Evidentiality'],
    summary:
      "Quechua is a family of Indigenous languages of the Andes with roughly 7 million speakers, more than any other Indigenous language family in the Americas. Many communities are shifting to Spanish.",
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
    wikipedia: "https://en.wikipedia.org/wiki/Guarani_language",
    egidsLevel: '7',
    egidsLabel: 'Shifting',
    speakerCount: 4000000,
    speakerSource: "Wikipedia: more than 4 million",
    region: 'Americas',
    country: 'Paraguay',
    coordinates: [-23.0, -58.0],
    family: 'Tupian',
    characteristics: ['Agglutinative', 'Nasalized vowels', 'No grammatical gender'],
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
    wikipedia: "https://en.wikipedia.org/wiki/Mapudungun",
    egidsLevel: '7',
    egidsLabel: 'Shifting',
    speakerCount: 120000,
    speakerSource: "Wikipedia: about 120,000 active speakers in Chile",
    region: 'Americas',
    country: 'Chile',
    coordinates: [-38.5, -72.5],
    family: 'Araucanian',
    characteristics: ['Agglutinative', 'Small phoneme inventory'],
    summary:
      "Mapudungun is the language of the Mapuche people of south-central Chile and Argentina. A 2002 study found only 16% of Mapuche in Chile actively speak it, and few pass it to children.",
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
    wikipedia: "https://en.wikipedia.org/wiki/M%C4%81ori_language",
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
    glottocode: 'niue1239',
    wikipedia: "https://en.wikipedia.org/wiki/Niuean_language",
    egidsLevel: '7',
    egidsLabel: 'Shifting',
    speakerCount: 8000,
    region: 'Oceania',
    country: 'Niue',
    coordinates: [-19.0, -170.0],
    family: 'Austronesian — Polynesian',
    characteristics: ['Agglutinative', 'No grammatical gender', 'Small phoneme inventory', 'Reduplication'],
    summary:
      "Niuean is a Polynesian language of Niue, closely related to Tongan. It has around 8,000 speakers, more of them living outside the island than on it.",
    reasonsForDecline: [
      { category: 'Global Dominance', description: 'English dominates education, government, and media in Niue (a self-governing state in free association with New Zealand).' },
      { category: 'Urbanization', description: 'Large-scale emigration to New Zealand has placed Niuean families in English-dominant environments, reducing daily language use.' },
    ],
    revitalizationEfforts: 'The Niue Language Commission and the Niuean community in New Zealand run language classes and produce learning resources and media content.',
  },
  {
    id: 'tlingit-7',
    name: 'Tlingit',
    autonym: 'Lingít',
    glottocode: 'tlin1245',
    wikipedia: "https://en.wikipedia.org/wiki/Tlingit_language",
    egidsLevel: '7',
    egidsLabel: 'Shifting',
    speakerCount: 500,
    region: 'Americas',
    country: 'United States',
    coordinates: [57.0, -133.0],
    family: 'Na-Dené',
    characteristics: ['Polysynthetic', 'Tone system', 'Glottalized consonants'],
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
    wikipedia: "https://en.wikipedia.org/wiki/Cherokee_language",
    egidsLevel: '7',
    egidsLabel: 'Shifting',
    speakerCount: 2100,
    speakerSource: "Wikipedia: about 2,100 speakers (2019 tally by the three Cherokee tribes)",
    region: 'Americas',
    country: 'United States',
    coordinates: [35.6, -83.2],
    family: 'Iroquoian',
    characteristics: ['Polysynthetic', 'Tone system', 'Agglutinative'],
    summary:
      "Cherokee is an Iroquoian language written with its own syllabary. A 2019 tally recorded about 2,100 speakers, most of them elderly, and the three Cherokee tribes declared a state of emergency for the language.",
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
    glottocode: 'west2615',
    wikipedia: "https://en.wikipedia.org/wiki/Western_Apache_language",
    egidsLevel: '7',
    egidsLabel: 'Shifting',
    speakerCount: 14000,
    region: 'Americas',
    country: 'United States',
    coordinates: [33.8, -110.0],
    family: 'Na-Dené',
    characteristics: ['Polysynthetic', 'Tone system'],
    summary:
      'Western Apache is a Na-Dené language of the White Mountain, San Carlos, and Tonto Apache tribes in east-central Arizona. About 14,000 speakers remain, but children are increasingly shifting to English.',
    reasonsForDecline: [
      { category: 'Forced Assimilation', description: 'Federal boarding schools punished Apache children for speaking their language, disrupting transmission across generations.' },
      { category: 'Global Dominance', description: 'English dominates education, media, and employment on and around the Apache reservations, creating pressure to shift.' },
    ],
    revitalizationEfforts: 'The White Mountain and San Carlos Apache tribes run language programs, immersion schools, and digital learning resources for community members.',
  },
  {
    id: 'manchu-7',
    name: 'Manchu',
    autonym: 'Manju gisun',
    glottocode: 'manc1252',
    wikipedia: "https://en.wikipedia.org/wiki/Manchu_language",
    egidsLevel: '8b',
    egidsLabel: 'Nearly Extinct',
    speakerCount: 18,
    speakerSource: "Wikipedia: 18 elderly native speakers in Sanjiazi (2007)",
    region: 'Asia',
    country: 'China',
    coordinates: [45.0, 127.0],
    family: 'Tungusic',
    characteristics: ['Agglutinative', 'Vowel harmony', 'SOV word order', 'No grammatical gender'],
    summary:
      "Manchu was the national language of the Qing dynasty. Virtually no native speakers remain; as of 2007 they were thought to be 18 elderly residents of Sanjiazi village. The related Xibe language is spoken in Xinjiang.",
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
    wikipedia: "https://en.wikipedia.org/wiki/Evenki_language",
    egidsLevel: '7',
    egidsLabel: 'Shifting',
    speakerCount: 5831,
    speakerSource: "Wikipedia: 2021 Russian census, 5,831 speakers",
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
    wikipedia: "https://en.wikipedia.org/wiki/Yakut_language",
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
    glottocode: 'tuvi1240',
    wikipedia: "https://en.wikipedia.org/wiki/Tuvan_language",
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
    glottocode: 'nort2641',
    wikipedia: "https://en.wikipedia.org/wiki/Kurmanji",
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
    wikipedia: "https://en.wikipedia.org/wiki/Welsh_language",
    egidsLevel: '7',
    egidsLabel: 'Shifting',
    speakerCount: 538300,
    speakerSource: "Wikipedia: 2021 census, 538,300 able to speak Welsh in Wales",
    region: 'Europe',
    country: 'United Kingdom',
    coordinates: [52.3, -3.8],
    family: 'Indo-European — Celtic',
    characteristics: ['VSO word order', 'Initial consonant mutation', 'Vowel length contrast'],
    summary:
      "Welsh is a Celtic language of Wales with official status. At the 2021 census, 538,300 residents of Wales aged three or over (17.8%) could speak it.",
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
    wikipedia: "https://en.wikipedia.org/wiki/Scottish_Gaelic",
    egidsLevel: '7',
    egidsLabel: 'Shifting',
    speakerCount: 57375,
    speakerSource: "Wikipedia: 2011 census of Scotland, 57,375 speakers",
    region: 'Europe',
    country: 'United Kingdom',
    coordinates: [57.0, -5.0],
    family: 'Indo-European — Celtic',
    characteristics: ['VSO word order', 'Initial consonant mutation', 'Vowel length contrast'],
    summary:
      "Scottish Gaelic is a Celtic language of Scotland, with its highest share of speakers in the Outer Hebrides. The 2011 census recorded 57,375 speakers.",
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
    wikipedia: "https://en.wikipedia.org/wiki/Occitan_language",
    egidsLevel: '7',
    egidsLabel: 'Shifting',
    speakerCount: 540000,
    speakerSource: "Wikipedia: about 540,000 in Nouvelle-Aquitaine and Occitanie (2020 study)",
    region: 'Europe',
    country: 'France',
    coordinates: [44.0, 2.0],
    family: 'Indo-European — Romance',
    characteristics: [],
    summary:
      "Occitan is a Romance language of southern France, parts of Italy and the Val d’Aran in Spain. A 2020 study estimated about 540,000 speakers in two French regions, and spoken use is declining rapidly.",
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
    glottocode: 'camp1261',
    wikipedia: "https://en.wikipedia.org/wiki/Sardinian_language",
    egidsLevel: '7',
    egidsLabel: 'Shifting',
    speakerCount: 1000000,
    region: 'Europe',
    country: 'Italy',
    coordinates: [40.0, 9.0],
    family: 'Indo-European — Romance',
    characteristics: [],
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
    glottocode: 'stan1289',
    wikipedia: "https://en.wikipedia.org/wiki/Catalan_language",
    egidsLevel: '7',
    egidsLabel: 'Shifting',
    speakerCount: 9000000,
    region: 'Europe',
    country: 'Spain',
    coordinates: [41.5, 1.5],
    family: 'Indo-European — Romance',
    characteristics: ['Small phoneme inventory'],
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
    wikipedia: "https://en.wikipedia.org/wiki/Basque_language",
    egidsLevel: '7',
    egidsLabel: 'Shifting',
    speakerCount: 806000,
    speakerSource: "Wikipedia: 806,000 speakers",
    region: 'Europe',
    country: 'Spain',
    coordinates: [43.0, -2.5],
    family: 'Language Isolate',
    characteristics: ['Language Isolate', 'Agglutinative', 'Ergative alignment', 'No grammatical gender'],
    summary:
      "Basque (Euskara) is a language isolate of the western Pyrenees in Spain and France, with about 806,000 speakers, most of them on the Spanish side.",
    reasonsForDecline: [
      { category: 'Forced Assimilation', description: 'The Franco dictatorship suppressed Basque in public life; the language was banned from administration, education, and media.' },
      { category: 'Global Dominance', description: 'Spanish and French dominate national media, employment, and inter-regional communication, creating pressure in bilingual contexts.' },
    ],
    revitalizationEfforts:
      "Basque is co-official in the Basque Country and part of Navarre; Basque-medium schooling and broadcaster EITB support it, and the Euskaltzaindia regulates the language.",
  },
  {
    id: 'frisian-7',
    name: 'Frisian',
    autonym: 'Frysk',
    glottocode: 'west2354',
    wikipedia: "https://en.wikipedia.org/wiki/West_Frisian_language",
    egidsLevel: '7',
    egidsLabel: 'Shifting',
    speakerCount: 354000,
    speakerSource: "Wikipedia: about 354,000 native speakers of West Frisian",
    region: 'Europe',
    country: 'Netherlands',
    coordinates: [53.2, 5.8],
    family: 'Indo-European — Germanic',
    characteristics: ['No grammatical gender', 'Vowel length contrast'],
    summary:
      "West Frisian is a Germanic language of the Dutch province of Friesland, where it has official status. About 354,000 people there have it as their native language.",
    reasonsForDecline: [
      { category: 'Global Dominance', description: 'Dutch dominates national media, higher education, and employment, creating pressure for younger Frisians to shift.' },
      { category: 'Urbanization', description: 'Migration from Frisian villages to Dutch cities and the influx of non-Frisian speakers into Friesland reduce daily language use.' },
    ],
    revitalizationEfforts: 'Frisian is co-official in Friesland; it is a mandatory subject in primary and secondary schools; the Fryske Akademy researches and promotes the language.',
  },
];

export const LANGUAGES: LanguageData[] = CURATED_LANGUAGES;
