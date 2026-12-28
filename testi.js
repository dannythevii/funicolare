// TESTI DEL SITO in italiano (it) e inglese (en).
// Si modifica con modifica-testi.html (doppio clic) oppure a mano con il Blocco note.
// A mano: cambia solo cio' che sta tra virgolette dopo "it" e "en".
// Esempio:  "it": "Entrata qui"   diventa   "it": "Ingresso qui"
// Link dentro un testo:  "it": "Compra il [biglietto](https://www.sito.it) qui"
// Le virgolette dentro un testo si scrivono \"cosi'\". Salvare in UTF-8.
const testiSito = {
  "Testata e menu": {
    "brandName": {
      "it": "Funicolare di Capri",
      "en": "Funicolare di Capri"
    },
    "brandSub": {
      "it": "Marina Grande ↔ Piazzetta",
      "en": "Marina Grande ↔ Piazzetta"
    },
    "navRoute": {
      "it": "Percorso",
      "en": "Route"
    },
    "navHistory": {
      "it": "Storia & Galleria",
      "en": "History & Gallery"
    },
    "navSchedule": {
      "it": "Orari & Tariffe",
      "en": "Times & Fares"
    },
    "navFaq": {
      "it": "FAQ",
      "en": "FAQ"
    },
    "navFoto": {
      "it": "Foto",
      "en": "Photos"
    },
    "navEditoriale": {
      "it": "Editoriale",
      "en": "Stories"
    }
  },
  "Stato del servizio": {
    "statoServizio": {
      "scelta": "attivo"
    },
    "statusActive": {
      "it": "Servizio Attivo",
      "en": "Service Active"
    },
    "statusClosed": {
      "it": "Chiuso per ordinaria manutenzione",
      "en": "Closed for routine maintenance"
    },
    "avvisoTitle": {
      "it": "È attivo il servizio sostitutivo con autobus",
      "en": "A replacement bus service is running"
    },
    "avvisoText": {
      "it": "Gli autobus collegano Marina Grande e Capri centro fino alla riapertura della funicolare.",
      "en": "Buses connect Marina Grande and Capri town centre until the funicular reopens."
    },
    "avvisoFoto": {
      "file": ""
    }
  },
  "In alto: foto e titolo": {
    "photoPin": {
      "it": "Entrata qui",
      "en": "Entrance here"
    },
    "photoCaption": {
      "it": "Marina Grande: sbarcati dal traghetto, cerca l'arco bianco con la scritta FUNICOLARE accanto al Bar Aprea.",
      "en": "Marina Grande: once off the ferry, look for the white arch marked FUNICOLARE next to Bar Aprea."
    },
    "nextDepartureLabel": {
      "it": "Prossima corsa tra:",
      "en": "Next departure in:"
    },
    "heroTitle": {
      "it": "Dal porto alla Piazzetta in 4 minuti",
      "en": "From the port to the Piazzetta in 4 minutes"
    },
    "heroSubtitle": {
      "it": "Il collegamento storico e panoramico tra Marina Grande e il cuore di Capri. Corse frequenti, vista sul Golfo di Napoli e accesso immediato al centro.",
      "en": "The historic scenic link between Marina Grande and the heart of Capri. Frequent rides, views over the Bay of Naples, and instant access to town."
    },
    "ctaSchedule": {
      "it": "Orari & Biglietti",
      "en": "Times & Tickets"
    },
    "ctaHistory": {
      "it": "Scopri la Storia",
      "en": "Explore History"
    }
  },
  "Percorso: titolo": {
    "routeEyebrow": {
      "it": "Il Percorso",
      "en": "The Route"
    },
    "routeTitle": {
      "it": "Due stazioni, un unico panorama",
      "en": "Two stations, one unforgettable view"
    },
    "routeDesc": {
      "it": "Parti dal molo di Marina Grande e sali tra limoneti e gallerie fino a Piazza Umberto I (la Piazzetta).",
      "en": "Start from the Marina Grande pier and ride past lemon groves and tunnels straight to Piazza Umberto I (the Piazzetta)."
    }
  },
  "Percorso: accanto al disegno di Marina Grande": {
    "mapTitle": {
      "it": "Dal traghetto alla funicolare",
      "en": "From the ferry to the funicular"
    },
    "mapStep1": {
      "it": "Scendi dal traghetto e percorri il molo verso terra.",
      "en": "Get off the ferry and walk along the pier toward land."
    },
    "mapStep2": {
      "it": "Alla fine del molo gira a destra: la biglietteria è all'angolo dell'edificio.",
      "en": "At the end of the pier turn right: the ticket office is at the corner of the building."
    },
    "mapStep3": {
      "it": "Con il biglietto attraversa e prosegui sul lungomare fino all'arco bianco FUNICOLARE.",
      "en": "Ticket in hand, cross over and follow the seafront to the white FUNICOLARE arch."
    },
    "mapCard": {
      "it": "Hai una carta di credito o di debito contactless? Vai direttamente all'arco (3) e paga ai tornelli, senza passare dalla biglietteria.",
      "en": "Have a contactless credit or debit card? Go straight to the arch (3) and pay at the turnstiles, skipping the ticket office."
    }
  },
  "Percorso: accanto al disegno della Piazzetta": {
    "piazTitle": {
      "it": "In Piazzetta: dove si prende la funicolare",
      "en": "In the Piazzetta: where to catch the funicular"
    },
    "piazText": {
      "it": "La stazione superiore è in Piazza Umberto I, accanto al campanile con l'orologio. L'ingresso è sotto la tenda verde, sul lato della terrazza panoramica.",
      "en": "The upper station is on Piazza Umberto I, next to the clock tower. The entrance is under the green awning, on the panoramic terrace side"
    },
    "piazTip": {
      "it": "Dalla piazza sali sulla terrazza panoramica: l'ingresso è lì. Dalla terrazza si vede tutto il Golfo, vale una sosta prima di scendere al porto.",
      "en": "From the square, step onto the panoramic terrace: the entrance is there. The terrace looks over the whole Bay, worth a stop before heading down to the port."
    }
  },
  "Percorso: scheda stazione Marina Grande": {
    "valleyBadge": {
      "it": "Stazione a Valle • Porto",
      "en": "Lower Station • Port"
    },
    "valleyName": {
      "it": "Marina Grande",
      "en": "Marina Grande"
    },
    "valleyAddress": {
      "it": "Via Cristoforo Colombo, 14 — 80073 Capri (NA)",
      "en": "Via Cristoforo Colombo, 14 — 80073 Capri (NA)"
    },
    "valleyDesc": {
      "it": "Situata proprio di fronte allo sbarco di traghetti e aliscafi. Le biglietterie si trovano a pochi metri dall'ingresso dei tornelli.",
      "en": "Located directly across from ferry and hydrofoil arrivals. Ticket offices are just a few steps from the turnstiles."
    },
    "openingHoursLabel": {
      "it": "Orari indicativi",
      "en": "Typical hours"
    },
    "valleyHours": {
      "it": "06:30 – 23:00",
      "en": "06:30 – 23:00"
    }
  },
  "Percorso: scheda stazione Piazzetta": {
    "summitBadge": {
      "it": "Stazione a Monte • Centro di Capri",
      "en": "Upper Station • Capri Town Center"
    },
    "summitName": {
      "it": "Piazzetta (Capri Centro)",
      "en": "Piazzetta (Capri Center)"
    },
    "summitAddress": {
      "it": "Piazza Umberto I — 80073 Capri (NA)",
      "en": "Piazza Umberto I — 80073 Capri (NA)"
    },
    "summitDesc": {
      "it": "Sbocca direttamente accanto alla celebre Piazzetta e alla terrazza panoramica. A pochi passi partono i bus verso Anacapri e Marina Piccola con la soc. ATC - Azienda Trasporti Campana.",
      "en": "Opens right next to the iconic Piazzetta and panoramic terrace. Local buses to Anacapri and Marina Piccola depart nearby  with soc. ATC - Azienda Trasporti Campana."
    },
    "summitHours": {
      "it": "06:30 – 21:20*",
      "en": "06:30 – 21:20*"
    }
  },
  "Percorso: dati tecnici": {
    "statLengthValue": {
      "it": "663 m",
      "en": "663 m"
    },
    "statLength": {
      "it": "Lunghezza tracciato",
      "en": "Track length"
    },
    "statElevationValue": {
      "it": "139 m",
      "en": "139 m"
    },
    "statElevation": {
      "it": "Dislivello superato",
      "en": "Elevation gain"
    },
    "statTimeValue": {
      "it": "~4 min",
      "en": "~4 min"
    },
    "statTime": {
      "it": "Durata del viaggio",
      "en": "Travel time"
    },
    "statSlopeValue": {
      "it": "~39%",
      "en": "~39%"
    },
    "statSlope": {
      "it": "Pendenza massima",
      "en": "Max gradient"
    },
    "statYearValue": {
      "it": "1905",
      "en": "1905"
    },
    "statYear": {
      "it": "Apertura al pubblico",
      "en": "Opened to the public"
    }
  },
  "Storia: titolo": {
    "historyEyebrow": {
      "it": "Storia & Galleria",
      "en": "History & Gallery"
    },
    "historyTitle": {
      "it": "Oltre un secolo di viaggi su rotaia",
      "en": "Over a century of rail travel"
    },
    "historySubtitle": {
      "it": "Dalle antiche mulattiere di Marina Grande alle moderne vetture rosse climatizzate: scopri le tappe principali dell'impianto.",
      "en": "From ancient mule tracks at Marina Grande to modern air-conditioned red carriages: discover the milestones of Capri's funicular."
    }
  },
  "Storia: contesto": {
    "capriHistBadge": {
      "it": "Il contesto dell'isola",
      "en": "The island context"
    },
    "capriHistTitle": {
      "it": "Capri e la nascita della Funicolare",
      "en": "Capri & the Birth of the Funicular"
    },
    "capriHistLead": {
      "it": "Come un'isola un tempo inaccessibile è diventata il Salotto del Mondo grazie a una rivoluzione su rotaia.",
      "en": "How a once-isolated island became the 'Living Room of the World' thanks to a rail revolution."
    },
    "era1Tag": {
      "it": "I sec. d.C.",
      "en": "1st Century AD"
    },
    "era1Title": {
      "it": "Antica Roma & Capri imperiale",
      "en": "Ancient Rome & Imperial Capri"
    },
    "era1Desc": {
      "it": "Scelta dagli imperatori Augusto e Tiberio (celebre la sua Villa Jovis), Capri era un rifugio isolato e difeso dalle scogliere, raggiungibile dal mare soltanto attraverso ripidi sentieri e scale scolpite nella roccia.",
      "en": "Chosen by Emperors Augustus and Tiberius (famous for Villa Jovis), Capri was an isolated retreat guarded by sheer cliffs, reachable from the sea only via steep paths and rock-cut stairs."
    },
    "era1Foot": {
      "it": "Accesso: scale e sentieri",
      "en": "Access: stairs and footpaths"
    },
    "era2Tag": {
      "it": "1826 – Fine '800",
      "en": "1826 – Late 1800s"
    },
    "era2Title": {
      "it": "Ottocento & il Grand Tour",
      "en": "19th Century & the Grand Tour"
    },
    "era2Desc": {
      "it": "Con la riscoperta della Grotta Azzurra nel 1826, artisti, scrittori e viaggiatori europei affollarono l'isola. I primi vaporetti approdavano a Marina Grande, ma per salire in Piazzetta restava soltanto la faticosa mulattiera a dorso di mulo.",
      "en": "After the rediscovery of the Blue Grotto in 1826, artists, writers, and European travelers flocked to the island. Early ferries docked at Marina Grande, yet only an exhausting mule track led up to the Piazzetta."
    },
    "era2Foot": {
      "it": "Accesso: mulattiera e muli",
      "en": "Access: mule tracks"
    },
    "era3Tag": {
      "it": "1905 – Oggi",
      "en": "1905 – Today"
    },
    "era3Title": {
      "it": "Novecento & icona internazionale",
      "en": "20th Century & Global Icon"
    },
    "era3Desc": {
      "it": "Nel 1905 la funicolare progettata dall'ingegner Gioacchino Luigi Mellucci trasformò la lunga salita in un viaggio di pochi minuti. La Piazzetta divenne il «Salotto del Mondo» e la funicolare il simbolo della mobilità sostenibile per residenti e visitatori.",
      "en": "In 1905 the funicular designed by engineer Gioacchino Luigi Mellucci turned a slow climb into a ride of just a few minutes. The Piazzetta became the 'Living Room of the World' and the funicular a symbol of sustainable mobility for residents and visitors."
    },
    "era3Foot": {
      "it": "Accesso: 4 minuti su rotaia",
      "en": "Access: 4 minutes by rail"
    }
  },
  "Storia: tappe": {
    "tl1Year": {
      "it": "1892 – Primi del '900",
      "en": "1892 – Early 1900s"
    },
    "tl1Title": {
      "it": "Le origini e la mulattiera",
      "en": "Origins & the mule track"
    },
    "tl1Desc": {
      "it": "Prima della funicolare, per salire da Marina Grande al centro di Capri si andava a piedi o a dorso di mulo. Nel 1892 gli isolani, stanchi di quella fatica, formarono un comitato per costruire un impianto che unisse il porto alla Piazzetta. A realizzarlo fu poi una società creata apposta, la SIPPIC, che gestisce la funicolare ancora oggi.",
      "en": "Before the funicular, the way up from Marina Grande to Capri town was on foot or by mule. In 1892 the islanders, tired of the climb, formed a committee to build a line linking the port with the Piazzetta. It was then built by a company set up for the purpose, SIPPIC, which still runs the funicular today."
    },
    "tl2Year": {
      "it": "1905 – 1907",
      "en": "1905 – 1907"
    },
    "tl2Title": {
      "it": "L'apertura e l'inaugurazione",
      "en": "Opening and inauguration"
    },
    "tl2Desc": {
      "it": "Progettata dall'ingegnere Gioacchino Luigi Mellucci e costruita dalla ditta Von Roll, la funicolare aprì al pubblico nel 1905 senza clamore; l'inaugurazione ufficiale arrivò due anni dopo, nel 1907. Superava 139 metri di dislivello in pochi minuti, con una corsa ogni mezz'ora. Nelle sue cabine capresi e forestieri si incontravano e facevano amicizia: per questo si parla di «miracolo sociale».\n\nFonte: [Wikipedia](https://it.wikipedia.org/wiki/Funicolare_di_Capri)",
      "en": "Designed by engineer Gioacchino Luigi Mellucci and built by Von Roll, the funicular quietly opened to the public in 1905; the official inauguration came two years later, in 1907. It climbed 139 meters in a few minutes, with a ride every half hour. Islanders and visitors met and made friends in its cars, which is why it is called a \"social miracle\".\n\nSource: [Wikipedia](https://en.wikipedia.org/wiki/Capri_funicular)"
    },
    "tl3Year": {
      "it": "1958",
      "en": "1958"
    },
    "tl3Title": {
      "it": "Ammodernamenti e boom turistico",
      "en": "Modernization & tourism boom"
    },
    "tl3Desc": {
      "it": "Nel 1958 l'impianto fu ricostruito: le vecchie vetture a quattro ruote lasciarono il posto a vetture molto più grandi e fu sostituito anche il sistema di trazione, per accogliere il numero crescente di passeggeri.",
      "en": "In 1958 the line was rebuilt: the old four-wheeled cars gave way to much larger ones and the haulage equipment was also replaced, to serve the growing number of passengers."
    },
    "tl4Year": {
      "it": "1991 – 2018 – Oggi",
      "en": "1991 – 2018 – Today"
    },
    "tl4Title": {
      "it": "Le grandi revisioni e le vetture rosse",
      "en": "Major overhauls & red carriages"
    },
    "tl4Desc": {
      "it": "Nel 1991 furono sostituiti di nuovo vetture e sistema di trazione. Nel 2018, con quattro mesi di lavori, sono stati cambiati i motori e rinnovate le due vetture, con il 20% di posti in più. Oggi le vetture rosse salgono tra gallerie, archi in pietra e terrazze affacciate sui limoneti.",
      "en": "In 1991 the cars and haulage equipment were replaced once again. In 2018, during four months of work, the motors were changed and the two cars were remodelled, adding 20% more capacity. Today the red cars climb through tunnels, stone arches and lemon-lined terraces."
    }
  },
  "Galleria foto": {
    "gal1Cap": {
      "it": "L'ingresso della funicolare a Marina Grande, oggi",
      "en": "The funicular entrance at Marina Grande today"
    },
    "gal2Badge": {
      "it": "1905 – 1950",
      "en": "1905 – 1950"
    },
    "gal2Cap": {
      "it": "La vettura rossa in salita verso la Piazzetta",
      "en": "The red car climbing toward the Piazzetta"
    },
    "gal3Badge": {
      "it": "Cartolina",
      "en": "Postcard"
    },
    "gal3Cap": {
      "it": "Cartolina d'epoca: la vettura esce dalla galleria",
      "en": "Vintage postcard: the car leaving the tunnel"
    },
    "gal1Foto": {
      "file": "img/ingresso-funicolare.jpg",
      "larghezza": 705,
      "altezza": 680
    },
    "gal2Foto": {
      "file": "img/vettura-rossa.jpg"
    },
    "gal3Foto": {
      "file": "img/cartolina-funicolare-epoca.jpg",
      "larghezza": 960,
      "altezza": 598
    }
  },
  "Orari: titoli": {
    "scheduleEyebrow": {
      "it": "Orari & Tariffe",
      "en": "Schedules & Fares"
    },
    "scheduleTitle": {
      "it": "Pianifica la tua salita",
      "en": "Plan your ride"
    },
    "scheduleSubtitle": {
      "it": "Seleziona la stagione per visualizzare le fasce indicative delle corse e le tariffe principali.",
      "en": "Select a season to view indicative operating hours and main ticket fares."
    },
    "scheduleSubtitleUnica": {
      "it": "Le fasce indicative delle corse e le tariffe principali.",
      "en": "Indicative operating hours and main ticket fares."
    },
    "thDay": {
      "it": "Giorno / Fascia",
      "en": "Day / Period"
    },
    "thFirst": {
      "it": "Prima corsa",
      "en": "First ride"
    },
    "thLast": {
      "it": "Ultima corsa",
      "en": "Last ride"
    },
    "scheduleNote": {
      "it": "* Le fasce orarie possono subire variazioni per manutenzione o decisioni dell'operatore locale. Dopo la chiusura serale il collegamento è garantito dal servizio bus della soc. ATC - Azienda trasporti campana",
      "en": "* Operating hours may vary due to maintenance or operator decisions. After evening closure, bus from ATC society services remain available."
    }
  },
  "Prezzi": {
    "faresTitle": {
      "it": "Tariffe Indicative",
      "en": "Indicative Fares"
    },
    "fareSingle": {
      "it": "Corsa singola",
      "en": "Single ticket"
    },
    "fareSingleSub": {
      "it": "Adulti (non residenti)",
      "en": "Adults (non-residents)"
    },
    "fareSinglePrice": {
      "it": "€ 2,50",
      "en": "€ 2,50"
    },
    "fareLuggage": {
      "it": "Bagagli ingombranti",
      "en": "Large luggage"
    },
    "fareLuggageSub": {
      "it": "Valigie grandi oltre il formato cabina",
      "en": "Suitcases exceeding cabin size"
    },
    "fareLuggagePrice": {
      "it": "€ 2,50*",
      "en": "€ 2,50*"
    },
    "farePets": {
      "it": "Animali domestici",
      "en": "Pets"
    },
    "farePetsSub": {
      "it": "Con guinzaglio e museruola / trasportino",
      "en": "On leash with muzzle / carrier"
    },
    "farePetsPrice": {
      "it": "2,50",
      "en": "2,50"
    },
    "faresDisclaimer": {
      "it": "Nota: i prezzi riportati sono puramente indicativi e possono variare in base alla stagione o a delibere locali. Verifica sempre in biglietteria.",
      "en": "Note: prices shown are indicative and may vary by season or local regulation. Always check at the ticket office."
    },
    "crowdTitle": {
      "it": "Consiglio sull'affluenza al porto",
      "en": "Port queue advisory"
    },
    "crowdText": {
      "it": "Tra le 09:30 e le 12:30 (coincidenza arrivi aliscafi da Napoli e Sorrento) e al rientro serale (16:30 – 18:30) possono formarsi code alla biglietteria. Valuta l'acquisto anticipato.",
      "en": "Between 09:30 and 12:30 (hydrofoil arrivals from Naples and Sorrento) and late afternoon (16:30 – 18:30), queues may form at the ticket office."
    }
  },
  "Consigli pratici": {
    "tipsEyebrow": {
      "it": "Consigli Pratici",
      "en": "Travel Tips"
    },
    "tipsTitle": {
      "it": "Tutto quello che serve prima di partire",
      "en": "Good to know before you board"
    },
    "tip1Title": {
      "it": "Valigie & Bagagli",
      "en": "Luggage & Bags"
    },
    "tip1Desc": {
      "it": "I vagoni sono comodi per zaini e trolley da cabina. Per valigie molto grandi è previsto un supplemento e puoi valutare i servizi di facchinaggio dal porto agli hotel.",
      "en": "Cars easily fit backpacks and cabin trolleys. Large suitcases require an extra ticket; porter services from the port to hotels are also available."
    },
    "tip2Title": {
      "it": "Biglietterie al Porto",
      "en": "Port Ticket Offices"
    },
    "tip2Desc": {
      "it": "Appena sceso dall'aliscafo trovi la biglietteria sulla destra lungo la banchina principale. È consigliabile tenere pronta la carta contactless o contanti di piccolo taglio.",
      "en": "After stepping off the ferry, the ticket office is right along the main pier. Keep a contactless card or small cash handy."
    },
    "tip3Title": {
      "it": "Verso Anacapri",
      "en": "Going to Anacapri"
    },
    "tip3Desc": {
      "it": "La funicolare si ferma a Capri Centro (Piazzetta). Per raggiungere Anacapri, la Grotta Azzurra o il Monte Solaro puoi prendere il bus locale gestito dalla soc. ATC - Azienda trasporti campana a 50 metri dall'ingresso della funicolare.",
      "en": "The funicular stops at Capri Center (Piazzetta). To reach Anacapri, the Blue Grotto, or Mount Solaro, take a local bus of ATC - Azienda Trasporti Campana at 50 mt. form Funicolar gate"
    }
  },
  "Domande frequenti": {
    "faqTitle": {
      "it": "Domande Frequenti",
      "en": "Frequently Asked Questions"
    },
    "faq1Q": {
      "it": "Dove si comprano i biglietti della funicolare?",
      "en": "Where do I buy funicular tickets?"
    },
    "faq1A": {
      "it": "I biglietti si acquistano presso le biglietterie fisiche situate di fronte agli imbarchi di Marina Grande oppure all'ingresso della stazione della Piazzetta. Verifica sul posto eventuali varchi con pagamento contactless diretto con carta di credito/debito.",
      "en": "Tickets are sold at the physical booths in front of the Marina Grande ferry docks or at the Piazzetta station entrance. Check on site for direct contactless gates."
    },
    "faq2Q": {
      "it": "Posso portare bagagli grandi o valigie?",
      "en": "Can I bring large luggage or suitcases?"
    },
    "faq2A": {
      "it": "Sì, è consentito portare bagagli, ma per colli ingombranti oltre le dimensioni standard da cabina è previsto un titolo di viaggio aggiuntivo.",
      "en": "Yes, luggage is permitted, though bulky items beyond cabin size require an extra ticket. "
    },
    "faq3Q": {
      "it": "Gli animali domestici sono ammessi?",
      "en": "Are pets allowed on board?"
    },
    "faq3A": {
      "it": "Sì, sono ammessi solo gli animali domestici. I cani devono avere guinzaglio e museruola, pagano il biglietto secondo le tariffe vigenti e non possono salire nelle ore di forte affluenza. Chi viaggia con un animale deve adottare le precauzioni necessarie e vigilare sulla sicurezza propria e degli altri.",
      "en": "Yes, but only domestic animals are allowed. Dogs must be on a leash and wear a muzzle, need a ticket at the current fare, and cannot board at very busy times. Anyone travelling with an animal must take the necessary precautions and look after their own safety and that of others."
    },
    "faq4Q": {
      "it": "La funicolare è accessibile con passeggini o sedie a rotelle?",
      "en": "Is the funicular accessible for strollers or wheelchairs?"
    },
    "faq4A": {
      "it": "Certamente. Entrambe le stazioni dispongono di accessi dedicati e personale di assistenza. Per passeggini o carrozzine conviene segnalarsi al personale ai varchi per salire nelle carrozze con spazio pianeggiante riservato.",
      "en": "Sure. Both stations offer dedicated access and staff assistance. Please notify staff at the gates to board the flat-floor priority area."
    },
    "faq5Q": {
      "it": "Cosa succede durante la chiusura serale?",
      "en": "What happens in bad weather or after closing time?"
    },
    "faq5A": {
      "it": "Oltre l'orario di chiusura serale, sono attivi i collegamenti sostitutivi con i bus pubblici locali della soc. ATC Azienda trasporti campana.",
      "en": "After evening closure, replacement local buses of ATC society"
    },
    "faqNuovo1Q": {
      "it": "Quale è il comportamento da tenere in funicolare?",
      "en": "How should passengers behave on the funicular?"
    },
    "faqNuovo1A": {
      "it": "Dal Regolamento di esercizio, Rev. 11/2019 (Decreto del Ministero delle Infrastrutture e dei Trasporti 11 maggio 2017 e succ. mod. ed integr.)\n\nSi elencano le principali disposizioni per i viaggiatori:\n\na) I viaggiatori devono munirsi del prescritto titolo di viaggio prima di servirsi dell'impianto. Il biglietto deve essere esibito al personale a richiesta. Nel prezzo del biglietto è compreso il diritto al trasporto di un piccolo bagaglio purché non ecceda il peso di Kg. 10 e le dimensioni di cm. 25x30x50 (art. 12 legge Regionale n° 9 del 26/01/87). Se eccede il peso o le dimensioni predette, dovrà essere pagato il biglietto in base alle tariffe vigenti. È consentito il trasporto di altro tipo di bagaglio o attrezzatura sportiva, secondo modalità stabilite nel presente regolamento, in modo che ciò non costituisca intralcio e pericolo per i viaggiatori.\n• Il viaggiatore che fosse trovato sprovvisto di biglietto è tenuto a pagare la sanzione amministrativa prevista dalla Legge Regionale n° 13 del 13/08/1998 (e succ. mod. ed integr.).\n• L'importo del biglietto delle persone non ammesse a viaggiare verrà rimborsato.\n• I bambini possono viaggiare solo se accompagnati.\n• I bambini di altezza inferiore ad un metro viaggiano gratuitamente.\n• È consentito ai viaggiatori di portare un bagaglio a mano.\n\nb) È vietato viaggiare a torso nudo o in costume da bagno.\n\nc) I cani (al seguito del proprietario) ammessi a viaggiare devono essere muniti di guinzaglio e di museruola e pagheranno il biglietto secondo le tariffe vigenti. Essi non saranno ammessi a viaggiare nelle ore di forte affluenza di pubblico (art. 16 DPR 753/80).\n\nd) Nelle vetture è proibito fumare, sputare, cantare, suonare, gridare, fare questua ed in generale fare cose che possano arrecare molestia agli altri viaggiatori (artt. 28-29-30 DPR 753/80).\n\ne) È vietato gettare materiali o rifiuti fuori dai finestrini, sporgersi dagli stessi, appoggiarsi alle porte scorrevoli, poggiare i piedi sui sedili, danneggiare o imbrattare in qualsiasi modo le vetture o le pareti delle stazioni e delle sale di aspetto (art. 27 DPR 753/80).\n\nf) È vietato l'uso delle maniglie di arresto e dei dispositivi di emergenza installati negli scompartimenti delle vetture se non nel caso di reale ed effettivo pericolo: i trasgressori saranno denunciati all'Autorità Giudiziaria (art. 26 DPR 753/80).\n\ng) I viaggiatori portanti armi da fuoco, all'ingresso della stazione, dovranno far constatare che le armi sono scariche; non ottemperando a queste disposizioni, sarà loro vietato l'accesso alle vetture e non avranno diritto al rimborso del biglietto eventualmente già acquistato. Gli agenti delle Forze dell'ordine non sono tenuti alla osservanza di questa disposizione.\n\nh) I viaggiatori, a salvaguardia della propria incolumità, dovranno conformarsi alle avvertenze ed inviti del personale per quanto concerne l'ordine, la regolarità e la sicurezza dell'esercizio (art. 17 DPR n° 753 dell'11/07/80).\n\ni) I viaggiatori risponderanno della rottura di vetri o di altri danni da essi causati alle vetture, manufatti ecc.; dovranno prontamente versare il relativo risarcimento al personale di servizio, nella misura che sarà da questi indicata, salvo ai viaggiatori stessi il diritto di avanzare reclamo alla Direzione di Esercizio (art. 29 DPR n° 753 dell'11/07/80).\n\nj) In assenza del veicolo in stazione, non è consentita ai viaggiatori l'attesa sulle scale (prescrizione di servizio MCTC-USTIF di Napoli del 30.04.1999).\n\nk) L'ordine di precedenza per la salita è dato esclusivamente dall'ordine di presentazione alla partenza salvo che per il personale di servizio, gli incaricati della sorveglianza e soccorso e per gli speciali casi approvati dall'Autorità di sorveglianza.\n\nl) I viaggiatori sono tenuti a rispettare le istruzioni indicate dagli appositi cartelli monitori affissi sia nelle stazioni che in linea. Devono altresì rispettare le norme emanate dalle Autorità di sorveglianza ed osservare tutte le altre particolari disposizioni che, al fine di evitare incidenti, vengono impartite dal personale dell'impianto.\n\nm) È vietata la salita alle persone in evidente stato di alterazione delle condizioni psichiche ovvero quelle portanti oggetti che impediscono un'agevole salita sui veicoli, nonché quelle che per il loro stato o il loro comportamento possano pregiudicare la sicurezza propria e degli altri viaggiatori, disturbare i viaggiatori e turbare l'ordine pubblico.",
      "en": "From the Operating Regulations, Rev. 11/2019 (Decree of the Ministry of Infrastructure and Transport of 11 May 2017, as amended). This is a courtesy translation: the Italian text prevails.\n\nThe main rules for passengers are listed below:\n\na) Passengers must obtain the required ticket before using the funicular. The ticket must be shown to staff on request. The ticket price includes the right to carry one small piece of luggage, provided it does not exceed 10 kg in weight and 25x30x50 cm in size (art. 12, Regional Law no. 9 of 26/01/87). If it exceeds this weight or size, a ticket must be paid for it at the current fares. Other types of luggage or sports equipment may be carried, as set out in these regulations, provided they do not obstruct or endanger passengers.\n• Passengers found without a ticket must pay the administrative penalty set by Regional Law no. 13 of 13/08/1998 (as amended).\n• The ticket price will be refunded to persons who are not allowed to travel.\n• Children may travel only if accompanied.\n• Children under one metre in height travel free of charge.\n• Passengers may carry one piece of hand luggage.\n\nb) Travelling bare-chested or in swimwear is forbidden.\n\nc) Dogs (accompanying their owner) allowed to travel must be on a leash and wear a muzzle, and must have a ticket at the current fares. They are not allowed to travel at very busy times (art. 16, Presidential Decree 753/80).\n\nd) In the cars it is forbidden to smoke, spit, sing, play music, shout, beg and, in general, do anything that may disturb other passengers (arts. 28-29-30, Presidential Decree 753/80).\n\ne) It is forbidden to throw objects or litter out of the windows, lean out of them, lean against the sliding doors, put your feet on the seats, or damage or soil in any way the cars or the walls of the stations and waiting rooms (art. 27, Presidential Decree 753/80).\n\nf) It is forbidden to use the stop handles and emergency devices installed in the car compartments except in case of real and actual danger: offenders will be reported to the judicial authorities (art. 26, Presidential Decree 753/80).\n\ng) Passengers carrying firearms must show, at the station entrance, that the weapons are unloaded; if they fail to comply, they will be refused access to the cars and will not be entitled to a refund of any ticket already purchased. Law enforcement officers are not required to comply with this rule.\n\nh) For their own safety, passengers must follow the warnings and requests of staff concerning order, regularity and safety of operation (art. 17, Presidential Decree no. 753 of 11/07/80).\n\ni) Passengers are liable for broken windows or other damage they cause to the cars, structures, etc.; they must promptly pay the relevant compensation to the staff on duty, in the amount indicated by them, without prejudice to the passengers' right to lodge a complaint with the Operations Management (art. 29, Presidential Decree no. 753 of 11/07/80).\n\nj) When there is no car in the station, passengers are not allowed to wait on the stairs (service requirement of MCTC-USTIF, Naples, of 30.04.1999).\n\nk) Boarding priority is determined solely by order of arrival at the departure point, except for service staff, persons in charge of surveillance and rescue, and special cases approved by the supervisory authority.\n\nl) Passengers must follow the instructions on the notices displayed in the stations and along the line. They must also comply with the rules issued by the supervisory authorities and with any other specific instructions given by the funicular staff to prevent accidents.\n\nm) Boarding is forbidden to persons in an evident state of mental alteration, to those carrying objects that prevent easy boarding, and to those whose condition or behaviour may endanger their own safety or that of other passengers, disturb passengers or disrupt public order."
    },
    "faqNuovo2Q": {
      "it": "Cosa è possibile portare in funicolare",
      "en": "What you can bring on the funicular"
    },
    "faqNuovo2A": {
      "it": "Il trasporto di cose può essere consentito se lo spazio lo permette e se la sicurezza delle persone e dell'impianto\nnon è compromessa in ragione della stabilità, del peso, dell'ingombro (in generale è da considerarsi ingombrante\no non trasportabile un oggetto che abbia un peso eccessivo oppure una forma che condizioni il corretto accesso\nPagina 16 di 19\nal veicolo da parte dei viaggiatori, o che possa far variare i franchi imposti dalla sagoma limite in linea ed in\nstazione, o che impedisca l'uso corretto delle protezioni per i viaggiatori) e della pericolosità (ad esempio pericolo\ndi esplosione, incendio, tossicità).\nSpecifiche informazioni sono esposte al pubblico.",
      "en": "The transport of items may be permitted, provided that space allows and that the safety of passengers and the transport system is not compromised—whether in terms of stability, weight, or bulk (in general, an object is considered bulky or unsuitable for transport if it is excessively heavy, has a shape that hinders proper passenger access to the vehicle, risks encroaching upon the clearance limits along the line or in stations, or interferes with the proper use of passenger safety features) or in terms of potential hazards (such as the risk of explosion, fire, or toxicity).\nSpecific information is made available to the public."
    }
  },
  "Argomenti nuovi": {},
  "Fondo pagina": {
    "footerTagline": {
      "it": "Collegamento rapido Marina Grande ↔ Piazza Umberto I (Piazzetta), Isola di Capri.",
      "en": "Express link Marina Grande ↔ Piazza Umberto I (Piazzetta), Island of Capri."
    },
    "footerAddressLabel": {
      "it": "Indirizzo valle:",
      "en": "Lower station:"
    },
    "footerAddress": {
      "it": "Via Cristoforo Colombo, 14 — Capri",
      "en": "Via Cristoforo Colombo, 14 — Capri"
    },
    "footerInfoLabel": {
      "it": "Info & Recapiti:",
      "en": "Info & Contact:"
    },
    "footerPhone": {
      "it": "+39 081 837 0419 - orario d'ufficio",
      "en": "+39 081 837 0419 - work time"
    },
    "footerEmail": {
      "it": "info@esempio-funicolarecapri.it",
      "en": "info@esempio-funicolarecapri.it"
    },
    "footerPrototype": {
      "it": "primo prototipo",
      "en": "first prototype"
    },
    "cookieTitle": {
      "it": "Cookie e privacy",
      "en": "Cookies and privacy"
    },
    "cookieText": {
      "it": "Questo sito non salva cookie propri: né tecnici, né statistici, né pubblicitari. Per questo non compare nessun banner di consenso.\n\nPer mostrare le pagine il browser si collega però a servizi esterni, che ricevono l'indirizzo IP di chi visita: GitHub Pages (ospita il sito), Google Fonts (caratteri), Tailwind CSS (grafica) e YouTube (anteprime dei video nelle pagine Foto ed Editoriale). Nella pagina Foto un video di YouTube si carica solo quando lo avvii: da quel momento YouTube può usare i propri cookie e mostrare pubblicità. Gli altri video di YouTube e gli articoli dei giornali si aprono sui rispettivi siti, che hanno le proprie regole sui cookie.\n\nSe in futuro verranno usati cookie tecnici, cioè quelli necessari al funzionamento del sito, saranno elencati qui.",
      "en": "This site does not store any cookies of its own: no technical, statistical or advertising cookies. That is why there is no consent banner.\n\nTo display the pages, however, your browser connects to external services, which receive your IP address: GitHub Pages (hosting), Google Fonts (typefaces), Tailwind CSS (styling) and YouTube (video previews on the Photos and Stories pages). On the Photos page a YouTube video loads only when you start it: from then on YouTube may use its own cookies and show adverts. Other YouTube videos and press articles open on their own sites, which have their own cookie policies.\n\nIf technical cookies, meaning those needed for the site to work, are used in the future, they will be listed here."
    },
    "footerAutore": {
      "it": "© 2026 D.F. Projects. Articoli, video e immagini di terzi appartengono ai rispettivi proprietari.",
      "en": "© 2026 D.F. Projects. Third-party articles, videos and images belong to their respective owners."
    }
  },
  "Pagina foto": {
    "paginaFotoTorna": {
      "it": "← Torna al sito",
      "en": "← Back to the site"
    },
    "paginaFotoTitle": {
      "it": "Le foto della funicolare",
      "en": "Photos of the funicular"
    },
    "paginaFotoText": {
      "it": "Capri e la sua funicolare, ieri e oggi. Clicca su una foto per ingrandirla.",
      "en": "Capri and its funicular, past and present. Click a photo to enlarge it."
    },
    "scattoNuovo1Foto": {
      "file": "img/ingresso-funicolare.jpg",
      "larghezza": 705,
      "altezza": 680
    },
    "scattoNuovo1Title": {
      "it": "L'ingresso a Marina Grande",
      "en": "The entrance at Marina Grande"
    },
    "scattoNuovo1Desc": {
      "it": "L'arco bianco con la scritta FUNICOLARE, accanto al Bar Aprea: da qui si sale in Piazzetta.",
      "en": "The white arch marked FUNICOLARE, next to Bar Aprea: the ride up to the Piazzetta starts here."
    },
    "scattoNuovo2Foto": {
      "file": "img/cartolina-funicolare-epoca.jpg",
      "larghezza": 960,
      "altezza": 598
    },
    "scattoNuovo2Title": {
      "it": "Cartolina d'epoca",
      "en": "Vintage postcard"
    },
    "scattoNuovo2Desc": {
      "it": "La vettura esce dalla galleria, mentre alcune persone la guardano dalla terrazza sopra l'arco.",
      "en": "The car leaves the tunnel while people watch from the terrace above the arch."
    },
    "scattoNuovo3Foto": {
      "file": "img/ingresso-arco-tornelli.jpg",
      "larghezza": 600,
      "altezza": 953
    },
    "scattoNuovo3Title": {
      "it": "Sotto l'arco, i tornelli",
      "en": "The turnstiles under the arch"
    },
    "scattoNuovo3Desc": {
      "it": "Superato l'arco di Marina Grande si trovano i tornelli per salire a bordo.",
      "en": "Just past the Marina Grande arch are the turnstiles leading to the cars."
    },
    "scattoNuovo4Foto": {
      "file": "img/piazzetta-stilizzata.jpg",
      "larghezza": 1872,
      "altezza": 1264
    },
    "scattoNuovo4Title": {
      "it": "La Piazzetta disegnata",
      "en": "The Piazzetta, illustrated"
    },
    "scattoNuovo4Desc": {
      "it": "Il campanile con l'orologio e, sotto la tenda verde, l'ingresso della stazione superiore.",
      "en": "The clock tower and, under the green awning, the entrance to the upper station."
    },
    "scattoNuovo5Foto": {
      "file": "img/marina-grande-stilizzata.jpg",
      "larghezza": 1901,
      "altezza": 839
    },
    "scattoNuovo5Title": {
      "it": "Marina Grande disegnata",
      "en": "Marina Grande, illustrated"
    },
    "scattoNuovo5Desc": {
      "it": "Il percorso a piedi dal molo alla biglietteria e poi all'arco della funicolare.",
      "en": "The walk from the pier to the ticket office and on to the funicular arch."
    }
  },
  "Pagina foto: video": {
    "videoTitle": {
      "it": "I video della funicolare",
      "en": "Videos of the funicular"
    },
    "videoNuovo1Title": {
      "it": "La salita in funicolare",
      "en": "The ride up on the funicular"
    },
    "videoNuovo1Desc": {
      "it": "Da Marina Grande alla Piazzetta, visto dalla vettura.",
      "en": "From Marina Grande to the Piazzetta, seen from the car."
    },
    "videoNuovo1Link": {
      "link": "video/salita.mp4"
    },
    "videoNuovo1Foto": {
      "file": "img/salita-copertina.jpg",
      "larghezza": 960,
      "altezza": 540
    },
    "videoNuovo2Title": {
      "it": "Totally Spies! L'isola dei gladiatori",
      "en": "Totally Spies! L'isola dei gladiatori (in Italian)"
    },
    "videoNuovo2Desc": {
      "it": "",
      "en": ""
    },
    "videoNuovo2Link": {
      "link": "https://youtu.be/gEeMQPwRycY?si=kE2izwP_PZbrF2aF&t=1598"
    },
    "videoNuovo2Foto": {
      "file": ""
    }
  },
  "Pagina editoriale": {
    "editorialeTitle": {
      "it": "Editoriale",
      "en": "Stories"
    },
    "editorialeText": {
      "it": "Articoli, notizie dai giornali, video e foto sulla funicolare e sull'isola.",
      "en": "Articles, press coverage, videos and photos about the funicular and the island."
    },
    "pezzoNuovo1Foto": {
      "file": "img/cartolina-funicolare-epoca.jpg",
      "larghezza": 960,
      "altezza": 598
    },
    "pezzoNuovo1Title": {
      "it": "Quattro minuti tra mare e limoni",
      "en": "Four minutes between sea and lemon groves"
    },
    "pezzoNuovo1Fonte": {
      "it": "Redazione",
      "en": "Editorial team"
    },
    "pezzoNuovo1Data": {
      "it": "25 dicembre 2026",
      "en": "25 December 2026"
    },
    "pezzoNuovo1Desc": {
      "it": "Un viaggio breve, che molti ricordano più a lungo della traversata.",
      "en": "A short ride that many remember longer than the ferry crossing."
    },
    "pezzoNuovo1Text": {
      "it": "Si scende dal traghetto con la valigia in mano e lo sguardo già in alto, verso il paese. L'arco bianco con la scritta FUNICOLARE è lì, a pochi passi dal porto.\n\nLa vettura parte piano. Prima un tratto diritto, poi la galleria, dove si incrocia l'altra vettura che scende. Quando torna la luce compaiono i limoneti e, dietro, il Golfo di Napoli.\n\nQuattro minuti dopo le porte si aprono accanto alla Piazzetta. Prima di infilarsi tra i tavolini conviene fermarsi un momento sulla terrazza panoramica: da lì si vede tutta la strada fatta.\n\nPer organizzare la salita guarda [orari e tariffe](#orari-tariffe).",
      "en": "You step off the ferry, suitcase in hand, already looking up towards the town. The white arch marked FUNICOLARE is right there, a few steps from the port.\n\nThe car sets off gently. First a straight stretch, then the tunnel, where you pass the other car on its way down. When daylight returns, the lemon groves appear, with the Bay of Naples behind them.\n\nFour minutes later the doors open next to the Piazzetta. Before heading for the café tables, stop for a moment on the panoramic terrace: from there you can see the whole way you have come.\n\nTo plan your ride, see [times and fares](#orari-tariffe)."
    },
    "pezzoNuovo1Link": {
      "link": ""
    },
    "pezzoNuovo2Foto": {
      "file": ""
    },
    "pezzoNuovo2Title": {
      "it": "Funicolare di Capri: la storia del miracolo sociale",
      "en": "Funicolare di Capri: la storia del miracolo sociale"
    },
    "pezzoNuovo2Fonte": {
      "it": "Isola di Capri Portal",
      "en": "Isola di Capri Portal"
    },
    "pezzoNuovo2Data": {
      "it": "5 aprile 2021",
      "en": "5 April 2021"
    },
    "pezzoNuovo2Desc": {
      "it": "Come nacque l'impianto e che cosa cambiò per gli abitanti dell'isola.",
      "en": "How the line came about and what it changed for the islanders. In Italian."
    },
    "pezzoNuovo2Text": {
      "it": "",
      "en": ""
    },
    "pezzoNuovo2Link": {
      "link": "https://isoladicapriportal.com/la-funicolare-la-storia-del-miracolo-sociale/"
    },
    "pezzoNuovo3Foto": {
      "file": ""
    },
    "pezzoNuovo3Title": {
      "it": "La discesa dalla Piazzetta a Marina Grande",
      "en": "The ride down from the Piazzetta to Marina Grande"
    },
    "pezzoNuovo3Fonte": {
      "it": "Tripilare",
      "en": "Tripilare"
    },
    "pezzoNuovo3Data": {
      "it": "",
      "en": ""
    },
    "pezzoNuovo3Desc": {
      "it": "Il percorso visto dalla vettura, dal centro al porto.",
      "en": "The route seen from the car, from the town to the port."
    },
    "pezzoNuovo3Text": {
      "it": "",
      "en": ""
    },
    "pezzoNuovo3Link": {
      "link": "https://www.youtube.com/watch?v=UHoNDUh2v54"
    },
    "pezzoNuovo4Foto": {
      "file": ""
    },
    "pezzoNuovo4Title": {
      "it": "Capri, riapre la funicolare: ultimati i lavori di restyling",
      "en": "Capri, riapre la funicolare: ultimati i lavori di restyling"
    },
    "pezzoNuovo4Fonte": {
      "it": "Scisciano Notizie",
      "en": "Scisciano Notizie"
    },
    "pezzoNuovo4Data": {
      "it": "20 marzo 2025",
      "en": "20 March 2025"
    },
    "pezzoNuovo4Desc": {
      "it": "Dopo la chiusura invernale per manutenzione tornano le corse tra porto e Piazzetta.",
      "en": "Rides between the port and the Piazzetta resume after winter maintenance. In Italian."
    },
    "pezzoNuovo4Text": {
      "it": "",
      "en": ""
    },
    "pezzoNuovo4Link": {
      "link": "https://www.sciscianonotizie.it/capri-riapre-la-funicolare-ultimati-i-lavori-di-restyling/"
    },
    "pezzoNuovo5Foto": {
      "file": ""
    },
    "pezzoNuovo5Title": {
      "it": "Le strade di Capri, verso Marina Grande con la funicolare",
      "en": "The streets of Capri, down to Marina Grande by funicular"
    },
    "pezzoNuovo5Fonte": {
      "it": "losoneseiremember",
      "en": "losoneseiremember"
    },
    "pezzoNuovo5Data": {
      "it": "",
      "en": ""
    },
    "pezzoNuovo5Desc": {
      "it": "",
      "en": ""
    },
    "pezzoNuovo5Text": {
      "it": "",
      "en": ""
    },
    "pezzoNuovo5Link": {
      "link": "https://www.youtube.com/watch?v=ToOihuEL4dE"
    },
    "pezzoNuovo6Foto": {
      "file": "img/ingresso-arco-tornelli.jpg",
      "larghezza": 600,
      "altezza": 953
    },
    "pezzoNuovo6Title": {
      "it": "Sotto l'arco di Marina Grande",
      "en": "Under the Marina Grande arch"
    },
    "pezzoNuovo6Fonte": {
      "it": "",
      "en": ""
    },
    "pezzoNuovo6Data": {
      "it": "",
      "en": ""
    },
    "pezzoNuovo6Desc": {
      "it": "I tornelli da cui comincia la salita.",
      "en": "The turnstiles where the ride begins."
    },
    "pezzoNuovo6Text": {
      "it": "",
      "en": ""
    },
    "pezzoNuovo6Link": {
      "link": ""
    },
    "pezzoNuovo7Foto": {
      "file": ""
    },
    "pezzoNuovo7Title": {
      "it": "Capri, riparte la funicolare dopo due mesi di stop",
      "en": "Capri, riparte la funicolare dopo due mesi di stop"
    },
    "pezzoNuovo7Fonte": {
      "it": "Quotidiano Nazionale",
      "en": "Quotidiano Nazionale"
    },
    "pezzoNuovo7Data": {
      "it": "31 marzo 2023",
      "en": "31 March 2023"
    },
    "pezzoNuovo7Desc": {
      "it": "La ripresa del servizio mentre l'isola si prepara alla stagione estiva.",
      "en": "Service resumes as the island gets ready for the summer season. In Italian."
    },
    "pezzoNuovo7Text": {
      "it": "",
      "en": ""
    },
    "pezzoNuovo7Link": {
      "link": "https://www.quotidiano.net/napoli/capri-riparte-funicolare-nlzxjnc7"
    }
  },
  "Orari: tabelle": {
    "summerTab": {
      "it": "Stagione Estiva",
      "en": "Summer Season"
    },
    "winterTab": {
      "it": "Stagione Invernale - servizio sosittutivo con BUS ATC",
      "en": "Winter Season - replacement bus service ATC"
    },
    "summerTitle": {
      "it": "Orario Estivo (Aprile – Ottobre)",
      "en": "Summer Schedule (April – October)"
    },
    "summerFreq": {
      "it": "Ogni 8-15 min",
      "en": "Every 8-15 min"
    },
    "winterTitle": {
      "it": "Orario Invernale (Gennaio– Marzo)",
      "en": "Winter Schedule (January– March)"
    },
    "winterFreq": {
      "it": "Ogni 15 min",
      "en": "Every 15 min"
    }
  },
  "Orari: righe": {
    "summerRiga1Giorno": {
      "it": "Tutti i giorni",
      "en": "Every day"
    },
    "summerRiga1Prima": {
      "it": "06:30",
      "en": "06:30"
    },
    "summerRiga1Ultima": {
      "it": "23:00",
      "en": "23:00"
    },
    "summerRiga2Giorno": {
      "it": "Sabato e Domenica",
      "en": "Saturday & Sunday"
    },
    "summerRiga2Prima": {
      "it": "06:30",
      "en": "06:30"
    },
    "summerRiga2Ultima": {
      "it": "23:30",
      "en": "23:30"
    },
    "summerRiga3Giorno": {
      "it": "Con forte affluenza viaggiatori",
      "en": "With a large influx of travellers"
    },
    "summerRiga3Prima": {
      "it": "Continuo",
      "en": "Continuous"
    },
    "summerRiga3Ultima": {
      "it": "Ogni ~6 min",
      "en": "Every ~6 min"
    },
    "winterRiga1Giorno": {
      "it": "Tutti i giorni",
      "en": "Every day"
    },
    "winterRiga1Prima": {
      "it": "06:25",
      "en": "06:25"
    },
    "winterRiga1Ultima": {
      "it": "21:20",
      "en": "21:20"
    },
    "winterRiga2Giorno": {
      "it": "Sabato e Domenica",
      "en": "Saturday & Sunday"
    },
    "winterRiga2Prima": {
      "it": "06:30",
      "en": "06:30"
    },
    "winterRiga2Ultima": {
      "it": "21:40",
      "en": "21:40"
    },
    "winterRiga3Giorno": {
      "it": "Pausa / Manutenzione",
      "en": "Midday / Maintenance"
    },
    "winterRiga3Prima": {
      "it": "Bus sostitutivo ATC",
      "en": "Replacement bus ATC"
    },
    "winterRiga3Ultima": {
      "it": "Su avviso",
      "en": "As announced"
    }
  }
};

// ORDINE DEGLI ARGOMENTI E DELLE VOCI. "ordine" = dall'alto in basso; "nascosti" = voci da non mostrare.
// "testiNascosti" = singoli testi, foto o link da non mostrare. Esempio: ["heroSubtitle", "footerPhone"]
// Esempio: per avere le domande prima della storia, in "pagina" sposta "faq" sopra "storia".
const strutturaSito = {
  "pagina": {
    "ordine": [
      "percorso",
      "orari",
      "storia",
      "faq",
      "consigli"
    ],
    "nascosti": []
  },
  "percorso": {
    "ordine": [
      "marina",
      "piazzetta",
      "stazioni",
      "dati"
    ],
    "nascosti": []
  },
  "dati": {
    "ordine": [
      "statLength",
      "statElevation",
      "statTime",
      "statSlope",
      "statYear"
    ],
    "nascosti": []
  },
  "storia": {
    "ordine": [
      "contesto",
      "tappe",
      "galleria"
    ],
    "nascosti": []
  },
  "epoche": {
    "ordine": [
      "era1",
      "era2",
      "era3"
    ],
    "nascosti": []
  },
  "tappe": {
    "ordine": [
      "tl1",
      "tl2",
      "tl3",
      "tl4"
    ],
    "nascosti": [
      "tl1"
    ]
  },
  "galleria": {
    "ordine": [
      "gal1",
      "gal2",
      "gal3"
    ],
    "nascosti": []
  },
  "righeEstate": {
    "ordine": [
      "summerRiga1",
      "summerRiga2",
      "summerRiga3"
    ],
    "nascosti": [
      "summerRiga2"
    ]
  },
  "righeInverno": {
    "ordine": [
      "winterRiga1",
      "winterRiga2",
      "winterRiga3"
    ],
    "nascosti": [
      "winterRiga2"
    ]
  },
  "tariffe": {
    "ordine": [
      "fareSingle",
      "fareLuggage",
      "farePets"
    ],
    "nascosti": []
  },
  "consigli": {
    "ordine": [
      "tip1",
      "tip2",
      "tip3"
    ],
    "nascosti": []
  },
  "faq": {
    "ordine": [
      "faq1",
      "faq2",
      "faq3",
      "faq4",
      "faq5",
      "faqNuovo1",
      "faqNuovo2"
    ],
    "nascosti": []
  },
  "fotografie": {
    "ordine": [
      "scattoNuovo1",
      "scattoNuovo2",
      "scattoNuovo3",
      "scattoNuovo4",
      "scattoNuovo5"
    ],
    "nascosti": []
  },
  "video": {
    "ordine": [
      "videoNuovo1",
      "videoNuovo2"
    ],
    "nascosti": []
  },
  "editoriale": {
    "ordine": [
      "pezzoNuovo1",
      "pezzoNuovo2",
      "pezzoNuovo3",
      "pezzoNuovo4",
      "pezzoNuovo5",
      "pezzoNuovo6",
      "pezzoNuovo7"
    ],
    "nascosti": []
  },
  "testiNascosti": [],
  "tabelleOrari": {
    "ordine": [
      "summer",
      "winter"
    ],
    "nascosti": []
  }
};
