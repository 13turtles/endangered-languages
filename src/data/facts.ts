// Each fact restates something on the language's own entry, which lists the sources.
export interface Fact {
  languageId: string;
  text: string;
  /** A characteristic to offer as a grid filter. */
  trait?: string;
}

export const FACTS: Fact[] = [
  { languageId: 'ubykh', text: 'Ubykh had one of the largest consonant inventories in the world, and only two vowels.', trait: 'Ergative alignment' },
  { languageId: 'manx', text: 'The last traditional native speaker of Manx died in 1974, yet by 2021 around 2,000 people could hold at least some conversation in it as a second language.', trait: 'Initial consonant mutation' },
  { languageId: 'dyirbal', text: 'Dyirbal has four noun classes and a special "mother-in-law" way of speaking, used to show avoidance.', trait: 'Avoidance speech register' },
  { languageId: 'livonian', text: 'The last native speaker of the older generation of Livonian died in 2013. A child born in 2020 is reported to be a native speaker.' },
  { languageId: 'crimean-gothic', text: 'Only about a hundred words of Crimean Gothic survive, thanks to a letter a Flemish diplomat wrote in 1562.' },
  { languageId: 'hittite', text: 'Hittite is the oldest attested Indo-European language. More than 30,000 tablets or fragments were dug out of the royal archives of its capital.', trait: 'Cuneiform script' },
  { languageId: 'yuchi', text: 'At the Yuchi Immersion School, opened in 2018, English is not spoken.', trait: 'Gendered speech registers' },
  { languageId: 'barngarla', text: 'Barngarla is being revived from a dictionary a missionary recorded in 1844.' },
  { languageId: 'inuktitut-8a', text: 'A rock band, Kashtin, helped bring Innu-aimun into popular culture in Canada and France.', trait: 'Polysynthetic' },
  { languageId: 'taushiro', text: 'Taushiro, a language of the Peruvian Amazon unrelated to any other, has one living speaker: Amadeo García García.', trait: 'Language Isolate' },
  { languageId: 'unserdeutsch', text: 'A German-based creole was born at a Catholic orphanage and school in Papua New Guinea.', trait: 'Creole' },
  { languageId: 'old-prussian', text: 'Old Prussian fell silent around 1700, yet in 2021 some families were reported to use it as a first language again.' },
  { languageId: 'basque-7', text: 'Basque is the only known language isolate in Europe: it is related to no other language.', trait: 'Language Isolate' },
  { languageId: 'cherokee-7', text: 'Cherokee has its own writing system, a syllabary, in which each sign stands for a syllable.', trait: 'Polysynthetic' },
];
