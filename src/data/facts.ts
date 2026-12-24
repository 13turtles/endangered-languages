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
  { languageId: 'basque-7', text: 'Basque is the only known language isolate still spoken in Europe: it is related to no other living language.', trait: 'Language Isolate' },
  { languageId: 'cherokee-7', text: 'Cherokee has its own writing system, a syllabary, in which each sign stands for a syllable.', trait: 'Polysynthetic' },
  { languageId: 'kalaallisut', text: 'In Kalaallisut, the main language of Greenland, a whole sentence can be a single word. One example has 153 letters.', trait: 'Polysynthetic' },
  { languageId: 'karaja', text: 'Karajá women and men speak differently: women pronounce the sound k in many words where men leave it out.', trait: 'Gendered speech registers' },
  { languageId: 'quileute', text: 'Quileute is famous for having no nasal sounds such as m or n.', trait: 'Glottalized consonants' },
  { languageId: 'guugu-yimithirr', text: 'Guugu Yimithirr gave English the word kangaroo. Where English uses left and right, it uses north, south, east and west.' },
  { languageId: 'mbabaram', text: 'The Mbabaram word for dog was dog. It is pure coincidence: it has nothing to do with the English word.' },
  { languageId: 'oksapmin', text: 'Oksapmin speakers traditionally count along the body, with a system that goes up to 27.' },
  { languageId: 'isirawa', text: 'In Isirawa, big things are feminine and small things masculine. In other languages of New Guinea it is the other way round.', trait: 'Gendered noun classes' },
  { languageId: 'bukawa', text: 'Bukawa families have fixed names for sons in order of birth. The seventh is called No Name.' },
  { languageId: 'kiai', text: 'The name of the Kiai language means no. Languages in its part of Vanuatu are often named after their word for no.' },
  { languageId: 'natchez', text: 'Natchez storytellers had a special way of speaking to play the cannibals in their tales.' },
  { languageId: 'sorkhei', text: 'In the Iran-Iraq War, radio operators from the town of Sorkheh used their own language, Sorkhei, as a code.' },
  { languageId: 'ticuna', text: 'Ticuna has 8 to 12 tones, depending on the dialect: one of the largest tone systems in the world.', trait: 'Tone system' },
  { languageId: 'tobati', text: 'Tobati puts the object first, then the subject, then the verb, a very rare order. In 1952 it still used a different one.', trait: 'OSV word order' },
];
