export interface SpiritualThought {
  id: string;
  author: string;
  title: string;
  quote: string;
  source: string;
  imageUrl: string;
  imageAlt: string;
}

export const SPIRITUAL_THOUGHTS: readonly SpiritualThought[] = [
  {
    id: 'san-francesco-assisi',
    author: 'San Francesco d’Assisi',
    title: 'Santo · Patrono d’Italia',
    quote:
      'Signore, fa’ di me uno strumento della tua pace: dove è odio, fa’ ch’io porti amore; dove è offesa, il perdono.',
    source: 'Tradizione francescana della Preghiera semplice',
    imageUrl: '/src/assets/images/tempera_san_francesco_1797247556312.webp',
    imageAlt:
      'Dipinto a tempera in toni tenui di San Francesco d’Assisi in preghiera con aureola dorata e ramo d’ulivo',
  },
  {
    id: 'san-giovanni-paolo-ii',
    author: 'San Giovanni Paolo II',
    title: 'Papa · 1978–2005',
    quote:
      'Non abbiate paura! Aprite, anzi, spalancate le porte a Cristo.',
    source: 'Omelia di inizio pontificato, 22 ottobre 1978',
    imageUrl: '/src/assets/images/tempera_giovanni_paolo_ii_1797247560383.webp',
    imageAlt:
      'Dipinto a tempera in toni tenui di San Giovanni Paolo II con stola dorata e aureola su fondo avorio',
  },
  {
    id: 'santa-teresa-calcutta',
    author: 'Santa Teresa di Calcutta',
    title: 'Santa · Fondatrice delle Missionarie della Carità',
    quote:
      'Non tutti possiamo fare grandi cose, ma possiamo fare piccole cose con grande amore.',
    source: 'Scritti e pensieri spirituali',
    imageUrl: '/src/assets/images/tempera_teresa_calcutta_1797247560690.webp',
    imageAlt:
      'Dipinto a tempera in toni tenui di Santa Teresa di Calcutta con mani giunte in preghiera su fondo pergamena',
  },
  {
    id: 'san-pio-pietrelcina',
    author: 'San Pio da Pietrelcina',
    title: 'Santo · Frate cappuccino',
    quote:
      'Prega, spera e non agitarti. L’agitazione non giova a nulla: Dio è misericordioso e ascolterà la tua preghiera.',
    source: 'Epistolario spirituale',
    imageUrl: '/src/assets/images/tempera_padre_pio_1797247561416.webp',
    imageAlt:
      'Dipinto a tempera in toni tenui di San Pio da Pietrelcina con il rosario tra le mani e aureola dorata',
  },
  {
    id: 'santa-caterina-siena',
    author: 'Santa Caterina da Siena',
    title: 'Santa · Dottore della Chiesa e Patrona d’Italia',
    quote:
      'Se sarete quello che dovete essere, metterete fuoco in tutto il mondo.',
    source: 'Lettera 368',
    imageUrl: '/src/assets/images/tempera_caterina_siena_1797247562310.webp',
    imageAlt:
      'Dipinto a tempera senese in toni tenui di Santa Caterina da Siena con giglio bianco e aureola dorata',
  },
  {
    id: 'san-giovanni-xxiii',
    author: 'San Giovanni XXIII',
    title: 'Papa · 1958–1963',
    quote:
      'Tornando a casa, troverete i bambini: date una carezza ai vostri bambini e dite: questa è la carezza del Papa.',
    source: 'Discorso della Luna, 11 ottobre 1962',
    imageUrl: '/src/assets/images/tempera_giovanni_xxiii_1797247562776.webp',
    imageAlt:
      'Dipinto a tempera in toni tenui di San Giovanni XXIII con cupola di San Pietro sullo sfondo e aureola dorata',
  },
  {
    id: 'sant-antonio-padova',
    author: 'Sant’Antonio di Padova',
    title: 'Santo · Dottore della Chiesa',
    quote:
      'Le azioni parlano più delle parole; lascia che le tue parole insegnino e le tue azioni parlino.',
    source: 'Sermoni',
    imageUrl: '/src/assets/images/tempera_sant_antonio_padova_1797247883789.webp',
    imageAlt:
      'Dipinto a tempera in toni tenui di Sant’Antonio di Padova con giglio bianco e libro aperto su tavola avorio',
  },
  {
    id: 'santa-rita-cascia',
    author: 'Santa Rita da Cascia',
    title: 'Santa · Religiosa agostiniana',
    quote:
      'La pace del cuore nasce dall’abbandono fiducioso in Dio e dal perdono che guarisce ogni ferita.',
    source: 'Tradizione spirituale agostiniana di Cascia',
    imageUrl: '/src/assets/images/tempera_santa_rita_cascia_1797247889454.webp',
    imageAlt:
      'Dipinto a tempera umbra in toni tenui di Santa Rita da Cascia con una rosa tenue tra le mani',
  },
  {
    id: 'san-benedetto-norcia',
    author: 'San Benedetto da Norcia',
    title: 'Santo · Patrono d’Europa',
    quote:
      'Nulla assolutamente anteporre all’amore di Cristo.',
    source: 'Regola di San Benedetto, cap. IV',
    imageUrl: '/src/assets/images/tempera_san_benedetto_1797247889089.webp',
    imageAlt:
      'Dipinto a tempera in toni tenui di San Benedetto da Norcia con croce e libro della Regola sotto un chiostro',
  },
  {
    id: 'sant-agostino-ippona',
    author: 'Sant’Agostino d’Ippona',
    title: 'Santo · Vescovo e Dottore della Chiesa',
    quote:
      'Ci hai fatti per te, Signore, e il nostro cuore è inquieto finché non riposa in te.',
    source: 'Confessioni, Libro I',
    imageUrl: '/src/assets/images/tempera_sant_agostino_1797247886429.webp',
    imageAlt:
      'Dipinto a tempera in toni tenui di Sant’Agostino con mitria vescovile, pastorale e pergamena',
  },
  {
    id: 'papa-benedetto-xvi',
    author: 'Papa Benedetto XVI',
    title: 'Papa · 2005–2013',
    quote:
      'Chi fa entrare Cristo non perde nulla, nulla, assolutamente nulla di ciò che rende la vita libera, bella e grande.',
    source: 'Omelia di inizio pontificato, 24 aprile 2005',
    imageUrl: '/src/assets/images/tempera_benedetto_xvi_1797247892687.webp',
    imageAlt:
      'Dipinto a tempera in toni tenui di Papa Benedetto XVI con stola dorata ricamata su fondo chiaro',
  },
  {
    id: 'papa-francesco',
    author: 'Papa Francesco',
    title: 'Papa · 2013–2025',
    quote:
      'La misericordia è la via che unisce Dio e l’uomo, perché apre il cuore alla speranza di essere amati per sempre.',
    source: 'Misericordiae Vultus, 2015',
    imageUrl: '/src/assets/images/tempera_papa_francesco_1797247891092.webp',
    imageAlt:
      'Dipinto a tempera in toni tenui di Papa Francesco con croce pettorale in argento e sorriso sereno',
  },
  {
    id: 'santa-chiara-assisi',
    author: 'Santa Chiara d’Assisi',
    title: 'Santa · Fondatrice delle Clarisse',
    quote:
      'Guarda ogni giorno questo specchio, che è Cristo, e in esso contempla incessantemente il tuo volto.',
    source: 'Quarta Lettera ad Agnese di Praga',
    imageUrl: '/src/assets/images/tempera_santa_chiara_1797248545710.webp',
    imageAlt:
      'Dipinto a tempera umbra in toni tenui di Santa Chiara d’Assisi con ostensorio dorato tra le mani',
  },
  {
    id: 'san-tommaso-aquino',
    author: 'San Tommaso d’Aquino',
    title: 'Santo · Dottore della Chiesa',
    quote:
      'Amare è volere il bene di qualcuno.',
    source: 'Summa Theologiae',
    imageUrl: '/src/assets/images/tempera_san_tommaso_aquino_1797248546433.webp',
    imageAlt:
      'Dipinto a tempera in toni tenui di San Tommaso d’Aquino con il sole dorato sul petto e il libro aperto',
  },
  {
    id: 'santa-teresa-avila',
    author: 'Santa Teresa d’Avila',
    title: 'Santa · Dottore della Chiesa',
    quote:
      'Nulla ti turbi, nulla ti spaventi: tutto passa, solo Dio non cambia.',
    source: 'Poesie spirituali',
    imageUrl: '/src/assets/images/tempera_santa_teresa_avila_1797248549171.webp',
    imageAlt:
      'Dipinto a tempera in toni tenui di Santa Teresa d’Avila con penna d’oca, libro e colomba bianca dello Spirito',
  },
  {
    id: 'santa-teresa-lisieux',
    author: 'Santa Teresa di Lisieux',
    title: 'Santa · Dottore della Chiesa',
    quote:
      'Nel cuore della Chiesa, mia Madre, io sarò l’amore.',
    source: 'Storia di un’anima',
    imageUrl: '/src/assets/images/tempera_santa_teresa_lisieux_1797248549438.webp',
    imageAlt:
      'Dipinto a tempera in toni tenui di Santa Teresa di Lisieux con piccolo crocifisso e rose tenui tra le mani',
  },
  {
    id: 'san-giovanni-bosco',
    author: 'San Giovanni Bosco',
    title: 'Santo · Fondatore dei Salesiani',
    quote:
      'La santità consiste nello stare molto allegri e nel compiere bene i propri doveri.',
    source: 'Scritti educativi',
    imageUrl: '/src/assets/images/tempera_san_giovanni_bosco_1797248550410.webp',
    imageAlt:
      'Dipinto a tempera in toni tenui di San Giovanni Bosco con sorriso paterno e aureola dorata su fondo chiaro',
  },
  {
    id: 'san-paolo-vi',
    author: 'San Paolo VI',
    title: 'Papa · 1963–1978',
    quote:
      'L’uomo contemporaneo ascolta più volentieri i testimoni che i maestri, o se ascolta i maestri lo fa perché sono testimoni.',
    source: 'Evangelii Nuntiandi, 1975',
    imageUrl: '/src/assets/images/tempera_san_paolo_vi_1797248548650.webp',
    imageAlt:
      'Dipinto a tempera in toni tenui di San Paolo VI con stola dorata, mani giunte in preghiera e aureola',
  },
] as const;
