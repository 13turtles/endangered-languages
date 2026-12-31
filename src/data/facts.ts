// Each fact restates something on the language's own entry, which lists the sources.
export interface Fact {
  languageId: string;
  /** A few words from the fact, set large to catch the eye. */
  hook: string;
  text: string;
  /** A characteristic to offer as a grid filter. */
  trait?: string;
}

export interface FactTheme {
  id: string;
  title: string;
  facts: Fact[];
}

export const FACT_THEMES: FactTheme[] = [
  {
    id: 'sounds',
    title: "Sounds you won't believe",
    facts: [
      { languageId: 'ubykh', hook: '2 vowels', text: 'Ubykh had one of the largest consonant inventories in the world, and only two vowels.', trait: 'Ergative alignment' },
      { languageId: 'quileute', hook: 'No m, no n', text: 'Quileute is famous for having no nasal sounds such as m or n.', trait: 'Glottalized consonants' },
      { languageId: 'ticuna', hook: '8 to 12 tones', text: 'Ticuna has 8 to 12 tones, depending on the dialect: one of the largest tone systems in the world.', trait: 'Tone system' },
      { languageId: 'rotokas', hook: '6 consonants', text: 'The central dialect of Rotokas, spoken on Bougainville, gets by with only six consonants.', trait: 'Small phoneme inventory' },
    ],
  },
  {
    id: 'world',
    title: 'Another way to see the world',
    facts: [
      { languageId: 'kalaallisut', hook: '153 letters', text: 'In Kalaallisut, the main language of Greenland, a whole sentence can be a single word. One example has 153 letters.', trait: 'Polysynthetic' },
      { languageId: 'guugu-yimithirr', hook: 'North, not left', text: 'Guugu Yimithirr gave English the word kangaroo. Where English uses left and right, it uses north, south, east and west.' },
      { languageId: 'oksapmin', hook: 'Counting to 27', text: 'Oksapmin speakers traditionally count along the body, with a system that goes up to 27.' },
      { languageId: 'isirawa', hook: 'Big is feminine', text: 'In Isirawa, big things are feminine and small things masculine. In other languages of New Guinea it is the other way round.', trait: 'Gendered noun classes' },
      { languageId: 'tobati', hook: 'Object first', text: 'Tobati puts the object first, then the subject, then the verb, a very rare order. In 1952 it still used a different one.', trait: 'OSV word order' },
      { languageId: 'archi', hook: '1.5 million forms', text: 'In theory, a single verb in Archi, a language of seven villages in Dagestan, can take more than 1.5 million forms.' },
      { languageId: 'andoque', hook: 'Says who?', text: 'Andoque speakers mark how they know something: whether they saw it themselves, heard about it or worked it out.', trait: 'Evidentiality' },
      { languageId: 'kosraean', hook: 'My house, my drink', text: 'Kosraean has different words for mine, depending on what you own: one is used for houses, another for drinks.' },
    ],
  },
  {
    id: 'talking',
    title: "It depends who's talking",
    facts: [
      { languageId: 'karaja', hook: 'k or no k', text: 'Karajá women and men speak differently: women pronounce the sound k in many words where men leave it out.', trait: 'Gendered speech registers' },
      { languageId: 'natchez', hook: 'Cannibal voices', text: 'Natchez storytellers had a special way of speaking to play the cannibals in their tales.' },
      { languageId: 'dyirbal', hook: 'Mother-in-law speech', text: 'Dyirbal has four noun classes and a special "mother-in-law" way of speaking, used to show avoidance.', trait: 'Avoidance speech register' },
      { languageId: 'sorkhei', hook: 'Radio code', text: 'In the Iran-Iraq War, radio operators from the town of Sorkheh used their own language, Sorkhei, as a code.' },
    ],
  },
  {
    id: 'names',
    title: "What's in a name",
    facts: [
      { languageId: 'mbabaram', hook: 'dog = dog', text: 'The Mbabaram word for dog was dog. It is pure coincidence: it has nothing to do with the English word.' },
      { languageId: 'bukawa', hook: 'No Name', text: 'Bukawa families have fixed names for sons in order of birth. The seventh is called No Name.' },
      { languageId: 'kiai', hook: '“No”', text: 'The name of the Kiai language means no. Languages in its part of Vanuatu are often named after their word for no.' },
      { languageId: 'wik-mungkan', hook: 'taipan', text: 'English took the name of the taipan, a venomous snake, from Wik-Mungkan, a language of northern Queensland.' },
    ],
  },
  {
    id: 'stories',
    title: 'Remarkable life stories',
    facts: [
      { languageId: 'hittite', hook: '30,000 tablets', text: 'Hittite is the oldest attested Indo-European language. More than 30,000 tablets or fragments were dug out of the royal archives of its capital.', trait: 'Cuneiform script' },
      { languageId: 'crimean-gothic', hook: '100 words', text: 'Only about a hundred words of Crimean Gothic survive, thanks to a letter a Flemish diplomat wrote in 1562.' },
      { languageId: 'cherokee-7', hook: 'Its own script', text: 'Cherokee has its own writing system, a syllabary, in which each sign stands for a syllable.', trait: 'Polysynthetic' },
      { languageId: 'unserdeutsch', hook: 'Born at school', text: 'A German-based creole was born at a Catholic orphanage and school in Papua New Guinea.', trait: 'Creole' },
      { languageId: 'basque-7', hook: 'No relatives', text: 'Basque is the only known language isolate still spoken in Europe: it is related to no other living language.', trait: 'Language Isolate' },
      { languageId: 'wymysorys', hook: 'One town', text: 'Wymysorys is a Germanic language spoken in a single town in southern Poland. It had about 20 speakers left in 2017.' },
      { languageId: 'cia-cia', hook: 'Korean letters', text: 'Some children on the Indonesian island of Buton learn to write their language, Cia-Cia, in the Korean alphabet.' },
      { languageId: 'coptic', hook: 'Heir of the pharaohs', text: 'Coptic is the last stage of Ancient Egyptian. Nobody grows up with it any more, but Coptic churches still use it every day.' },
    ],
  },
  {
    id: 'voices',
    title: 'Not silent yet',
    facts: [
      { languageId: 'manx', hook: '2,000 new voices', text: 'The last traditional native speaker of Manx died in 1974, yet by 2021 around 2,000 people could hold at least some conversation in it as a second language.', trait: 'Initial consonant mutation' },
      { languageId: 'livonian', hook: 'Born in 2020', text: 'The last native speaker of the older generation of Livonian died in 2013. A child born in 2020 is reported to be a native speaker.' },
      { languageId: 'old-prussian', hook: 'Silent, then back', text: 'Old Prussian fell silent around 1700, yet in 2021 some families were reported to use it as a first language again.' },
      { languageId: 'barngarla', hook: 'An 1844 dictionary', text: 'Barngarla is being revived from a dictionary a missionary recorded in 1844.' },
      { languageId: 'yuchi', hook: 'No English here', text: 'At the Yuchi Immersion School, opened in 2018, English is not spoken.', trait: 'Gendered speech registers' },
      { languageId: 'inuktitut-8a', hook: 'A rock band', text: 'A rock band, Kashtin, helped bring Innu-aimun into popular culture in Canada and France.', trait: 'Polysynthetic' },
      { languageId: 'taushiro', hook: '1 speaker', text: 'Taushiro, a language of the Peruvian Amazon unrelated to any other, has one living speaker: Amadeo García García.', trait: 'Language Isolate' },
      { languageId: 'cocama', hook: 'A rap video', text: 'In 2013 people in the Peruvian town of Nauta made a rap video for children in Cocama, together with the local radio station.' },
      { languageId: 'mochica', hook: 'Back in 38 schools', text: 'Mochica had not been spoken on the coast of Peru since around 1920. Now around 80 teachers teach it in 38 schools.' },
    ],
  },
];

export const FACTS: Fact[] = FACT_THEMES.flatMap((theme) => theme.facts);
