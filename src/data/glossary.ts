// Short definitions in our own words, checked against the introduction of the linked
// Wikipedia article. `traits` are the characteristic tags a term explains.
export interface Term {
  term: string;
  definition: string;
  /** Wikipedia article title. */
  wiki: string;
  traits?: string[];
  /** Restates something on that language's own entry, which lists the sources. */
  example?: { languageId: string; text: string };
}

export interface GlossaryTopic {
  id: string;
  title: string;
  terms: Term[];
}

export const GLOSSARY_TOPICS: GlossaryTopic[] = [
  {
    id: 'sounds',
    title: 'Sounds',
    terms: [
      { term: 'Click consonant', wiki: 'Click_consonant', traits: ['Click consonants'], definition: 'A speech sound like the English "tsk tsk", used as an ordinary consonant, mostly in languages of southern and eastern Africa.', example: { languageId: 'sandawe-8a', text: 'Dahalo is a Cushitic language of coastal Kenya that uses clicks.' } },
      { term: 'Consonant gradation', wiki: 'Consonant_gradation', traits: ['Consonant gradation'], definition: 'A pattern in some Uralic languages where a consonant inside a word changes between a stronger and a weaker form.' },
      { term: 'Consonant mutation', wiki: 'Consonant_mutation', traits: ['Initial consonant mutation'], definition: 'A consonant changes depending on the grammar around it. In Celtic languages this often happens to the first sound of a word.' },
      { term: 'Glottalized consonant', wiki: 'Glottalization', traits: ['Glottalized consonants'], definition: 'A consonant made while the vocal folds close, partly or fully.' },
      { term: 'Nasal vowel', wiki: 'Nasal_vowel', traits: ['Nasalized vowels'], definition: 'A vowel where air flows out through the nose as well as the mouth.', example: { languageId: 'karang', text: 'In written Karang, a cedilla under a vowel shows that it is nasal.' } },
      { term: 'Pharyngeal consonant', wiki: 'Pharyngeal_consonant', traits: ['Pharyngeal consonants'], definition: 'A consonant made deep in the throat.' },
      { term: 'Phoneme inventory', wiki: 'Phoneme', traits: ['Small phoneme inventory', 'Extreme consonant inventory (84 consonants)'], definition: 'A phoneme is a sound that tells words apart. The inventory is the set of them a language has.', example: { languageId: 'ubykh', text: 'Ubykh had 84 consonants and only two vowels.' } },
      { term: 'Phonology', wiki: 'Phonology', traits: ['Brythonic phonology', 'Complex phonology'], definition: 'How a language organises its sounds. Brythonic is the branch of Celtic that includes Welsh, Cornish and Breton.' },
      { term: 'Stød', wiki: 'St%C3%B8d', traits: ['Stød-like creaky tone'], definition: 'A creaky-voice feature known from Danish, which can also sound like a catch in the throat.' },
      { term: 'Syllable', wiki: 'Syllable', traits: ['Open syllables'], definition: 'A unit of sound usually built around a vowel. An open syllable ends in that vowel.' },
      { term: 'Tone', wiki: 'Tone_(linguistics)', traits: ['Tone system', 'No tone'], definition: 'Pitch tells words apart: the same sounds with a different pitch mean something else.', example: { languageId: 'ticuna', text: 'Ticuna has 8 to 12 tones, depending on the dialect.' } },
      { term: 'Vowel harmony', wiki: 'Vowel_harmony', traits: ['Vowel harmony'], definition: 'Vowels within a word adjust to match each other.' },
      { term: 'Vowel length', wiki: 'Vowel_length', traits: ['Vowel length contrast'], definition: 'Whether a vowel is short or long can change the meaning of a word.', example: { languageId: 'luiseno', text: 'Vowels in Luiseño can have three different lengths.' } },
    ],
  },
  {
    id: 'grammar',
    title: 'Words and sentences',
    terms: [
      { term: 'Agglutinative language', wiki: 'Agglutinative_language', traits: ['Agglutinative'], definition: 'Words are built by stringing word parts together, each usually carrying one meaning and hardly changing shape.' },
      { term: 'Classifier', wiki: 'Classifier_(linguistics)', traits: ['Classifier verb stems', 'Classifier suffixes'], definition: 'A word or word part that sorts things by a property such as shape or animacy. Some languages build this into nouns, others into verbs.', example: { languageId: 'chuj', text: 'Chuj sorts objects by what they are made of, such as wood or metal.' } },
      { term: 'Ergative alignment', wiki: 'Ergative%E2%80%93absolutive_alignment', traits: ['Ergative alignment'], definition: 'The "she" in "she sleeps" is treated like the "her" in "I see her", and differently from the one doing something to someone.' },
      { term: 'Evidentiality', wiki: 'Evidentiality', traits: ['Evidentiality'], definition: 'Grammar that marks how you know something, for example whether you saw it or heard about it.', example: { languageId: 'tsafiki', text: 'Tsafiki has a four-way system for marking how the speaker knows something.' } },
      { term: 'Grammatical gender and noun classes', wiki: 'Noun_class', traits: ['No grammatical gender', 'Gendered noun classes'], definition: 'Nouns are sorted into classes, such as masculine and feminine, that other words have to match. Many languages have none.', example: { languageId: 'yimas', text: 'Yimas has ten main noun classes, among them male humans, higher animals and plants.' } },
      { term: 'Lexicon', wiki: 'Lexicon', traits: ['German lexicon', 'Germanic lexicon'], definition: 'The vocabulary of a language. "German lexicon" means most words come from German.' },
      { term: 'Loanword', wiki: 'Loanword', definition: 'A word taken over from another language.', example: { languageId: 'cicipu', text: 'Cicipu has borrowed many words from Hausa, which virtually all its speakers also speak.' } },
      { term: 'Noun incorporation', wiki: 'Incorporation_(linguistics)', traits: ['Incorporating nouns'], definition: 'A noun joins a verb to form one word, as if "to berry-pick" were the normal way to say it.' },
      { term: 'Numeral', wiki: 'Numeral_(linguistics)', traits: ['No numerals'], definition: 'A word or phrase for a numerical quantity, such as "two".', example: { languageId: 'oksapmin', text: 'Oksapmin speakers traditionally count along the body, up to 27.' } },
      { term: 'Polysynthetic language', wiki: 'Polysynthetic_language', traits: ['Polysynthetic'], definition: 'Words are made of many meaningful parts, so one long word can say what English needs a sentence for.', example: { languageId: 'kalaallisut', text: 'In Kalaallisut one word can be a whole sentence. One example has 153 letters.' } },
      { term: 'Reduplication', wiki: 'Reduplication', traits: ['Reduplication'], definition: 'Repeating a word, or part of it, to change its meaning.', example: { languageId: 'pingelapese', text: 'Pingelapese can repeat part of a verb once or twice to show that an action is continuing.' } },
      { term: 'Word order', wiki: 'Word_order', traits: ['SOV word order', 'VSO word order', 'SVO word order', 'OVS word order', 'OSV word order', 'VOS word order', 'Free word order'], definition: 'The usual order of subject (S), verb (V) and object (O). English is SVO; in "free" order it can vary.', example: { languageId: 'hixkaryana', text: 'Hixkaryána is one of 17 languages known to put the object first, then the verb, then the subject.' } },
    ],
  },
  {
    id: 'writing',
    title: 'Writing',
    terms: [
      { term: 'Brahmi script', wiki: 'Brahmi_script', traits: ['Brahmi script'], definition: 'An ancient writing system of India, the ancestor of many scripts used in South and Southeast Asia today.' },
      { term: 'Cuneiform', wiki: 'Cuneiform', traits: ['Cuneiform script'], definition: 'A writing system of the ancient Near East, made of wedge-shaped marks.', example: { languageId: 'hittite', text: 'Hittite is known from cuneiform texts, mainly from the archives of its capital.' } },
      { term: 'Right-to-left script', wiki: 'Writing_system', traits: ['Right-to-left script'], definition: 'A writing system whose lines run from right to left.' },
      { term: 'Syllabary', wiki: 'Syllabary', definition: 'A writing system whose signs stand for syllables, not for single sounds.', example: { languageId: 'cherokee-7', text: 'Cherokee is written with its own syllabary.' } },
    ],
  },
  {
    id: 'speakers',
    title: 'Who speaks how',
    terms: [
      { term: 'Avoidance speech', wiki: 'Avoidance_speech', traits: ['Avoidance speech register'], definition: 'A restricted way of speaking used in the presence of, or about, certain relatives or in certain situations.', example: { languageId: 'dhauwurd-wurrung', text: 'Speakers of Dhauwurd Wurrung used a special form called turn tongue with people they had to avoid.' } },
      { term: 'Endonym and exonym', wiki: 'Endonym_and_exonym', definition: 'An endonym is the name a community uses for itself or its language. An exonym is a name given by outsiders.', example: { languageId: 'abui', text: 'The Abui call their language Abui tanga, which means mountain language.' } },
      { term: 'Exogamy', wiki: 'Exogamy', traits: ['Exogamous language groups'], definition: 'A custom of marrying outside your own group. Where groups are defined by language, households become multilingual.', example: { languageId: 'tariana', text: 'Tariana speakers by custom marry speakers of other languages and pass on the father\'s language.' } },
      { term: 'Language and gender', wiki: 'Language_and_gender', traits: ['Gendered speech registers'], definition: 'In some languages, ways of speaking differ with gender, for instance in word endings or vocabulary.', example: { languageId: 'karaja', text: 'Karajá women pronounce the sound k in many words where men leave it out.' } },
      { term: 'Lingua franca', wiki: 'Lingua_franca', definition: 'A language used between people who do not share a native language, for example in trade.', example: { languageId: 'ternate', text: 'Ternate, the language of a sultanate, was once a lingua franca and influenced many languages around it.' } },
      { term: 'Whistled language', wiki: 'Whistled_language', definition: 'Speech imitated by whistling, which carries further than the voice, for example across mountains or dense forest.', example: { languageId: 'abau', text: 'Abau, in Papua New Guinea, is reported to have a whistled form.' } },
    ],
  },
  {
    id: 'origins',
    title: 'Origins and relatives',
    terms: [
      { term: 'Creole', wiki: 'Creole_language', traits: ['Creole'], definition: 'A full language that grew out of contact between languages and gained its own native speakers.', example: { languageId: 'palenquero', text: 'Palenquero is based on Spanish and strongly influenced by Kikongo, a language of Central Africa.' } },
      { term: 'Dialect continuum', wiki: 'Dialect_continuum', definition: 'A chain of varieties where neighbours understand each other, but those far apart may not.', example: { languageId: 'inuktitut-8a', text: 'Innu-aimun is part of the Cree–Montagnais–Naskapi dialect continuum.' } },
      { term: 'Language isolate', wiki: 'Language_isolate', traits: ['Language Isolate'], definition: 'A language with no demonstrable relationship to any other.' },
      { term: 'Mixed language', wiki: 'Mixed_language', definition: 'A language that arose among bilinguals and combines parts of two languages, such as verbs from one and nouns from the other.', example: { languageId: 'michif', text: 'Michif combines Cree verbs with French nouns.' } },
    ],
  },
  {
    id: 'revival',
    title: 'Decline and revival',
    terms: [
      { term: 'Language death', wiki: 'Language_death', definition: 'A language loses its last native speaker. It counts as extinct when nobody knows it, not even as a second language.', example: { languageId: 'eyak', text: 'The last native speaker of Eyak, Marie Smith Jones, died in 2008.' } },
      { term: 'Language immersion', wiki: 'Language_immersion', definition: 'Teaching school subjects in the language being learned, not only teaching the language itself.', example: { languageId: 'yuchi', text: 'At the Yuchi Immersion School, English is not spoken.' } },
      { term: 'Language nest', wiki: 'Language_nest', definition: 'Early-childhood immersion run with older speakers, first developed for Māori in New Zealand.', example: { languageId: 'miriwoong', text: 'The Miriwoong language nest reaches around 300 children a week.' } },
      { term: 'Language revitalization', wiki: 'Language_revitalization', definition: 'Efforts to halt or reverse the decline of a language, or to revive one that is no longer spoken.', example: { languageId: 'barngarla', text: 'Barngarla is being revived from a dictionary recorded in 1844.' } },
      { term: 'Language shift', wiki: 'Language_shift', definition: 'A community gradually moves from its own language to another, often one seen as having higher status.', example: { languageId: 'dazawa', text: 'Only elderly speakers still use Daza. Others have shifted to Hausa.' } },
      { term: 'Semi-speaker', wiki: 'Speaker_types', definition: 'Someone who learned a threatened language only in part, often while the community was moving to another one.', example: { languageId: 'thao-8a', text: 'Four elderly first-language speakers of Thao and some semi-speakers were reported in 2021.' } },
    ],
  },
];

export const GLOSSARY: Term[] = GLOSSARY_TOPICS.flatMap((topic) => topic.terms);

/** The anchor of a term on the glossary page. */
export const termId = (term: string) => `term-${term.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;

export const termForTrait = (trait: string) => GLOSSARY.find((t) => t.traits?.includes(trait));
