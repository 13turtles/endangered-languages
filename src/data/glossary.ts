// Short definitions in our own words, checked against the introduction of the linked
// Wikipedia article. `traits` are the characteristic tags a term explains.
export interface Term {
  term: string;
  definition: string;
  /** Wikipedia article title. */
  wiki: string;
  traits?: string[];
}

export const GLOSSARY: Term[] = [
  { term: 'Agglutinative language', wiki: 'Agglutinative_language', traits: ['Agglutinative'], definition: 'Words are built by stringing word parts together, each usually carrying one meaning and hardly changing shape.' },
  { term: 'Avoidance speech', wiki: 'Avoidance_speech', traits: ['Avoidance speech register'], definition: 'A restricted way of speaking used in the presence of, or about, certain relatives or in certain situations.' },
  { term: 'Brahmi script', wiki: 'Brahmi_script', traits: ['Brahmi script'], definition: 'An ancient writing system of India, the ancestor of many scripts used in South and Southeast Asia today.' },
  { term: 'Classifier', wiki: 'Classifier_(linguistics)', traits: ['Classifier verb stems', 'Classifier suffixes'], definition: 'A word or word part that sorts things by a property such as shape or animacy. Some languages build this into nouns, others into verbs.' },
  { term: 'Click consonant', wiki: 'Click_consonant', traits: ['Click consonants'], definition: 'A speech sound like the English "tsk tsk", used as an ordinary consonant, mostly in languages of southern and eastern Africa.' },
  { term: 'Consonant gradation', wiki: 'Consonant_gradation', traits: ['Consonant gradation'], definition: 'A pattern in some Uralic languages where a consonant inside a word changes between a stronger and a weaker form.' },
  { term: 'Consonant mutation', wiki: 'Consonant_mutation', traits: ['Initial consonant mutation'], definition: 'A consonant changes depending on the grammar around it. In Celtic languages this often happens to the first sound of a word.' },
  { term: 'Creole', wiki: 'Creole_language', traits: ['Creole'], definition: 'A full language that grew out of contact between languages and gained its own native speakers.' },
  { term: 'Cuneiform', wiki: 'Cuneiform', traits: ['Cuneiform script'], definition: 'A writing system of the ancient Near East, made of wedge-shaped marks.' },
  { term: 'Dialect continuum', wiki: 'Dialect_continuum', definition: 'A chain of varieties where neighbours understand each other, but those far apart may not.' },
  { term: 'Endonym and exonym', wiki: 'Endonym_and_exonym', definition: 'An endonym is the name a community uses for itself or its language. An exonym is a name given by outsiders.' },
  { term: 'Ergative alignment', wiki: 'Ergative%E2%80%93absolutive_alignment', traits: ['Ergative alignment'], definition: 'The "she" in "she sleeps" is treated like the "her" in "I see her", and differently from the one doing something to someone.' },
  { term: 'Evidentiality', wiki: 'Evidentiality', traits: ['Evidentiality'], definition: 'Grammar that marks how you know something, for example whether you saw it or heard about it.' },
  { term: 'Exogamy', wiki: 'Exogamy', traits: ['Exogamous language groups'], definition: 'A custom of marrying outside your own group. Where groups are defined by language, households become multilingual.' },
  { term: 'Glottalized consonant', wiki: 'Glottalization', traits: ['Glottalized consonants'], definition: 'A consonant made while the vocal folds close, partly or fully.' },
  { term: 'Grammatical gender and noun classes', wiki: 'Noun_class', traits: ['No grammatical gender', 'Gendered noun classes'], definition: 'Nouns are sorted into classes, such as masculine and feminine, that other words have to match. Many languages have none.' },
  { term: 'Language and gender', wiki: 'Language_and_gender', traits: ['Gendered speech registers'], definition: 'In some languages, ways of speaking differ with gender, for instance in word endings or vocabulary.' },
  { term: 'Language death', wiki: 'Language_death', definition: 'A language loses its last native speaker. It counts as extinct when nobody knows it, not even as a second language.' },
  { term: 'Language immersion', wiki: 'Language_immersion', definition: 'Teaching school subjects in the language being learned, not only teaching the language itself.' },
  { term: 'Language isolate', wiki: 'Language_isolate', traits: ['Language Isolate'], definition: 'A language with no demonstrable relationship to any other.' },
  { term: 'Language nest', wiki: 'Language_nest', definition: 'Early-childhood immersion run with older speakers, first developed for Māori in New Zealand.' },
  { term: 'Language revitalization', wiki: 'Language_revitalization', definition: 'Efforts to halt or reverse the decline of a language, or to revive one that is no longer spoken.' },
  { term: 'Language shift', wiki: 'Language_shift', definition: 'A community gradually moves from its own language to another, often one seen as having higher status.' },
  { term: 'Lexicon', wiki: 'Lexicon', traits: ['German lexicon', 'Germanic lexicon'], definition: 'The vocabulary of a language. "German lexicon" means most words come from German.' },
  { term: 'Lingua franca', wiki: 'Lingua_franca', definition: 'A language used between people who do not share a native language, for example in trade.' },
  { term: 'Loanword', wiki: 'Loanword', definition: 'A word taken over from another language.' },
  { term: 'Mixed language', wiki: 'Mixed_language', definition: 'A language that arose among bilinguals and combines parts of two languages, such as verbs from one and nouns from the other.' },
  { term: 'Nasal vowel', wiki: 'Nasal_vowel', traits: ['Nasalized vowels'], definition: 'A vowel where air flows out through the nose as well as the mouth.' },
  { term: 'Noun incorporation', wiki: 'Incorporation_(linguistics)', traits: ['Incorporating nouns'], definition: 'A noun joins a verb to form one word, as if "to berry-pick" were the normal way to say it.' },
  { term: 'Numeral', wiki: 'Numeral_(linguistics)', traits: ['No numerals'], definition: 'A word or phrase for a numerical quantity, such as "two".' },
  { term: 'Pharyngeal consonant', wiki: 'Pharyngeal_consonant', traits: ['Pharyngeal consonants'], definition: 'A consonant made deep in the throat.' },
  { term: 'Phoneme inventory', wiki: 'Phoneme', traits: ['Small phoneme inventory', 'Extreme consonant inventory (84 consonants)'], definition: 'A phoneme is a sound that tells words apart. The inventory is the set of them a language has.' },
  { term: 'Phonology', wiki: 'Phonology', traits: ['Brythonic phonology', 'Complex phonology'], definition: 'How a language organises its sounds. Brythonic is the branch of Celtic that includes Welsh, Cornish and Breton.' },
  { term: 'Polysynthetic language', wiki: 'Polysynthetic_language', traits: ['Polysynthetic'], definition: 'Words are made of many meaningful parts, so one long word can say what English needs a sentence for.' },
  { term: 'Reduplication', wiki: 'Reduplication', traits: ['Reduplication'], definition: 'Repeating a word, or part of it, to change its meaning.' },
  { term: 'Right-to-left script', wiki: 'Writing_system', traits: ['Right-to-left script'], definition: 'A writing system whose lines run from right to left.' },
  { term: 'Semi-speaker', wiki: 'Speaker_types', definition: 'Someone who learned a threatened language only in part, often while the community was moving to another one.' },
  { term: 'Stød', wiki: 'St%C3%B8d', traits: ['Stød-like creaky tone'], definition: 'A creaky-voice feature known from Danish, which can also sound like a catch in the throat.' },
  { term: 'Syllabary', wiki: 'Syllabary', definition: 'A writing system whose signs stand for syllables, not for single sounds.' },
  { term: 'Syllable', wiki: 'Syllable', traits: ['Open syllables'], definition: 'A unit of sound usually built around a vowel. An open syllable ends in that vowel.' },
  { term: 'Tone', wiki: 'Tone_(linguistics)', traits: ['Tone system', 'No tone'], definition: 'Pitch tells words apart: the same sounds with a different pitch mean something else.' },
  { term: 'Vowel harmony', wiki: 'Vowel_harmony', traits: ['Vowel harmony'], definition: 'Vowels within a word adjust to match each other.' },
  { term: 'Vowel length', wiki: 'Vowel_length', traits: ['Vowel length contrast'], definition: 'Whether a vowel is short or long can change the meaning of a word.' },
  { term: 'Whistled language', wiki: 'Whistled_language', definition: 'Speech imitated by whistling, which carries further than the voice, for example across mountains or dense forest.' },
  { term: 'Word order', wiki: 'Word_order', traits: ['SOV word order', 'VSO word order', 'SVO word order', 'OVS word order', 'OSV word order', 'VOS word order', 'Free word order'], definition: 'The usual order of subject (S), verb (V) and object (O). English is SVO; in "free" order it can vary.' },
];

/** The anchor of a term on the glossary page. */
export const termId = (term: string) => `term-${term.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;

export const termForTrait = (trait: string) => GLOSSARY.find((t) => t.traits?.includes(trait));
