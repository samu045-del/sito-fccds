/*
  DATI DEL SITO FC CDS
  --------------------
  Questo è l'unico file da modificare ogni settimana.
  Dopo ogni partita aggiorna: prossimaPartita, ultimaPartita, calendario, classifica, marcatori.
  Fonte classifica e marcatori: Tuttocampo (Terza Categoria Roma, Girone A).
  Ultimo aggiornamento: 14 dicembre 2026, dopo la 9ª giornata (Black Lions – FC CDS 0-6).
*/
window.CDS = {
  aggiornato: "14 dicembre 2026",
  giornataClassifica: 9,
  giornataInCorso: false, // metti false quando sono state giocate tutte le partite della giornata

  prossimaPartita: {
    giornata: "G10",
    data: "2026-12-19T18:00:00+01:00",
    etichettaData: "Sabato 19 dicembre 2026 · ore 18:00",
    casa: "FC CDS",
    trasferta: "Academy Monti della Tolfa",
    inCasa: true,
    campo: "Centro Sportivo Dabliu Eur",
    linkMappa: "https://www.google.com/maps/search/?api=1&query=Dabliu%20Eur%20Sport%20Club%2C%20Viale%20Egeo%2098%2C%20Roma"
  },

  ultimaPartita: {
    giornata: "G9",
    etichettaData: "Domenica 13 dicembre 2026",
    casa: "Black Lions",
    trasferta: "FC CDS",
    golCasa: 0,
    golTrasferta: 6,
    esito: "V",
    marcatoriCDS: ["Picci (3, 2 su rigore)", "Nzondo Tsamba", "Testi", "Mercurio"]
  },

  // Campo di casa (usato in home, Il Club e Contatti)
  campoCasa: {
    nome: "Centro Sportivo Dabliu Eur",
    indirizzo: "Viale Egeo 98, 00144 Roma",
    lat: 41.8311327, lng: 12.4544276, // per la mappa in Contatti
    linkMappa: "https://www.google.com/maps/search/?api=1&query=Dabliu%20Eur%20Sport%20Club%2C%20Viale%20Egeo%2098%2C%20Roma"
  },

  // Loghi avversari: nome squadra esattamente come in calendario/classifica -> file in assets/img/squadre
  loghi: {
    "Academy Monti della Tolfa": "academy-monti-della-tolfa.png",
    "Amatori Allumiere 1983": "amatori-allumiere-1983.png",
    "Atletico": "atletico.png",
    "Black Lions": "black-lions.png",
    "Delta Calcio": "delta-calcio.png",
    "DLF Youth Academy": "dlf-youth-academy.png",
    "F.C. Palombara": "fc-palombara.png",
    "GDZ Campagnano": "gdz-campagnano.png",
    "Palmarola Club": "palmarola-club.png",
    "Pol. Pian Due Torri": "pol-pian-due-torri.png",
    "Pro Calcio Cerveteri": "pro-calcio-cerveteri.png",
    "Real Roma Nord": "real-roma-nord.png",
    "Tusker Roma": "tusker-roma.png",
    "Vigor Mellis": "vigor-mellis.png"
  },

  // Home: ultimo vlog pubblicato sul canale YouTube (le dirette restano nascoste e non compaiono sul sito)
  ultimoVlog: {
    titolo: "La nostra stagione in Terza Categoria – Quinta partita di campionato",
    youtubeId: "pxMFL-ho6VU",
    // true solo se su YouTube il video ha "Consenti incorporamento" attivo; se false, il box apre YouTube
    incorporabile: true
  },

  // Foto (pagina Foto + striscia in home). File in assets/img/foto/<cartella>/: nome.jpg (grande) e nome-m.jpg (miniatura).
  // Ogni foto: [nome file senza .jpg, larghezza, altezza]. Album più recente in alto. credito vuoto = non mostrato.
  galleria: [
    {
      giornata: "G7", titolo: "FC CDS – Pro Calcio Cerveteri 0-0", data: "Sabato 28 novembre 2026",
      cartella: "g7", credito: "D'Avino",
      foto: [
        ["zaf-2102", 1600, 1067], ["zaf-2118", 1067, 1600], ["zaf-2128", 1600, 1067], ["zaf-2134", 1600, 1067],
        ["zaf-2139", 1600, 1067], ["zaf-2149", 1600, 1066], ["zaf-2159", 1600, 1066], ["zaf-2190", 1600, 1067],
        ["zaf-2193", 1600, 1067], ["zaf-2206", 1600, 1067], ["zaf-2266", 1600, 1067], ["zaf-2274", 1600, 1067],
        ["zaf-2281", 1600, 1067], ["zaf-2302", 1600, 1067], ["zaf-2327", 1600, 1067], ["zaf-2332", 1600, 1067],
        ["zaf-2365", 1600, 1067], ["zaf-2391", 1600, 1067], ["zaf-2409", 1600, 1066], ["zaf-2443", 1600, 1067],
        ["zaf-2471", 1600, 1067], ["zaf-2479", 1600, 1067], ["zaf-2498", 1600, 1067], ["zaf-2509", 1600, 1067],
        ["zaf-2579", 1600, 1066], ["zaf-2622", 1600, 1066], ["zaf-2626", 1600, 1067], ["zaf-2644", 1600, 1067],
        ["zaf-2731", 1600, 1066], ["zaf-2762", 1600, 1067], ["zaf-2818", 1600, 1066], ["zaf-2845", 1600, 1067],
        ["zaf-2888", 1600, 1067], ["zaf-2926", 1600, 1067], ["zaf-2958", 1600, 1067], ["zaf-2983", 1600, 1067],
        ["zaf-3014", 1600, 1067], ["zaf-3077", 1600, 1067]
      ]
    },
    {
      giornata: "G6", titolo: "Pol. Pian Due Torri – FC CDS 0-4", data: "Domenica 22 novembre 2026",
      cartella: "g6", credito: "D'Avino",
      foto: [
        ["vda-4073", 1600, 1067], ["vda-8092", 1600, 1068], ["vda-8094", 1600, 1067], ["vda-8112", 1600, 1068],
        ["vda-8127", 1600, 1067], ["vda-8161", 1600, 1068], ["vda-8171", 1600, 1067], ["vda-8212", 1600, 1067],
        ["vda-8254", 1600, 1067], ["vda-8265", 1600, 1068], ["vda-8287", 1600, 1066], ["vda-8304-2", 1600, 1067],
        ["vda-8352", 1600, 1067], ["vda-8357", 1600, 1067], ["vda-8367", 1600, 1067], ["vda-8415", 1600, 1068],
        ["vda-8475", 1600, 1067], ["vda-8488", 1600, 1067], ["vda-8506", 1600, 1068], ["vda-8536", 1600, 1067],
        ["vda-8547", 1600, 1067], ["vda-8559", 1600, 1066], ["vda-8587", 1600, 1067], ["vda-8640", 1600, 1067],
        ["vda-8690", 1600, 1067], ["vda-8702", 1600, 1067], ["vda-8710", 1600, 1067], ["vda-8717", 1600, 1067],
        ["vda-8728", 1600, 1067], ["vda-8761", 1600, 1067], ["vda-8773", 1600, 1067], ["vda-8854", 1600, 1067],
        ["vda-8884", 1600, 1067], ["vda-8955", 1600, 1067], ["vda-8983", 1600, 1067], ["vda-9050", 1600, 1066],
        ["vda-9051", 1600, 1067]
      ]
    }
  ],

  // Canale YouTube (vlog)
  youtube: {
    canale: "https://www.youtube.com/@FootballClub-CDS",
    video: "https://www.youtube.com/@FootballClub-CDS/videos"
  },

  riepilogo: { posizione: "1°", punti: 20, vittorie: "3/4", golFatti: 29, golSubiti: 9 },

  // Nomi corti usati solo nel calendario (in classifica resta il nome completo)
  nomiBrevi: {
    "Amatori Allumiere 1983": "Allumiere",
    "Pro Calcio Cerveteri": "Cerveteri",
    "Academy Monti della Tolfa": "Monti della Tolfa",
    "DLF Youth Academy": "DLF Youth",
    "Pol. Pian Due Torri": "Pian Due Torri",
    "Palmarola Club": "Palmarola"
  },

  // video (facoltativo): ID YouTube pubblico legato alla partita (es. il vlog); se c'è, compare l'icona YouTube
  calendario: [
    { g: "G1", data: "Dom 18 ott", casa: "", trasferta: "", stato: "riposo" },
    { g: "G2", data: "Dom 25 ott · 15:00", casa: "Amatori Allumiere 1983", trasferta: "FC CDS", ris: "3-4", stato: "V" },
    { g: "G3", data: "Sab 31 ott · 18:00", casa: "FC CDS", trasferta: "Palmarola Club", ris: "7-3", stato: "V" },
    { g: "G4", data: "Dom 8 nov · 15:00", casa: "Atletico", trasferta: "FC CDS", ris: "1-3", stato: "V" },
    { g: "G5", data: "Sab 14 nov · 18:00", casa: "FC CDS", trasferta: "Real Roma Nord", ris: "2-2", stato: "N" },
    { g: "G6", data: "Dom 22 nov · 11:00", casa: "Pol. Pian Due Torri", trasferta: "FC CDS", ris: "0-4", stato: "V" },
    { g: "G7", data: "Sab 28 nov · 18:00", casa: "FC CDS", trasferta: "Pro Calcio Cerveteri", ris: "0-0", stato: "N" },
    { g: "G8", data: "Dom 6 dic · 15:00", casa: "F.C. Palombara", trasferta: "FC CDS", ris: "0-3", stato: "V" },
    { g: "G9", data: "Dom 13 dic · 15:00", casa: "Black Lions", trasferta: "FC CDS", ris: "0-6", stato: "V" },
    { g: "G10", data: "Sab 19 dic · 18:00", casa: "FC CDS", trasferta: "Academy Monti della Tolfa", stato: "prossima" },
    { g: "G11", data: "Dom 10 gen · 15:00", casa: "Delta Calcio", trasferta: "FC CDS" },
    { g: "G12", data: "Sab 16 gen · 18:00", casa: "FC CDS", trasferta: "Vigor Mellis" },
    { g: "G13", data: "Dom 24 gen · 15:00", casa: "GDZ Campagnano", trasferta: "FC CDS" },
    { g: "G14", data: "Sab 30 gen · 18:00", casa: "FC CDS", trasferta: "DLF Youth Academy" },
    { g: "G15", data: "Dom 7 feb · 15:00", casa: "Tusker Roma", trasferta: "FC CDS" }
  ],

  // squadra, punti, giocate, vinte, pari, perse, gol fatti, gol subiti, differenza
  // ordine: punti, poi differenza reti, poi gol fatti
  classifica: [
    ["FC CDS",  20,  8,  6,  2,  0,  29,  9,  20],
    ["Academy Monti della Tolfa",  19,  8,  6,  1,  1,  26,  12,  14],
    ["Real Roma Nord",  18,  9,  5,  3,  1,  26,  10,  16],
    ["Pro Calcio Cerveteri",  18,  9,  5,  3,  1,  25,  16,  9],
    ["DLF Youth Academy",  17,  8,  5,  2,  1,  32,  16,  16],
    ["Tusker Roma",  16,  8,  5,  1,  2,  23,  9,  14],
    ["Atletico",  14,  9,  4,  2,  3,  19,  16,  3],
    ["Pol. Pian Due Torri",  12,  9,  4,  0,  5,  14,  20,  -6],
    ["F.C. Palombara",  11,  8,  3,  2,  3,  15,  16,  -1],
    ["GDZ Campagnano",  9,  8,  3,  0,  5,  17,  20,  -3],
    ["Amatori Allumiere 1983",  9,  9,  3,  0,  6,  22,  26,  -4],
    ["Palmarola Club",  7,  9,  2,  1,  6,  18,  29,  -11],
    ["Vigor Mellis",  6,  8,  1,  3,  4,  11,  16,  -5],
    ["Black Lions",  3,  8,  1,  0,  7,  6,  30,  -24],
    ["Delta Calcio",  0,  8,  0,  0,  8,  4,  42,  -38]
  ],

  marcatori: [
    { nome: "Picci", gol: 18, nota: "5 su rigore" },
    { nome: "Dileo", gol: 3 },
    { nome: "Mercurio", gol: 3 },
    { nome: "Biraschi", gol: 1 },
    { nome: "Mollo", gol: 1 },
    { nome: "Sanseverino", gol: 1 },
    { nome: "Nzondo Tsamba", gol: 1 },
    { nome: "Testi", gol: 1 }
  ],
  assist: [
    { nome: "Sanseverino", n: 3 },
    { nome: "Mercurio", n: 2 },
    { nome: "Mollo", n: 1 },
    { nome: "Carice", n: 1 },
    { nome: "Ferro", n: 1 },
    { nome: "Torzulli", n: 1 }
  ],

  // ruolo: POR, DIF, CEN, ATT, "?" = da confermare. foto: nome file in assets/img/giocatori (vuoto = foto in arrivo)
  // compleanno: "GG-MM" (senza anno). Il giorno del compleanno la figurina mostra "Auguri!"
  rosa: [
    { nome: "Elia", cognome: "Manuri", ruolo: "POR", foto: "manuri-elia.jpg", compleanno: "08-10" },
    { nome: "Pierangelo", cognome: "Paniccia", ruolo: "POR", foto: "paniccia-pierangelo.jpg", compleanno: "15-05" },
    { nome: "Matteo", cognome: "Macellari", ruolo: "POR", foto: "macellari-matteo.jpg", compleanno: "09-02" },

    { nome: "Alessio", cognome: "Biraschi", ruolo: "DIF", foto: "biraschi-alessio.jpg", gol: 1, compleanno: "27-01" },
    { nome: "Marco", cognome: "Capoccetti", ruolo: "DIF", foto: "capoccetti-marco.jpg", compleanno: "21-04" },
    { nome: "Andrea", cognome: "De Dominicis", ruolo: "DIF", foto: "dedominicis-andrea.jpg", compleanno: "17-03" },
    { nome: "Piergiorgio", cognome: "Ferri", ruolo: "DIF", foto: "ferri-piergiorgio.jpg", compleanno: "18-08" },
    { nome: "Joseph", cognome: "Meiyome", ruolo: "DIF", foto: "meyome-joseph.jpg", compleanno: "30-09" },
    { nome: "Simone", cognome: "Mollo", ruolo: "DIF", foto: "mollo-simone.jpg", gol: 1, assist: 1, compleanno: "04-10" },
    { nome: "Andrea", cognome: "Politi", ruolo: "DIF", foto: "politi-andrea.jpg", compleanno: "14-10" },
    { nome: "Damiano", cognome: "Saccares", ruolo: "DIF", foto: "saccares-damiano-2.jpg", compleanno: "12-05" },
    { nome: "Alessio", cognome: "Sanfilippo", ruolo: "DIF", foto: "sanfilippo-alessio.jpg", compleanno: "31-10" },
    { nome: "Francesco", cognome: "Torzulli", ruolo: "DIF", foto: "torzulli-francesco.jpg", assist: 1, compleanno: "19-03" },
    { nome: "Alessandro", cognome: "Bianco", ruolo: "DIF", foto: "bianco-alessandro.jpg", compleanno: "09-05" },

    { nome: "Matteo", cognome: "Carice", ruolo: "CEN", foto: "carice-matteo.jpg", assist: 1, compleanno: "20-12" },
    { nome: "Daniele", cognome: "Cicivelli", ruolo: "CEN", foto: "cicivelli-daniele.jpg", compleanno: "28-10" },
    { nome: "Damiano", cognome: "Perugini", ruolo: "CEN", foto: "perugini-damiano.jpg", compleanno: "04-11" },
    { nome: "Simone", cognome: "Sanseverino", ruolo: "CEN", foto: "sanseverino-simone.jpg", gol: 1, assist: 3, compleanno: "12-04" },
    { nome: "Salvatore", cognome: "Scopelliti", ruolo: "CEN", foto: "scopelliti-salvatore.jpg", compleanno: "07-08" },
    { nome: "Diego", cognome: "Testi", ruolo: "CEN", foto: "testi-diego.jpg", gol: 1, compleanno: "27-07" },
    { nome: "Gabriele", cognome: "Timpano", ruolo: "CEN", foto: "timpano-gabriele-2.jpg" },
    { nome: "Williams Joslin", cognome: "Nzondo Tsamba", ruolo: "CEN", foto: "nzondo-williams.jpg", gol: 1, compleanno: "01-03" },

    { nome: "Lorenzo", cognome: "Di Fabrizio", ruolo: "ATT", foto: "difabrizio-alessio-2.jpg", compleanno: "29-07" },
    { nome: "Gianmarco", cognome: "Dileo", ruolo: "ATT", foto: "dileo-gianmarco.jpg", gol: 3 },
    { nome: "Francesco", cognome: "Mercurio", ruolo: "ATT", foto: "mercurio-francesco.jpg", gol: 3, assist: 2, compleanno: "21-01" },
    { nome: "Antonio Giulio", cognome: "Picci", ruolo: "ATT", foto: "picci-antonio-2.jpg", gol: 18, compleanno: "19-08" },
    { nome: "Gianluca", cognome: "Raho", ruolo: "ATT", foto: "raho-gianluca.jpg", compleanno: "07-04" },
    { nome: "Dario", cognome: "Stragapede", ruolo: "ATT", foto: "stragapede-dario.jpg" },
    { nome: "Andrea", cognome: "Ferro", ruolo: "ATT", foto: "ferro-andrea.jpg", assist: 1, compleanno: "20-11" }
  ],

  staff: [
    { nome: "Daniele", cognome: "Giuliani", ruolo: "Staff", foto: "giuliani-daniele.jpg" },
    { nome: "Emanuele", cognome: "Costanzi", ruolo: "Staff", foto: "costanzi-emanuele.jpg" },
    { nome: "Davide", cognome: "Fazio", ruolo: "Staff", foto: "fazio-davide.jpg" },
    { nome: "", cognome: "Simone", ruolo: "Staff", foto: "simone.jpg" }, // cognome da aggiungere
    { nome: "Gaetano", cognome: "Carnevale", ruolo: "Creator", foto: "carnevale-gaetano.jpg" }
  ],

  // Statistiche Cloudflare Web Analytics (senza cookie): token dalla dashboard Cloudflare > Web Analytics.
  // Vuoto = statistiche spente.
  analytics: { cloudflareToken: "61164b90acc840fdbfb24837836a7631" },

  // Dati societari (obbligatori nel footer)
  societa: {
    ragioneSociale: "ASD Football Club Corriere dello Sport",
    sede: "Via Tuscolana 979, 00174 Roma (RM)",
    codiceFiscale: "96663240586",
    partitaIva: "18624201002",
    pec: "asd.footballclub_cds@pec.it"
  },

  contatti: {
    email: "", // vuota = non mostrata nei Contatti
    instagram: "https://www.instagram.com/footballclubcds/",
    tiktok: "https://www.tiktok.com/@footballclubcds",
    youtube: "https://www.youtube.com/@FootballClub-CDS"
  },

  partner: [
    { nome: "Eplay24.sport", ruolo: "Main sponsor", logo: "eplay24.png" },
    { nome: "Corriere dello Sport", ruolo: "Partner", logo: "cds.png" }
  ]
};
