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
    imageUrl: '/illustrations/tempera-santa-chiara.svg',
    imageAlt:
      'Miniatura devozionale a tempera dedicata a Santa Chiara d’Assisi con ostensorio dorato e rami d’ulivo',
  },
  {
    id: 'san-tommaso-aquino',
    author: 'San Tommaso d’Aquino',
    title: 'Santo · Dottore della Chiesa',
    quote:
      'Amare è volere il bene di qualcuno.',
    source: 'Summa Theologiae',
    imageUrl: '/illustrations/tempera-san-tommaso-aquino.svg',
    imageAlt:
      'Miniatura devozionale a tempera dedicata a San Tommaso d’Aquino con sole dorato della sapienza e libro aperto',
  },
  {
    id: 'santa-teresa-avila',
    author: 'Santa Teresa d’Avila',
    title: 'Santa · Dottore della Chiesa',
    quote:
      'Nulla ti turbi, nulla ti spaventi: tutto passa, solo Dio non cambia.',
    source: 'Poesie spirituali',
    imageUrl: '/illustrations/tempera-santa-teresa-avila.svg',
    imageAlt:
      'Miniatura devozionale a tempera dedicata a Santa Teresa d’Avila con colomba bianca dello Spirito e pergamena',
  },
  {
    id: 'santa-teresa-lisieux',
    author: 'Santa Teresa di Lisieux',
    title: 'Santa · Dottore della Chiesa',
    quote:
      'Nel cuore della Chiesa, mia Madre, io sarò l’amore.',
    source: 'Storia di un’anima',
    imageUrl: '/illustrations/tempera-santa-teresa-lisieux.svg',
    imageAlt:
      'Miniatura devozionale a tempera dedicata a Santa Teresa di Lisieux con croce lignea e rose tenui',
  },
  {
    id: 'san-giovanni-bosco',
    author: 'San Giovanni Bosco',
    title: 'Santo · Fondatore dei Salesiani',
    quote:
      'La santità consiste nello stare molto allegri e nel compiere bene i propri doveri.',
    source: 'Scritti educativi',
    imageUrl: '/illustrations/tempera-san-giovanni-bosco.svg',
    imageAlt:
      'Miniatura devozionale a tempera dedicata a San Giovanni Bosco con cupola di Maria Ausiliatrice e Vangelo aperto',
  },
  {
    id: 'san-filippo-neri',
    author: 'San Filippo Neri',
    title: 'Santo · Apostolo di Roma',
    quote:
      'State buoni, se potete; la gioia del cuore apre le porte alla grazia di Dio.',
    source: 'Detti e memorie dell’Oratorio',
    imageUrl: '/illustrations/tempera-san-filippo-neri.svg',
    imageAlt:
      'Miniatura devozionale a tempera dedicata a San Filippo Neri con cuore ardente, fiamma dorata e giglio bianco',
  },
  {
    id: 'san-giuseppe',
    author: 'San Giuseppe',
    title: 'Santo · Custode della Sacra Famiglia',
    quote:
      'Nel silenzio fedele del lavoro quotidiano si custodisce il dono più grande di Dio.',
    source: 'Tradizione spirituale su San Giuseppe',
    imageUrl: '/illustrations/tempera-san-giuseppe.svg',
    imageAlt:
      'Miniatura devozionale a tempera dedicata a San Giuseppe con bastone fiorito di gigli e squadra da falegname',
  },
  {
    id: 'san-pietro-apostolo',
    author: 'San Pietro Apostolo',
    title: 'Santo · Primo Papa della Chiesa',
    quote:
      'Signore, da chi andremo? Tu hai parole di vita eterna.',
    source: 'Vangelo secondo Giovanni, 6,68',
    imageUrl: '/illustrations/tempera-san-pietro.svg',
    imageAlt:
      'Miniatura devozionale a tempera dedicata a San Pietro con le chiavi incrociate in oro antico e argento',
  },
  {
    id: 'san-paolo-tarso',
    author: 'San Paolo di Tarso',
    title: 'Santo · Apostolo delle genti',
    quote:
      'La carità è magnanima, benevola è la carità; tutto copre, tutto crede, tutto spera, tutto sopporta.',
    source: 'Prima Lettera ai Corinzi, 13',
    imageUrl: '/illustrations/tempera-san-paolo.svg',
    imageAlt:
      'Miniatura devozionale a tempera dedicata a San Paolo con pergamena delle lettere e spada della Parola',
  },
  {
    id: 'san-paolo-vi',
    author: 'San Paolo VI',
    title: 'Papa · 1963–1978',
    quote:
      'L’uomo contemporaneo ascolta più volentieri i testimoni che i maestri, o se ascolta i maestri lo fa perché sono testimoni.',
    source: 'Evangelii Nuntiandi, 1975',
    imageUrl: '/illustrations/tempera-san-paolo-vi.svg',
    imageAlt:
      'Miniatura devozionale a tempera dedicata a San Paolo VI con ferula pastorale e cupola di San Pietro',
  },
  {
    id: 'san-gregorio-magno',
    author: 'San Gregorio Magno',
    title: 'Papa · 590–604 · Dottore della Chiesa',
    quote:
      'La prova dell’amore è la concretezza delle opere: dove c’è amore vero, esso opera grandi cose.',
    source: 'Omelie sui Vangeli',
    imageUrl: '/illustrations/tempera-san-gregorio-magno.svg',
    imageAlt:
      'Miniatura devozionale a tempera dedicata a San Gregorio Magno con foglio di canto gregoriano e colomba bianca',
  },
  {
    id: 'san-leone-magno',
    author: 'San Leone Magno',
    title: 'Papa · 440–461 · Dottore della Chiesa',
    quote:
      'Riconosci, cristiano, la tua dignità e, reso partecipe della natura divina, cammina nella luce.',
    source: 'Discorso sul Natale',
    imageUrl: '/illustrations/tempera-san-leone-magno.svg',
    imageAlt:
      'Miniatura devozionale a tempera dedicata a San Leone Magno con mitria, pastorale dorato e colonne romane',
  },
  {
    id: 'san-francesco-sales',
    author: 'San Francesco di Sales',
    title: 'Santo · Vescovo e Dottore della Chiesa',
    quote:
      'Fiorisci là dove Dio ti ha piantato, con dolcezza, pazienza e serenità di cuore.',
    source: 'Introduzione alla vita devota',
    imageUrl: '/illustrations/tempera-san-francesco-sales.svg',
    imageAlt:
      'Miniatura devozionale a tempera dedicata a San Francesco di Sales con ghirlanda fiorita, cuore tenue e croce dorata',
  },
  {
    id: 'sant-ignazio-loyola',
    author: 'Sant’Ignazio di Loyola',
    title: 'Santo · Fondatore della Compagnia di Gesù',
    quote:
      'Agisci come se tutto dipendesse da te, sapendo poi che in realtà tutto dipende da Dio.',
    source: 'Tradizione degli Esercizi Spirituali',
    imageUrl: '/illustrations/tempera-sant-ignazio-loyola.svg',
    imageAlt:
      'Miniatura devozionale a tempera dedicata a Sant’Ignazio di Loyola con raggiera dorata IHS e libro aperto',
  },
  {
    id: 'san-massimiliano-kolbe',
    author: 'San Massimiliano Kolbe',
    title: 'Santo · Frate francescano e martire',
    quote:
      'Solo l’amore crea: l’odio non costruisce nulla, mentre il dono di sé rinnova il mondo.',
    source: 'Scritti spirituali',
    imageUrl: '/illustrations/tempera-san-massimiliano-kolbe.svg',
    imageAlt:
      'Miniatura devozionale a tempera dedicata a San Massimiliano Kolbe con le due corone bianca e rosata e il cingolo francescano',
  },
  {
    id: 'santa-gianna-beretta-molla',
    author: 'Santa Gianna Beretta Molla',
    title: 'Santa · Medico e madre di famiglia',
    quote:
      'Il segreto della felicità è vivere momento per momento e ringraziare il Signore di tutto ciò che nella sua bontà ci manda.',
    source: 'Lettere alla famiglia',
    imageUrl: '/illustrations/tempera-santa-gianna-molla.svg',
    imageAlt:
      'Miniatura devozionale a tempera dedicata a Santa Gianna Beretta Molla con medaglione floreale in toni tenui e croce',
  },
  {
    id: 'san-carlo-borromeo',
    author: 'San Carlo Borromeo',
    title: 'Santo · Arcivescovo di Milano',
    quote:
      'Le anime si conquistano in ginocchio, con la preghiera umile e la carità operosa.',
    source: 'Scritti pastorali',
    imageUrl: '/illustrations/tempera-san-carlo-borromeo.svg',
    imageAlt:
      'Miniatura devozionale a tempera dedicata a San Carlo Borromeo con croce processionale dorata e corona Humilitas',
  },
  {
    id: 'santa-bernadette-soubirous',
    author: 'Santa Bernadette Soubirous',
    title: 'Santa · Veggente di Lourdes',
    quote:
      'Non sono incaricata di farvelo credere, ma soltanto di dirvelo con cuore semplice e sincero.',
    source: 'Memorie di Lourdes',
    imageUrl: '/illustrations/tempera-santa-bernadette.svg',
    imageAlt:
      'Miniatura devozionale a tempera dedicata a Santa Bernadette con arco della grotta di Lourdes, rosa chiara e rosario',
  },
] as const;
