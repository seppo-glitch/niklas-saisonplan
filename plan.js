// Saisonplan-Daten. Hier ändern, wenn sich Termine verschieben – sonst nichts anfassen nötig.
// Der Spielplan wird zusätzlich automatisch aus dem Leijonat-Tulospalvelu abgeglichen (Supabase-Funktion sync-leijonat-niklas).
window.PLAN = {
  asOf: '30.11.2026',
  player: {
    name: 'Niklas Brückler', number: 39, position: 'Torhüter', catches: '',
    club: 'Kiekko-Espoo', league: 'U16 Suomi-sarja (bis Nov. U16 Mestis-Karsinta)',
    homeVenue: 'Matinkylä', clubLogo: 'KESP'
  },
  range: { start: '2026-09-01', end: '2027-08-31' },
  // Teams, in denen Niklas spielt (Kürzel im Spielplan, Spalte 6)
  cats: { Ch: 'K-Espoo Ch', M: 'K-Espoo U16 Mestis' },
  report: 'https://tulospalvelu.leijonat.fi/game?season=2027&lang=fi&gameid=',
  schedule: 'https://tulospalvelu.leijonat.fi/serie?lang=fi&season=2027&lid=90&ssid=4137',

  // Standard-Phasen. Niklas/Familie können sie im Kalender unter „Planung anpassen“ ändern.
  phases: [
    { key: 'saison', from: '2026-09-01', to: '2027-04-15' },
    { key: 'urlaub', from: '2027-04-16', to: '2027-04-30' },
    { key: 'sommer', from: '2027-05-01', to: '2027-07-31' },
    { key: 'trans',  from: '2027-08-01', to: '2027-08-31', label: 'Eis-Vorbereitung' }
  ],
  // Wöchentliche Eistrainings: werden im Kalender unter „Planung anpassen → Eistrainings“ gepflegt.
  ice: [],
  // Kürzel: [Name, Stadt, Badge-Text]. Logo-Datei: logos/<KÜRZEL>.png
  teams: {
    HIFK2: ['HIFK II', 'Helsinki', 'IFK'], HJK: ['HJK', 'Helsinki', 'HJK'], VIK: ['Viikingit', 'Helsinki', 'VIK'],
    KKI: ['K-Kissat', 'Helsinki', 'K-K'], FAL: ['Falcon', '', 'FAL'], EVU: ['EVU', 'Vantaa', 'EVU'],
    KVA: ['K-Vantaa', 'Vantaa', 'K-V'], GRI: ['GrIFK', 'Kauniainen', 'GRI'], KESP3: ['K-Espoo III', 'Espoo', 'KE3'],
    KESP: ['K-Espoo', 'Espoo', 'K-E'], KESPCH: ['K-Espoo Ch', 'Espoo', 'KCH'],
    KJTA: ['KJT Haukat Ak', 'Kerava', 'KJT'], KJTT: ['KJT Haukat Team', 'Kerava', 'KJT'], HYRI: ['HYRI', 'Hyvinkää', 'HYR'],
    HUN: ['Hunters', 'Porvoo', 'HUN'], KET: ['Ketterä', 'Imatra', 'KET'], KOOT: ['KooKoo Team / IiHoo', 'Kouvola', 'KOO'],
    PELA: ['Pelicans Ak', 'Lahti', 'PEL'], HPKA: ['HPK Akatemia', 'Hämeenlinna', 'HPK'],
    PEL: ['Pelicans', 'Lahti', 'PEL'], RIG: ['Rigas HS', 'Riga', 'RHS'], EST: ['Team EESTI', 'Estland', 'EST'],
    ROKI: ['RoKi', 'Rovaniemi', 'ROK'], KARA: ['Kärpät Ak', 'Oulu', 'KÄR'], KOO: ['KooKoo', 'Kouvola', 'KOO'],
    KOOV: ['KOOVEE', 'Tampere', 'KOV'], ILVA: ['Ilves Ak', 'Tampere', 'ILV'], SPO: ['Sport', 'Vaasa', 'SPO'],
    ASS: ['Ässät', 'Pori', 'ÄSS'], JUK: ['Jukurit', 'Mikkeli', 'JUK']
  },

  // [Datum, Uhrzeit, H/A, Gegner-Kürzel, Name (nur bei X), Team Ch/M, Leijonat-Spiel-ID, Halle]
  // Vergangene Spiele: nur die, in denen Niklas im Spielbericht stand.
  // Künftige: alle Spiele von K-Espoo Ch; U16-Mestis-Spiele nur, wenn er im Spielbericht stand.
  games: [
    ["2026-09-06", "15:35", "H", "HIFK2", "", "Ch", 2701842, "Matinkylä II"],
    ["2026-09-12", "16:50", "A", "KJTA", "", "Ch", 2701843, "Hyrylä 2"],
    ["2026-09-13", "15:35", "H", "PELA", "", "Ch", 2701848, "Matinkylä II"],
    ["2026-09-20", "15:15", "A", "HPKA", "", "Ch", 2701852, "Hakio S"],
    ["2026-09-27", "17:20", "H", "HYRI", "", "Ch", 2701857, "Matinkylä I"],
    ["2026-10-11", "14:50", "H", "HJK", "", "Ch", 2701862, "Matinkylä I"],
    ["2026-10-18", "15:20", "A", "KVA", "", "Ch", 2701864, "Tikkurila"],
    ["2026-11-01", "12:30", "A", "KET", "", "Ch", 2701869, "Imatra 1"],
    ["2026-11-15", "15:35", "H", "KOOT", "", "Ch", 2759718, "Matinkylä II"],
    ["2026-11-21", "15:50", "A", "HJK", "", "Ch", 2759720, "Paloheinä 1"],
    ["2026-11-22", "11:25", "H", "RIG", "", "M", 2759077, "Matinkylä I"],
    ["2026-11-28", "15:05", "H", "KESP3", "", "Ch", 2759730, "Matinkylä II"],
    ["2026-12-06", "13:50", "A", "KJTA", "", "Ch", 2759741, "Hyrylä 2"],
    ["2026-12-12", "12:30", "A", "KET", "", "Ch", 2759747, "Imatra 2"],
    ["2027-01-10", "14:50", "H", "HYRI", "", "Ch", 2759759, "Matinkylä I"],
    ["2027-01-16", "15:05", "H", "VIK", "", "Ch", 2759763, "Matinkylä II"],
    ["2027-01-23", "17:00", "A", "EVU", "", "Ch", 2759769, "Myyrmäki"],
    ["2027-01-24", "17:20", "H", "KKI", "", "Ch", 2759777, "Matinkylä I"],
    ["2027-01-31", "15:20", "A", "GRI", "", "Ch", 2759781, "Kauniainen"],
    ["2027-02-07", "", "H", "FAL", "", "Ch", 2759791, "Matinkylä I"],
    ["2027-02-14", "15:15", "A", "VIK", "", "Ch", 2759798, "Vuosaari 2"],
    ["2027-02-21", "", "H", "KJTA", "", "Ch", 2759808, "Matinkylä I"],
    ["2027-03-06", "", "H", "KJTT", "", "Ch", 2759814, "Matinkylä II"],
    ["2027-03-07", "18:50", "A", "HUN", "", "Ch", 2759817, "Porvoo"],
    ["2027-03-13", "", "H", "HJK", "", "Ch", 2759821, "Matinkylä II"],
    ["2027-03-21", "", "H", "KET", "", "Ch", 2759835, "Matinkylä I"],
    ["2027-03-27", "16:30", "A", "KOOT", "", "Ch", 2759841, "Kausala"]
  ]
};
