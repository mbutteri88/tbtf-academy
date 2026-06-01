/* ============================================================
   TBTF ACADEMY — lessons.js
   Contenuti "pro": ogni lezione ha
     - meta (icona, titolo, durata, xp)
     - intro (gancio)
     - sections[]  { title, body[], example?, note? }
     - takeaways[] (punti chiave finali)
     - quiz[]      { q, opts[], correct, why }
   Tutto a scopo didattico — NON è consulenza finanziaria.
   ============================================================ */
window.LESSONS = {

  /* ───────────────── 1 ───────────────── */
  '1': {
    icon: '💰', title: 'Perché i soldi contano', xp: 60, time: '14 min',
    intro: "La libertà finanziaria non è roba da ricchi. È roba da chi conosce le regole del gioco — e decide di giocarci con consapevolezza.",
    sections: [
      {
        title: 'Il denaro è uno strumento, non un fine',
        body: [
          "Il primo errore mentale è trattare il denaro come un obiettivo in sé. Non lo è: è uno strumento neutro che amplifica ciò che già sei. Nelle mani di chi ha un piano, compra tempo e opzioni; nelle mani di chi non ce l'ha, evapora.",
          "Il vero obiettivo della finanza personale non è \"avere tanti soldi\", ma aumentare la tua libertà di scelta: poter dire di no a un lavoro tossico, reggere un imprevisto senza panico, scegliere come spendere il tuo tempo."
        ],
        example: "Due persone guadagnano 2.000 €/mese. La prima spende 2.000 e vive con l'acqua alla gola. La seconda spende 1.500 e investe 500: dopo 10 anni al 6% annuo ha circa 82.000 €. Stesso stipendio, libertà completamente diversa."
      },
      {
        title: "L'inflazione: il nemico silenzioso",
        body: [
          "I soldi fermi non sono \"al sicuro\": perdono valore ogni anno. L'inflazione è l'aumento generale dei prezzi, e riduce quanto puoi comprare con gli stessi euro.",
          "Con un'inflazione del 3% annuo, 10.000 € fermi sul conto valgono in potere d'acquisto circa 7.400 € dopo 10 anni. Non hai perso euro sul saldo, ma hai perso un quarto della tua capacità di spesa."
        ],
        note: "Tenere tutto liquido è una scelta, non l'assenza di una scelta. E ha un costo."
      },
      {
        title: 'Il tempo è la leva più potente',
        body: [
          "L'interesse composto è il rendimento che matura non solo sul capitale iniziale, ma anche sui rendimenti già accumulati. È una valanga: lenta all'inizio, inarrestabile col tempo.",
          "Per questo iniziare presto, anche con poco, batte iniziare tardi con molto. Il fattore che non puoi recuperare è il tempo."
        ],
        example: "Anna investe 200 €/mese dai 25 ai 35 anni (10 anni, 24.000 € versati) e poi smette. Marco inizia a 35 e versa 200 €/mese fino a 65 (30 anni, 72.000 € versati). Al 7% annuo, a 65 anni Anna ha più soldi di Marco — pur avendo versato un terzo. Il tempo ha fatto il lavoro."
      }
    ],
    takeaways: [
      "Il denaro è uno strumento per comprare libertà di scelta, non un traguardo.",
      "L'inflazione erode i soldi fermi: il rischio zero non esiste.",
      "L'interesse composto premia chi inizia presto, anche con poco.",
      "La differenza tra chi costruisce ricchezza e chi no è spesso solo conoscenza e costanza."
    ],
    quiz: [
      { q: "Qual è l'obiettivo di fondo della finanza personale?",
        opts: ["Accumulare il più possibile", "Comprare libertà di scelta", "Battere il mercato ogni anno", "Spendere meno di tutti"],
        correct: 1, why: "Il denaro è un mezzo: l'obiettivo è ampliare le tue opzioni di vita, non accumulare per accumulare." },
      { q: "Con inflazione al 3%, 10.000 € fermi per 10 anni in potere d'acquisto valgono circa…",
        opts: ["10.000 €", "7.400 €", "13.000 €", "5.000 €"],
        correct: 1, why: "Il potere d'acquisto scende di circa il 26% in 10 anni al 3%: restano circa 7.400 € di capacità di spesa." },
      { q: "Cos'è l'interesse composto?",
        opts: ["Interesse solo sul capitale iniziale", "Interesse anche sui rendimenti già maturati", "Una tassa sugli investimenti", "Il rendimento garantito dalla banca"],
        correct: 1, why: "Il composto matura sul capitale E sui rendimenti precedenti: è l'effetto valanga che premia il tempo." },
      { q: "Perché chi inizia presto con poco spesso batte chi inizia tardi con molto?",
        opts: ["Perché versa di più", "Perché il tempo moltiplica i rendimenti composti", "Perché paga meno tasse", "È solo fortuna"],
        correct: 1, why: "Più anni di capitalizzazione = più cicli di composto. Il tempo è la variabile che non si recupera." }
    ]
  },

  /* ───────────────── 2 ───────────────── */
  '2': {
    icon: '📊', title: 'Entrate, Uscite & Surplus', xp: 60, time: '13 min',
    intro: "Il budget non è una prigione. È la mappa che ti dice dove stanno andando i tuoi soldi — e dove vuoi che vadano.",
    sections: [
      {
        title: "L'equazione che regge tutto",
        body: [
          "La finanza personale parte da una sola equazione: Entrate − Uscite = Surplus. Il surplus è il carburante di ogni obiettivo: fondo d'emergenza, investimenti, acquisti importanti. Senza surplus, non si costruisce nulla.",
          "Puoi agire su due leve: alzare le entrate (più difficile e lento) o abbassare le uscite (più rapido e sotto il tuo controllo). I migliori risultati arrivano lavorando su entrambe, ma il controllo delle uscite è dove inizi a vincere subito."
        ],
        example: "Stipendio 1.800 €. Spese 1.650 € → surplus 150 € (8%). Tagliando 200 € di spese evitabili, il surplus diventa 350 € (19%): più che raddoppiato senza guadagnare un euro in più."
      },
      {
        title: 'La regola 50-30-20 (come punto di partenza)',
        body: [
          "Un'allocazione classica per orientarsi: 50% alle necessità (casa, bollette, cibo, trasporti), 30% agli sfizi (svago, ristoranti, abbonamenti), 20% a risparmio e investimenti.",
          "Non è una legge divina: è un riferimento da adattare. Chi vive in città care può stare al 60/20/20; chi punta forte all'indipendenza può spingere il risparmio al 30-40%."
        ],
        note: "La percentuale giusta è quella sostenibile nel tempo. Un piano troppo rigido che molli dopo un mese vale meno di uno realistico che tieni per anni."
      },
      {
        title: 'Tracciare prima di tagliare',
        body: [
          "Non puoi gestire ciò che non misuri. Prima di tagliare, traccia ogni uscita per 30 giorni: emergono pattern che non ti aspetti (i piccoli acquisti ricorrenti pesano più di quanto credi).",
          "Distingui spese fisse (affitto, abbonamenti) da variabili (svago, extra). Le fisse si ottimizzano una volta e risparmiano per sempre; le variabili richiedono disciplina continua."
        ],
        example: "Un caffè al bar da 1,20 € ogni giorno lavorativo = ~26 €/mese = ~312 €/anno. Tre abbonamenti dimenticati da 10 € = 360 €/anno. Sono i 'piccoli' a fare il danno grosso."
      }
    ],
    takeaways: [
      "Entrate − Uscite = Surplus: il surplus è il motore di ogni obiettivo.",
      "Agisci su entrambe le leve, ma le uscite sono sotto il tuo controllo immediato.",
      "Il 50-30-20 è un punto di partenza, da adattare alla tua realtà.",
      "Traccia 30 giorni prima di tagliare: le spese ricorrenti pesano più di quanto sembri."
    ],
    quiz: [
      { q: "Qual è la formula base del budget?",
        opts: ["Entrate × Uscite = Surplus", "Entrate − Uscite = Surplus", "Uscite − Entrate = Surplus", "Surplus − Entrate = Uscite"],
        correct: 1, why: "Entrate meno uscite dà il surplus, il carburante di risparmio e investimenti." },
      { q: "Quale leva è più rapida e sotto il tuo controllo?",
        opts: ["Aumentare le entrate", "Ridurre le uscite", "Chiedere un prestito", "Aspettare un aumento"],
        correct: 1, why: "Tagliare spese evitabili dà risultati subito; aumentare le entrate è più lento e meno controllabile." },
      { q: "La regola 50-30-20 va intesa come…",
        opts: ["Una legge da seguire alla lettera", "Un punto di partenza da adattare", "Valida solo per i ricchi", "Un obbligo di legge"],
        correct: 1, why: "È un riferimento utile, da calibrare su città, reddito e obiettivi personali." },
      { q: "Perché tracciare le spese prima di tagliare?",
        opts: ["Per pagare meno tasse", "Perché non puoi gestire ciò che non misuri", "Per impressionare la banca", "Non serve, basta tagliare"],
        correct: 1, why: "Il tracciamento rivela pattern nascosti — spesso le piccole spese ricorrenti — su cui agire con efficacia." },
      { q: "Tra queste, quale è una spesa che 'si ottimizza una volta e risparmia per sempre'?",
        opts: ["Una cena fuori", "Un abbonamento fisso inutilizzato", "Un regalo", "Un viaggio"],
        correct: 1, why: "Le spese fisse (abbonamenti, tariffe) si tagliano una volta e il risparmio si ripete ogni mese." }
    ]
  },

  /* ───────────────── 3 ───────────────── */
  '3': {
    icon: '🛡', title: "Il Fondo d'Emergenza", xp: 60, time: '12 min',
    intro: "Prima di partire all'avventura, proteggi l'accampamento. Il fondo d'emergenza è l'armatura che ti permette di rischiare il resto con serenità.",
    sections: [
      {
        title: "Cos'è davvero (e cosa non è)",
        body: [
          "Il fondo d'emergenza è una riserva di liquidità destinata SOLO a imprevisti veri: perdita del lavoro, spese mediche, riparazioni urgenti. Non è un investimento e non deve rendere: il suo lavoro è esserci, intatto, quando serve.",
          "Confonderlo con un investimento è l'errore classico. Se lo metti in borsa, rischi di doverlo prelevare proprio nel momento peggiore — quando il mercato è giù e l'imprevisto è arrivato."
        ],
        note: "Pensa al fondo come all'armatura, non alla spada. Non serve a colpire: serve a non morire al primo colpo."
      },
      {
        title: 'Quanto deve essere grande',
        body: [
          "La regola generale è 3-6 mesi di spese ESSENZIALI (non del tuo stipendio). Conta solo l'indispensabile: casa, bollette, cibo, trasporti, debiti minimi.",
          "Quanto puntare nella forbice dipende dalla stabilità del tuo reddito. Dipendente a tempo indeterminato con doppio reddito in famiglia: 3 mesi possono bastare. Autonomo o reddito incerto: punta a 6 mesi o più."
        ],
        example: "Spese essenziali 1.400 €/mese. Fondo target: tra 4.200 € (3 mesi) e 8.400 € (6 mesi). Se sei freelance, mira alla parte alta della forbice."
      },
      {
        title: 'Dove parcheggiarlo',
        body: [
          "Le tre qualità che cerchi, in ordine: accessibilità (lo prelevi in fretta), sicurezza del capitale (non oscilla), e solo dopo un piccolo rendimento. Mai sacrificare le prime due per la terza.",
          "Strumenti coerenti: conto deposito svincolabile, conto remunerato, fondi monetari a bassissima volatilità. L'obiettivo non è guadagnarci, è non perderne il valore reale troppo in fretta."
        ],
        note: "Se per prelevare il fondo devi vendere qualcosa in perdita o aspettare giorni, non è un fondo d'emergenza."
      }
    ],
    takeaways: [
      "Il fondo è protezione, non investimento: deve restare liquido e stabile.",
      "Dimensione: 3-6 mesi di spese essenziali, in base alla stabilità del reddito.",
      "Priorità: accessibilità e sicurezza prima del rendimento.",
      "Senza fondo, ogni ribasso ti costringe a vendere nel momento sbagliato."
    ],
    quiz: [
      { q: "Il fondo d'emergenza si dimensiona su…",
        opts: ["3-6 mesi di stipendio lordo", "3-6 mesi di spese essenziali", "10 anni di spese", "Una settimana di spese"],
        correct: 1, why: "Conta l'indispensabile per vivere (casa, bollette, cibo, trasporti), non lo stipendio." },
      { q: "Qual è la funzione del fondo d'emergenza?",
        opts: ["Massimizzare il rendimento", "Proteggere da imprevisti restando liquido", "Speculare nei ribassi", "Pagare le tasse"],
        correct: 1, why: "È un'armatura: deve esserci intatto e accessibile quando arriva l'imprevisto." },
      { q: "Chi ha reddito incerto (es. freelance) dovrebbe puntare a…",
        opts: ["La parte bassa (3 mesi)", "La parte alta (6 mesi o più)", "Zero, tanto guadagna bene", "1 mese basta"],
        correct: 1, why: "Più il reddito è instabile, più ampia deve essere l'armatura: 6 mesi o oltre." },
      { q: "Qual è la priorità nella scelta di dove tenerlo?",
        opts: ["Rendimento massimo", "Accessibilità e sicurezza del capitale", "Esposizione azionaria", "Crypto ad alto potenziale"],
        correct: 1, why: "Prima accessibilità e stabilità, solo dopo un piccolo rendimento. Mai il contrario." },
      { q: "Perché NON mettere il fondo in borsa?",
        opts: ["Rende troppo", "Rischi di doverlo vendere in perdita proprio quando serve", "È illegale", "Le azioni non si vendono"],
        correct: 1, why: "Gli imprevisti spesso coincidono con i ribassi: prelevare allora cristallizza la perdita." }
    ]
  },

  /* ───────────────── 4 ───────────────── */
  '4': {
    icon: '🧭', title: 'Obiettivi & Orizzonti', xp: 60, time: '13 min',
    intro: "Non tutti gli obiettivi si raggiungono allo stesso modo. Prima scegli la meta, poi la strada — mai il contrario.",
    sections: [
      {
        title: "L'orizzonte temporale decide tutto",
        body: [
          "L'orizzonte è quanto tempo manca al momento in cui ti serviranno quei soldi. È la variabile che determina quanto rischio puoi prenderti: più tempo hai, più puoi sopportare l'oscillazione dei mercati.",
          "Sbagliare orizzonte è una delle cause più comuni di disastri: investire in borsa soldi che ti servono tra un anno, o tenere liquidi soldi che non toccherai per vent'anni."
        ]
      },
      {
        title: 'I tre cassetti temporali',
        body: [
          "Breve termine (meno di 2-3 anni): obiettivi vicini e certi. Qui la priorità è non perdere capitale, non guadagnare. Liquidità, conti deposito, strumenti monetari.",
          "Medio termine (3-7 anni): si può introdurre rischio moderato, con un mix bilanciato che riduce la volatilità rispetto al 100% azionario.",
          "Lungo termine (7+ anni): qui il tempo lavora per te. Puoi sopportare più volatilità in cambio di un rendimento atteso più alto, perché hai gli anni per assorbire i ribassi."
        ],
        example: "Anticipo casa tra 2 anni → cassetto breve, niente borsa. Pensione integrativa tra 30 anni → cassetto lungo, puoi reggere oscillazioni forti senza problemi."
      },
      {
        title: 'Obiettivi SMART e priorità',
        body: [
          "Un obiettivo utile è specifico, misurabile e con una scadenza: non \"voglio risparmiare\", ma \"15.000 € per l'anticipo casa entro 36 mesi\". Da lì calcoli quanto accantonare al mese.",
          "Quando gli obiettivi competono per lo stesso surplus, dai priorità: prima la sicurezza (fondo d'emergenza ed estinzione debiti costosi), poi gli obiettivi a scadenza, infine la crescita di lungo periodo."
        ],
        note: "La chiarezza dell'obiettivo determina la strategia. Lo strumento giusto esiste solo in funzione di una meta e di una scadenza."
      }
    ],
    takeaways: [
      "L'orizzonte temporale determina quanto rischio puoi prenderti.",
      "Breve (<2-3 anni): proteggi il capitale, niente borsa.",
      "Lungo (7+ anni): il tempo assorbe la volatilità, puoi osare di più.",
      "Obiettivi specifici e con scadenza → da lì nasce la strategia, non viceversa."
    ],
    quiz: [
      { q: "Cosa determina principalmente quanto rischio puoi prenderti?",
        opts: ["La moda del momento", "L'orizzonte temporale dell'obiettivo", "Il consiglio del cugino", "Il saldo del conto"],
        correct: 1, why: "Più tempo hai prima di usare i soldi, più puoi sopportare oscillazioni." },
      { q: "Per un obiettivo a meno di 2 anni, cosa NON fare?",
        opts: ["Tenerlo liquido", "Investirlo in borsa", "Usare un conto deposito", "Mantenerlo accessibile"],
        correct: 1, why: "Sul breve la borsa è troppo volatile: rischi di dover vendere in perdita." },
      { q: "Nel lungo termine (7+ anni), la volatilità…",
        opts: ["Va sempre evitata", "Può essere sopportata in cambio di rendimento atteso maggiore", "È illegale", "Garantisce perdite"],
        correct: 1, why: "Con molti anni davanti, i ribassi vengono assorbiti: la volatilità diventa il prezzo del rendimento." },
      { q: "Quale di questi è un obiettivo ben formulato?",
        opts: ["\"Voglio risparmiare\"", "\"15.000 € per l'anticipo entro 36 mesi\"", "\"Diventare ricco\"", "\"Investire bene\""],
        correct: 1, why: "Specifico, misurabile e con scadenza: solo così puoi calcolare quanto accantonare." },
      { q: "Quando più obiettivi competono per lo stesso surplus, cosa viene prima?",
        opts: ["La crescita di lungo periodo", "Sicurezza: fondo d'emergenza e debiti costosi", "Gli sfizi", "Le crypto"],
        correct: 1, why: "Prima si mette in sicurezza la base, poi si pensa agli obiettivi a scadenza e alla crescita." }
    ]
  },

  /* ───────────────── 5 ───────────────── */
  '5': {
    icon: '🎲', title: "Cos'è il Rischio", xp: 80, time: '15 min',
    intro: "Il rischio non è il nemico. L'ignoranza sul rischio lo è. Capire cosa significa davvero è il primo passo per smettere di temerlo.",
    sections: [
      {
        title: 'Rischio ≠ perdita',
        body: [
          "Nel linguaggio comune \"rischio\" significa \"possibilità di perdere\". In finanza è qualcosa di più preciso: incertezza sul risultato futuro. Un investimento rischioso è uno il cui esito può variare molto, sia in negativo sia in positivo.",
          "Questa distinzione cambia tutto: il rischio non è da eliminare, ma da capire e dosare in base all'orizzonte e agli obiettivi."
        ]
      },
      {
        title: 'Volatilità: il battito del mercato',
        body: [
          "La volatilità misura quanto oscilla il valore di un investimento nel tempo. Alta volatilità = grandi sbalzi; bassa = movimenti contenuti. È normale, fisiologica: non è un allarme.",
          "L'errore non è subire la volatilità, ma reagirvi emotivamente — vendere nei ribassi e comprare negli entusiasmi. La volatilità diventa una perdita reale solo quando ti costringe (o ti spinge) a vendere nel momento sbagliato."
        ],
        example: "L'indice azionario globale può fare +20% un anno e −15% l'anno dopo. Chi guarda il singolo anno vede caos; chi guarda 15 anni vede una linea che sale con scossoni."
      },
      {
        title: 'Il rischio zero non esiste',
        body: [
          "Tenere tutto liquido sembra \"sicuro\", ma è esposto al rischio di inflazione: perdi potere d'acquisto con certezza, lentamente. Hai solo scambiato un rischio visibile (oscillazione) con uno invisibile (erosione).",
          "Ogni scelta ha un rischio. La domanda corretta non è \"come elimino il rischio?\" ma \"quale rischio è coerente con il mio orizzonte?\"."
        ],
        note: "Il tempo è l'alleato del rischio: più lungo è l'orizzonte, più la probabilità di un risultato positivo cresce e la volatilità di breve si diluisce."
      }
    ],
    takeaways: [
      "Rischio = incertezza sul risultato, non perdita garantita.",
      "La volatilità è normale: il danno nasce dalle reazioni emotive.",
      "Il rischio zero non esiste: la liquidità ha il rischio-inflazione.",
      "Più lungo l'orizzonte, più il rischio di breve si diluisce."
    ],
    quiz: [
      { q: "In finanza, il rischio è meglio definito come…",
        opts: ["Perdita certa", "Incertezza sul risultato futuro", "Truffa", "Qualcosa da evitare sempre"],
        correct: 1, why: "Rischio è variabilità dell'esito, in negativo e in positivo: si dosa, non si elimina." },
      { q: "La volatilità è…",
        opts: ["Sempre un segnale di allarme", "L'oscillazione normale del valore nel tempo", "Una tassa", "Un errore del mercato"],
        correct: 1, why: "È fisiologica: il problema è reagirvi emotivamente, non la volatilità in sé." },
      { q: "Tenere tutti i soldi liquidi è…",
        opts: ["Rischio zero", "Comunque rischioso, per l'inflazione", "La scelta più redditizia", "Vietato"],
        correct: 1, why: "Scambi l'oscillazione con l'erosione del potere d'acquisto: un rischio invisibile ma certo." },
      { q: "Quando la volatilità diventa una perdita reale?",
        opts: ["Sempre", "Quando ti costringe/spinge a vendere nel momento sbagliato", "Mai", "Solo con le obbligazioni"],
        correct: 1, why: "Finché non vendi, l'oscillazione è solo sulla carta: la perdita si realizza vendendo male." },
      { q: "Che effetto ha un orizzonte più lungo sul rischio?",
        opts: ["Lo aumenta", "Diluisce la volatilità di breve e migliora le probabilità", "Lo rende illegale", "Nessun effetto"],
        correct: 1, why: "Con più anni i ribassi vengono assorbiti: il tempo è l'alleato di chi investe." }
    ]
  },

  /* ───────────────── 6 ───────────────── */
  '6': {
    icon: '📉', title: 'Volatilità & Rendimento', xp: 80, time: '14 min',
    intro: "Il prezzo del rendimento si chiama volatilità. Non puoi avere l'uno senza accettare l'altra: impara ad abitarla.",
    sections: [
      {
        title: 'Niente pasto gratis',
        body: [
          "La relazione fondamentale della finanza: rendimento atteso più alto = rischio più alto. Non esiste lo strumento che rende molto senza rischiare nulla. Se qualcuno te lo promette, sta mentendo o sta omettendo il rischio.",
          "L'extra-rendimento delle azioni rispetto alla liquidità (il 'premio per il rischio') è proprio la ricompensa per aver sopportato la volatilità."
        ],
        note: "Diffida sempre di 'rendimenti garantiti e alti'. Garantito e alto, insieme, non esistono."
      },
      {
        title: 'I ribassi visti da vicino e da lontano',
        body: [
          "Un mercato che scende del 30% sembra una catastrofe se lo guardi nel momento. Visto con l'orizzonte giusto, è spesso uno sconto: stai comprando gli stessi asset a un prezzo inferiore.",
          "Il drawdown è la massima discesa da un picco. Storicamente i grandi indici azionari hanno avuto drawdown profondi (l'S&P 500 ha toccato circa −57% nella crisi 2007-2009) e poi nuovi massimi negli anni successivi. Chi non ha venduto nel panico ha recuperato e proseguito."
        ],
        example: "Chi nel marzo 2009, dopo il −57%, è rimasto investito invece di vendere, negli anni seguenti ha visto il proprio capitale moltiplicarsi. Vendere nel panico avrebbe cristallizzato la perdita."
      },
      {
        title: "Il comportamento batte la previsione",
        body: [
          "Il rendimento che ottieni davvero dipende meno dal 'mercato giusto' e più da come ti comporti nei momenti difficili. L'investitore medio sottoperforma i fondi in cui investe proprio perché entra ed esce nei momenti sbagliati.",
          "La strategia vincente per la maggioranza è noiosa: diversificare, automatizzare i versamenti e non toccare nulla durante le tempeste."
        ]
      }
    ],
    takeaways: [
      "Più rendimento atteso = più rischio: non esiste pasto gratis.",
      "I ribassi profondi sono storicamente seguiti da recuperi: spesso sono sconti.",
      "Il drawdown va messo in conto in anticipo, non scoperto nel panico.",
      "Il tuo comportamento conta più della previsione: automatizza e non toccare."
    ],
    quiz: [
      { q: "Esiste un 'pasto gratis' tra rischio e rendimento?",
        opts: ["Sì, con i prodotti giusti", "No: più rendimento atteso = più rischio", "Solo con le crypto", "Solo per i ricchi"],
        correct: 1, why: "Il rendimento extra è la ricompensa per il rischio sopportato. Garantito-e-alto non esiste." },
      { q: "Un calo del 30% per chi ha orizzonte lungo è spesso…",
        opts: ["Un disastro da cui fuggire", "Uno sconto sugli stessi asset", "Il segnale di vendere tutto", "La fine del mercato"],
        correct: 1, why: "Stai comprando gli stessi titoli a meno: storicamente i ribassi sono stati seguiti da recuperi." },
      { q: "Cos'è il drawdown?",
        opts: ["Una tassa", "La massima discesa dal picco precedente", "Il rendimento annuo", "Una commissione"],
        correct: 1, why: "Misura quanto un investimento è sceso dal suo massimo: va messo in conto prima." },
      { q: "Perché l'investitore medio spesso rende meno del fondo in cui investe?",
        opts: ["Paga troppe tasse", "Entra ed esce nei momenti emotivi sbagliati", "Il fondo bara", "È sfortunato"],
        correct: 1, why: "Comprare nell'euforia e vendere nel panico distrugge rendimento: il comportamento conta più della previsione." },
      { q: "Qual è la strategia vincente per la maggioranza?",
        opts: ["Indovinare il momento giusto", "Diversificare, automatizzare e non toccare nulla", "Concentrare su un titolo", "Vendere a ogni ribasso"],
        correct: 1, why: "Noiosa ma efficace: diversificazione, versamenti automatici e disciplina nei momenti difficili." }
    ]
  },

  /* ───────────────── 7 ───────────────── */
  '7': {
    icon: '🧠', title: 'I tuoi Bias Cognitivi', xp: 80, time: '15 min',
    intro: "Il tuo peggior nemico finanziario non è il mercato. Sei tu — o meglio, le scorciatoie mentali che il tuo cervello usa di default.",
    sections: [
      {
        title: 'Avversione alle perdite',
        body: [
          "Perdere 100 € fa male circa il doppio del piacere di guadagnarne 100. Questa asimmetria (loss aversion) ci porta a decisioni irrazionali: teniamo titoli in perdita sperando nel recupero e vendiamo troppo presto quelli in guadagno.",
          "Riconoscerla aiuta a non lasciare che il dolore della perdita guidi le scelte: il prezzo a cui hai comprato è irrilevante per decidere se un asset è valido oggi."
        ]
      },
      {
        title: 'FOMO e recency bias',
        body: [
          "La FOMO (fear of missing out) ti spinge a comprare quando tutti comprano e i prezzi sono già alti — tipicamente il momento peggiore. Il recency bias ti fa credere che il trend recente continuerà per sempre, in salita come in discesa.",
          "Insieme, questi due bias creano il classico ciclo distruttivo: compri sui massimi nell'euforia, vendi sui minimi nella paura."
        ],
        example: "Ogni bolla segue lo stesso copione: un asset sale, i media ne parlano, la massa entra sui massimi per FOMO, il prezzo crolla, la stessa massa vende in perdita. È storia che si ripete."
      },
      {
        title: 'Home bias e overconfidence',
        body: [
          "L'home bias è la tendenza a investire troppo nel proprio Paese 'perché lo conosco', rinunciando alla diversificazione globale. Per un italiano significa sovrappesare un mercato piccolo e poco diversificato.",
          "L'overconfidence è sopravvalutare le proprie capacità di previsione: porta a fare trading frequente, concentrare le scommesse e pagare più costi, con risultati peggiori di una strategia passiva."
        ],
        note: "La difesa migliore dai bias non è 'essere più intelligenti', ma costruire un sistema (regole, automatismi, diversificazione) che limiti le decisioni emotive."
      }
    ],
    takeaways: [
      "Avversione alle perdite: il dolore di perdere supera il piacere di guadagnare.",
      "FOMO + recency bias = comprare alto e vendere basso.",
      "Home bias: investire solo in Italia riduce la diversificazione.",
      "La difesa è un sistema di regole e automatismi, non la forza di volontà."
    ],
    quiz: [
      { q: "Cos'è l'avversione alle perdite?",
        opts: ["Amare le perdite", "Il dolore di perdere supera il piacere di guadagnare la stessa cifra", "Evitare ogni investimento", "Una commissione"],
        correct: 1, why: "Perdere pesa circa il doppio: spinge a tenere i titoli in perdita e vendere troppo presto quelli in utile." },
      { q: "La FOMO porta tipicamente a comprare…",
        opts: ["Quando tutti vendono", "Quando tutti comprano e i prezzi sono alti", "Mai", "Solo in ribasso"],
        correct: 1, why: "Entrare per paura di restare fuori, sui massimi e nell'euforia, è di solito il momento peggiore." },
      { q: "Il recency bias è…",
        opts: ["Preferire i titoli nuovi", "Credere che il trend recente continui per sempre", "Comprare solo titoli vecchi", "Una strategia vincente"],
        correct: 1, why: "Estrapolare il passato recente nel futuro porta a inseguire i trend nei momenti sbagliati." },
      { q: "L'home bias per un investitore italiano significa…",
        opts: ["Diversificare nel mondo", "Sovrappesare un mercato piccolo per 'familiarità'", "Comprare casa", "Investire in dollari"],
        correct: 1, why: "Concentrarsi sull'Italia rinuncia alla diversificazione globale, esponendo a un mercato ridotto." },
      { q: "Qual è la difesa più efficace dai bias?",
        opts: ["Essere più intelligenti", "Costruire un sistema di regole e automatismi", "Seguire l'istinto", "Fare più trading"],
        correct: 1, why: "Automatismi, regole e diversificazione limitano le decisioni emotive meglio della sola forza di volontà." }
    ]
  },

  /* ───────────────── 8 ───────────────── */
  '8': {
    icon: '⚖️', title: 'Il tuo Profilo di Rischio', xp: 80, time: '13 min',
    intro: "Capacità di rischio e tolleranza al rischio sembrano la stessa cosa. Non lo sono — e confonderle è una trappola classica.",
    sections: [
      {
        title: 'Capacità: quanto puoi permetterti',
        body: [
          "La capacità di rischio è oggettiva: dipende da quanto puoi permetterti di perdere senza compromettere i tuoi obiettivi. La determinano orizzonte temporale, stabilità del reddito, patrimonio e presenza di un fondo d'emergenza.",
          "Una persona giovane, con reddito stabile e nessun bisogno di liquidità a breve, ha alta capacità di rischio anche se emotivamente è prudente."
        ]
      },
      {
        title: 'Tolleranza: quanto riesci a sopportare',
        body: [
          "La tolleranza è soggettiva ed emotiva: quanto stress reggi vedendo il tuo portafoglio scendere, senza cedere alla tentazione di vendere. È la componente che fa fallire i piani 'perfetti' sulla carta.",
          "Un profilo aggressivo che vende al primo −20% ottiene risultati peggiori di un profilo prudente coerente. Il portafoglio migliore non è il più redditizio in teoria, ma quello che riesci a mantenere nei momenti duri."
        ],
        example: "Due investitori con la stessa capacità: uno regge i ribassi e resta investito, l'altro vende nel panico. A 20 anni, il primo ha un risultato molto superiore — non per bravura, ma per coerenza emotiva."
      },
      {
        title: 'Bilanciare le due e rivedere nel tempo',
        body: [
          "Il profilo corretto bilancia entrambe: non serve a nulla un'alta capacità se la tua tolleranza ti fa vendere al primo storno. Si parte dalla più vincolante delle due.",
          "Il profilo non è fisso: va rivisto ogni 2-3 anni o quando cambiano le circostanze importanti (figli, casa, lavoro, avvicinarsi della meta). Avvicinandoti all'obiettivo, in genere si riduce gradualmente il rischio."
        ],
        note: "Conosci te stesso prima del mercato: il miglior piano è quello che non abbandoni."
      }
    ],
    takeaways: [
      "Capacità di rischio: oggettiva (orizzonte, reddito, patrimonio).",
      "Tolleranza al rischio: soggettiva ed emotiva (quanto stress reggi).",
      "Il profilo bilancia entrambe, partendo dalla più vincolante.",
      "Va rivisto ogni 2-3 anni o ai cambi di vita importanti."
    ],
    quiz: [
      { q: "La capacità di rischio dipende da…",
        opts: ["Quanto ti diverte rischiare", "Fattori oggettivi: orizzonte, reddito, patrimonio", "L'umore del giorno", "I consigli degli amici"],
        correct: 1, why: "È oggettiva: misura quanto puoi permetterti di perdere senza compromettere gli obiettivi." },
      { q: "La tolleranza al rischio è…",
        opts: ["Un numero uguale per tutti", "Quanto stress emotivo reggi senza vendere", "Irrilevante", "Fissata dalla banca"],
        correct: 1, why: "È soggettiva ed emotiva: è la componente che fa fallire i piani perfetti sulla carta." },
      { q: "Qual è il portafoglio 'migliore'?",
        opts: ["Il più redditizio in teoria", "Quello che riesci a mantenere nei momenti difficili", "Il più aggressivo", "Quello del vicino"],
        correct: 1, why: "Un piano che abbandoni nei ribassi vale meno di uno coerente che mantieni negli anni." },
      { q: "Da quale delle due parti il profilo corretto?",
        opts: ["Sempre dalla capacità", "Dalla più vincolante tra capacità e tolleranza", "Dalla tolleranza, sempre", "Da nessuna"],
        correct: 1, why: "Non serve alta capacità se la tolleranza ti fa vendere: si parte dal vincolo più stringente." },
      { q: "Ogni quanto rivedere il profilo di rischio?",
        opts: ["Mai", "Ogni 2-3 anni o ai cambi di vita importanti", "Ogni giorno", "Solo a 65 anni"],
        correct: 1, why: "Cambia con orizzonte e circostanze: avvicinandosi alla meta, in genere si riduce il rischio." }
    ]
  },

  /* ───────────────── 9 ───────────────── */
  '9': {
    icon: '📈', title: 'Azioni — Le Società', xp: 90, time: '15 min',
    intro: "Comprare un'azione non è una scommessa al casinò: è comprare un pezzo, piccolo ma reale, di un'azienda.",
    sections: [
      {
        title: 'Cosa possiedi davvero',
        body: [
          "Un'azione è una quota di proprietà di una società. Possederla ti dà diritto a una parte degli utili futuri (eventuali dividendi) e, di solito, al voto nelle assemblee. Sei comproprietario, non un giocatore d'azzardo.",
          "Il valore di un'azienda nel lungo periodo dipende dalla sua capacità di generare profitti crescenti. Nel breve, invece, il prezzo è dominato dalle emozioni del mercato."
        ]
      },
      {
        title: 'Prezzo vs valore',
        body: [
          "Prezzo è quanto paghi oggi; valore è quanto vale realmente l'azienda. Nel breve termine i due divergono spesso, spinti da euforia e paura. Nel lungo termine tendono a riallinearsi al business reale.",
          "Da qui due grandi famiglie: chi cerca aziende solide a prezzo ragionevole (value/quality) e chi punta su forte crescita futura (growth). Entrambe le filosofie funzionano e falliscono a seconda dell'esecuzione."
        ],
        example: "Nel breve, la notizia di un trimestre 'sotto le attese' può far crollare un titolo del 10% in un giorno, anche se il business di lungo periodo non è cambiato. È il mercato che reagisce, non l'azienda che peggiora."
      },
      {
        title: "Perché la diversificazione spesso vince",
        body: [
          "Selezionare i singoli titoli vincenti (stock picking) è molto difficile: nel lungo periodo circa l'80% dei gestori professionisti fa peggio del proprio indice di riferimento, al netto dei costi.",
          "Per questo, per la maggior parte delle persone, comprare l'intero mercato tramite ETF diversificati batte il tentativo di scegliere i singoli vincitori: meno costi, meno rischio specifico, meno errori emotivi."
        ],
        note: "Non devi indovinare il prossimo colosso: possedendo l'intero mercato, possiedi anche quello — insieme a tutti gli altri."
      }
    ],
    takeaways: [
      "Un'azione è una quota di proprietà di un'azienda, con diritti su utili e voto.",
      "Breve termine = emozioni; lungo termine = profitti reali.",
      "Circa l'80% dei gestori attivi fa peggio dell'indice nel lungo periodo.",
      "Per i più, ETF diversificati battono lo stock picking."
    ],
    quiz: [
      { q: "Comprare un'azione significa…",
        opts: ["Prestare soldi a uno Stato", "Comprare una quota di proprietà di un'azienda", "Scommettere al casinò", "Comprare un'obbligazione"],
        correct: 1, why: "Sei comproprietario: hai diritto a utili futuri (dividendi) e di norma al voto." },
      { q: "Cosa domina il prezzo di un'azione nel breve termine?",
        opts: ["Gli utili reali", "Le emozioni del mercato", "Le tasse", "Il governo"],
        correct: 1, why: "Nel breve prevalgono euforia e paura; nel lungo il prezzo si riallinea al business." },
      { q: "Qual è la differenza tra prezzo e valore?",
        opts: ["Sono sinonimi", "Prezzo è quanto paghi, valore quanto vale davvero", "Il valore è sempre più basso", "Il prezzo non cambia mai"],
        correct: 1, why: "Divergono nel breve per le emozioni, tendono a riallinearsi nel lungo periodo." },
      { q: "Nel lungo periodo, la maggioranza dei gestori attivi…",
        opts: ["Batte l'indice", "Fa peggio dell'indice (~80%)", "Pareggia sempre", "Non investe in azioni"],
        correct: 1, why: "Circa l'80% sottoperforma il benchmark al netto dei costi: difficile e costoso fare meglio." },
      { q: "Perché per i più gli ETF diversificati battono lo stock picking?",
        opts: ["Rendono il doppio garantito", "Meno costi, meno rischio specifico, meno errori emotivi", "Sono esentasse", "Non perdono mai"],
        correct: 1, why: "Possedendo l'intero mercato eviti il rischio del singolo titolo e i costi/errori della selezione." }
    ]
  },

  /* ───────────────── 10 ───────────────── */
  '10': {
    icon: '🏛', title: 'Obbligazioni — Il Debito', xp: 90, time: '14 min',
    intro: "Con un'obbligazione non compri un pezzo d'azienda: presti i tuoi soldi e ti fai pagare per il disturbo. Sembra semplice, ma i dettagli contano.",
    sections: [
      {
        title: 'Sei tu la banca',
        body: [
          "Un'obbligazione è un prestito che fai a uno Stato o a un'azienda. In cambio ricevi interessi periodici (le cedole) e, alla scadenza, la restituzione del capitale (il valore nominale).",
          "A differenza dell'azionista, l'obbligazionista non partecipa agli utili: ha un rendimento più prevedibile, ma anche un potenziale di guadagno limitato. È il prezzo della maggiore stabilità."
        ]
      },
      {
        title: 'Rating: il prezzo del rischio',
        body: [
          "Il rating misura l'affidabilità di chi emette il debito. Le agenzie assegnano giudizi: dalle altissime (es. AAA) fino alle speculative, dette 'high yield' o 'junk'.",
          "Regola di ferro: più alto è il rischio di insolvenza, più alto è l'interesse richiesto per compensarlo. Un titolo AAA rende poco ma è molto sicuro; un junk bond rende molto ma con rischio reale di non rivedere il capitale."
        ],
        example: "Un BTP italiano rende più di un Bund tedesco di pari durata: non perché sia 'meglio', ma perché il mercato chiede un premio extra per il rischio percepito più alto."
      },
      {
        title: 'La trappola dei tassi',
        body: [
          "Esiste una relazione inversa tra tassi di interesse e prezzo delle obbligazioni già emesse: se i tassi di mercato salgono, le vecchie obbligazioni (con cedole più basse) diventano meno appetibili e il loro prezzo scende. E viceversa.",
          "Più lunga è la scadenza (duration), più forte è questo effetto. Per questo le obbligazioni non sono 'sempre sicure': sul mercato secondario possono perdere valore se i tassi si muovono contro."
        ],
        note: "In portafoglio le obbligazioni servono da stabilizzatore e diversificatore, non da motore di crescita. È un ruolo difensivo, non offensivo."
      }
    ],
    takeaways: [
      "Un'obbligazione è un prestito: ricevi cedole e, a scadenza, il capitale.",
      "Rating alto = più sicuro ma rende poco; junk = rende molto ma rischioso.",
      "Tassi su → prezzo delle obbligazioni già emesse giù (e viceversa).",
      "Ruolo in portafoglio: stabilizzatore difensivo, non motore di crescita."
    ],
    quiz: [
      { q: "Un'obbligazione è…",
        opts: ["Una quota di proprietà", "Un prestito in cambio di cedole e rimborso", "Un immobile", "Un conto corrente"],
        correct: 1, why: "Presti denaro a Stato o azienda, che ti paga interessi e restituisce il capitale a scadenza." },
      { q: "Un titolo con rating AAA, rispetto a un junk bond…",
        opts: ["Rende di più", "È più sicuro ma rende meno", "È sempre meglio", "Non esiste"],
        correct: 1, why: "Più sicurezza = meno rendimento. Il junk rende di più proprio perché è più rischioso." },
      { q: "Se i tassi di mercato salgono, il prezzo delle obbligazioni già emesse…",
        opts: ["Sale", "Scende", "Resta uguale", "Raddoppia"],
        correct: 1, why: "Relazione inversa: le vecchie cedole più basse diventano meno appetibili, il prezzo cala." },
      { q: "Cosa amplifica l'effetto dei tassi sul prezzo?",
        opts: ["Una scadenza più lunga (duration)", "Una cedola più alta", "Il rating AAA", "Niente"],
        correct: 0, why: "Maggiore è la duration, più forte è la sensibilità del prezzo ai movimenti dei tassi." },
      { q: "Qual è il ruolo tipico delle obbligazioni in portafoglio?",
        opts: ["Motore di crescita", "Stabilizzatore difensivo e diversificatore", "Speculazione pura", "Sostituire il fondo d'emergenza"],
        correct: 1, why: "Servono a ridurre la volatilità complessiva, non a generare la crescita principale." }
    ]
  },

  /* ───────────────── 11 ───────────────── */
  '11': {
    icon: '🏠', title: 'Immobiliare — Il Mattone', xp: 90, time: '15 min',
    intro: "In Italia il mattone è quasi una religione. Ma 'sicuro come la casa' è uno dei miti più costosi da sfatare.",
    sections: [
      {
        title: 'Il mito del bene-rifugio',
        body: [
          "L'immobile fisico ha pregi reali: lo si tocca, dà un tetto, protegge in parte dall'inflazione. Ma 'sicuro' non significa 'sempre redditizio'. Il rendimento reale del mattone in Italia negli ultimi due decenni è stato spesso modesto, soprattutto al netto di costi e inflazione.",
          "Il valore percepito ('non perde mai') è in gran parte culturale, non sempre confermato dai numeri."
        ]
      },
      {
        title: 'I costi che nessuno conta',
        body: [
          "Il prezzo d'acquisto è solo l'inizio. Vanno aggiunti: imposte (registro/IVA), notaio, eventuale agenzia, e poi i costi ricorrenti — IMU sulla seconda casa, manutenzione, spese condominiali, assicurazione.",
          "Se la affitti, aggiungi gestione, periodi di sfitto e il rischio di morosità degli inquilini. Il rendimento 'lordo da affitto' che vedi pubblicizzato è molto diverso dal rendimento netto in tasca."
        ],
        example: "Affitto lordo 6% l'anno suona ottimo. Tolti IMU, manutenzione, sfitto, gestione e un'eventuale morosità, il netto può facilmente dimezzarsi — prima ancora di considerare la mancanza di liquidità."
      },
      {
        title: 'Concentrazione e illiquidità',
        body: [
          "Comprare casa concentra una grossa fetta del patrimonio in un singolo bene, in una singola città: l'opposto della diversificazione. E l'immobile è illiquido: venderlo richiede mesi e costi elevati, non puoi disinvestirne 'un pezzo' al bisogno.",
          "Per avere esposizione al settore immobiliare mantenendo liquidità e diversificazione esistono i REIT e gli ETF immobiliari: si comprano e vendono in giornata, frazionano l'investimento e distribuiscono spesso i canoni come dividendi."
        ],
        note: "La casa in cui vivi è prima di tutto una scelta di vita; come investimento, il mattone va valutato con gli stessi occhi critici di qualsiasi altro asset."
      }
    ],
    takeaways: [
      "'Sicuro' ≠ 'redditizio': il rendimento reale del mattone è spesso modesto.",
      "Costi nascosti (imposte, IMU, manutenzione, sfitto, morosità) erodono il rendimento.",
      "L'immobile concentra il patrimonio ed è illiquido.",
      "REIT ed ETF immobiliari danno esposizione al settore con liquidità e diversificazione."
    ],
    quiz: [
      { q: "Il rendimento reale del mattone in Italia negli ultimi 20 anni è stato…",
        opts: ["Sempre altissimo", "Spesso modesto, al netto di costi e inflazione", "Garantito dallo Stato", "Negativo sempre"],
        correct: 1, why: "'Sicuro' non vuol dire redditizio: i numeri reali ridimensionano il mito." },
      { q: "Quale di questi è un costo ricorrente della seconda casa?",
        opts: ["Solo il prezzo d'acquisto", "IMU, manutenzione, spese condominiali", "Nessuno", "Solo il notaio una volta"],
        correct: 1, why: "Oltre all'acquisto ci sono costi annui che erodono il rendimento netto." },
      { q: "Perché il rendimento netto da affitto è diverso da quello lordo?",
        opts: ["Sono identici", "Vanno tolti tasse, manutenzione, sfitto, gestione, morosità", "Il netto è sempre maggiore", "Per legge"],
        correct: 1, why: "Tutti questi costi possono facilmente dimezzare il rendimento pubblicizzato." },
      { q: "Un grande limite dell'immobile fisico è che…",
        opts: ["È troppo liquido", "È illiquido: venderlo richiede tempo e costi", "Non si può affittare", "Non ha valore"],
        correct: 1, why: "Non puoi disinvestirne 'un pezzo' al bisogno: la vendita richiede mesi e costi elevati." },
      { q: "Come avere esposizione immobiliare restando liquidi e diversificati?",
        opts: ["Comprare 10 case", "REIT ed ETF immobiliari", "Solo contanti", "Non è possibile"],
        correct: 1, why: "Si comprano/vendono in giornata, frazionano l'investimento e distribuiscono spesso i canoni." }
    ]
  },

  /* ───────────────── 12 ───────────────── */
  '12': {
    icon: '🌍', title: 'Diversificazione Globale', xp: 90, time: '15 min',
    intro: "Non mettere tutte le monete nella stessa borsa. Non è solo saggezza popolare: è una delle poche cose che la matematica della finanza dimostra davvero.",
    sections: [
      {
        title: "L'unico 'pasto gratis'",
        body: [
          "Diversificare significa distribuire l'investimento su molti asset diversi. Quando questi non si muovono all'unisono (bassa correlazione), le oscillazioni si compensano in parte: il rischio complessivo del portafoglio scende senza ridurre in proporzione il rendimento atteso.",
          "Per questo la diversificazione è spesso chiamata 'l'unico pasto gratis' della finanza: riduci il rischio quasi a costo zero."
        ]
      },
      {
        title: 'Diversificare bene, non solo tanto',
        body: [
          "Diversificare non vuol dire avere 'tanti titoli', ma titoli che reagiscono in modo diverso agli eventi. Dieci banche italiane non sono diversificazione: crollano insieme. Azioni di settori, Paesi e valute diverse, più obbligazioni, sì.",
          "Le tre dimensioni chiave: per azienda/settore, per area geografica e per classe di attivo (azioni, obbligazioni, ecc.). Coprirle tutte e tre è ciò che rende un portafoglio robusto."
        ],
        example: "Un singolo ETF azionario globale tipo 'World' contiene migliaia di aziende in decine di Paesi sviluppati. Con uno strumento solo elimini gran parte del rischio legato alla singola azienda o al singolo Paese."
      },
      {
        title: 'Il costo dell\'home bias',
        body: [
          "L'errore opposto è l'home bias: concentrarsi sul proprio Paese 'perché lo si conosce'. Per un italiano significa puntare su un mercato che pesa una frazione minima dell'economia globale e molto concentrato in pochi settori.",
          "La diversificazione geografica è semplice, economica e potente: rinunciarvi per abitudine o paura è uno degli errori più comuni e meno giustificati."
        ],
        note: "Diversificare non elimina il rischio di mercato (quando scende tutto, scende tutto), ma elimina quasi gratis il rischio specifico del singolo titolo o Paese."
      }
    ],
    takeaways: [
      "Diversificare riduce il rischio senza ridurre in proporzione il rendimento atteso.",
      "Conta diversificare BENE (asset poco correlati), non solo tanto.",
      "Tre dimensioni: azienda/settore, geografia, classe di attivo.",
      "L'home bias è un errore costoso: la diversificazione globale è quasi gratis."
    ],
    quiz: [
      { q: "Perché la diversificazione è 'l'unico pasto gratis'?",
        opts: ["Perché rende di più sempre", "Riduce il rischio quasi senza ridurre il rendimento atteso", "Perché è esentasse", "Perché elimina ogni rischio"],
        correct: 1, why: "Combinando asset poco correlati le oscillazioni si compensano: meno rischio quasi a costo zero." },
      { q: "Dieci banche italiane in portafoglio sono…",
        opts: ["Ottima diversificazione", "Scarsa diversificazione: si muovono insieme", "Privo di rischio", "La scelta migliore"],
        correct: 1, why: "Diversificare è avere asset che reagiscono diversamente: titoli simili crollano insieme." },
      { q: "Quali sono le tre dimensioni chiave della diversificazione?",
        opts: ["Prezzo, tempo, fortuna", "Azienda/settore, geografia, classe di attivo", "Solo i settori", "Banca, posta, materasso"],
        correct: 1, why: "Coprire tutte e tre rende il portafoglio robusto a eventi di tipo diverso." },
      { q: "Cosa contiene tipicamente un ETF azionario 'World'?",
        opts: ["Una sola azienda", "Migliaia di aziende in decine di Paesi sviluppati", "Solo titoli italiani", "Solo obbligazioni"],
        correct: 1, why: "Con un solo strumento elimini gran parte del rischio del singolo titolo o Paese." },
      { q: "La diversificazione elimina…",
        opts: ["Ogni rischio, anche di mercato", "Il rischio specifico del singolo titolo/Paese, non quello di mercato", "Solo le tasse", "Niente"],
        correct: 1, why: "Quando scende tutto il mercato scende tutto; ma il rischio del singolo asset si annulla quasi gratis." }
    ]
  },

};
