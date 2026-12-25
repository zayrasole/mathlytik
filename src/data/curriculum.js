// Mathlytik curriculum map (skeleton).
// Chapter titles for SPM Matematik 1449 and IGCSE Additional Mathematics 0606 follow
// the Drive index "38-Indeks-Bank-1449-0606.md" (Mathlytik-Curriculum-Research-2026-12).
// Tracks marked status: 'planned' have no chapter list yet; chapters are added when
// their content outline is confirmed. Do not invent chapter titles here.

export const COUNTRIES = [
  { code: 'MY', slug: 'malaysia', name: 'Malaysia', nativeName: 'Malaysia', lang: 'ms', flag: '🇲🇾' },
  { code: 'ID', slug: 'indonesia', name: 'Indonesia', nativeName: 'Indonesia', lang: 'id', flag: '🇮🇩' },
  { code: 'SG', slug: 'singapore', name: 'Singapore', nativeName: 'Singapore', lang: 'en', flag: '🇸🇬' },
  { code: 'BN', slug: 'brunei', name: 'Brunei', nativeName: 'Brunei', lang: 'ms', flag: '🇧🇳' },
  { code: 'GB', slug: 'united-kingdom', name: 'United Kingdom', nativeName: 'United Kingdom', lang: 'en', flag: '🇬🇧' },
  { code: 'AU', slug: 'australia', name: 'Australia', nativeName: 'Australia', lang: 'en', flag: '🇦🇺' },
  { code: 'US', slug: 'united-states', name: 'United States', nativeName: 'United States', lang: 'en', flag: '🇺🇸' },
  { code: 'IN', slug: 'india', name: 'India', nativeName: 'India', lang: 'en', flag: '🇮🇳' },
  { code: 'JP', slug: 'japan', name: 'Japan', nativeName: 'Japan', lang: 'en', flag: '🇯🇵' },
  { code: 'KR', slug: 'south-korea', name: 'South Korea', nativeName: 'South Korea', lang: 'en', flag: '🇰🇷' },
  { code: 'INT', slug: 'international', name: 'International', nativeName: 'International (Cambridge)', lang: 'en', flag: '🌍' },
]

const SPM_1449 = [
  ['1449-01', 'T4', 1, 'Fungsi dan Persamaan Kuadratik dalam Satu Pemboleh Ubah'],
  ['1449-02', 'T4', 2, 'Asas Nombor'],
  ['1449-03', 'T4', 3, 'Penaakulan Logik'],
  ['1449-04', 'T4', 4, 'Operasi Set'],
  ['1449-05', 'T4', 5, 'Rangkaian dalam Teori Graf'],
  ['1449-06', 'T4', 6, 'Ketaksamaan Linear dalam Dua Pemboleh Ubah'],
  ['1449-07', 'T4', 7, 'Graf Gerakan'],
  ['1449-08', 'T4', 8, 'Sukatan Serakan Data Tak Terkumpul'],
  ['1449-09', 'T4', 9, 'Kebarangkalian Peristiwa Bergabung'],
  ['1449-10', 'T4', 10, 'Matematik Pengguna · Pengurusan Kewangan'],
  ['1449-11', 'T5', 1, 'Ubahan'],
  ['1449-12', 'T5', 2, 'Matriks'],
  ['1449-13', 'T5', 3, 'Matematik Pengguna · Insurans'],
  ['1449-14', 'T5', 4, 'Matematik Pengguna · Percukaian'],
  ['1449-15', 'T5', 5, 'Kekongruenan, Pembesaran dan Gabungan Transformasi'],
  ['1449-16', 'T5', 6, 'Nisbah dan Graf Fungsi Trigonometri'],
  ['1449-17', 'T5', 7, 'Sukatan Serakan Data Terkumpul'],
  ['1449-18', 'T5', 8, 'Pemodelan Matematik'],
].map(([id, form, no, title]) => ({
  id,
  slug: id,
  group: form === 'T4' ? 'Tingkatan 4' : 'Tingkatan 5',
  label: `Bab ${no}`,
  title,
}))

// 0606 practice/Boss bank in Drive is in Bahasa Melayu; the exam papers are in English.
// Titles below are the English equivalents of the Drive topic list, in the same order.
const IGCSE_0606 = [
  ['0606-01', 'Functions', 'Fungsi'],
  ['0606-02', 'Quadratic functions', 'Fungsi kuadratik'],
  ['0606-03', 'Polynomial factors', 'Faktor polinomial'],
  ['0606-04', 'Equations, inequalities and graphs', 'Persamaan, ketaksamaan dan graf'],
  ['0606-05', 'Simultaneous equations', 'Persamaan serentak'],
  ['0606-06', 'Logarithmic and exponential functions', 'Fungsi logaritma dan eksponen'],
  ['0606-07', 'Straight line graphs', 'Graf garis lurus'],
  ['0606-08', 'Coordinate geometry of the circle', 'Geometri koordinat bulatan'],
  ['0606-09', 'Circular measure', 'Sukatan membulat'],
  ['0606-10', 'Trigonometry', 'Trigonometri'],
  ['0606-11', 'Permutations and combinations', 'Pilih atur dan gabungan'],
  ['0606-12', 'Series', 'Siri'],
  ['0606-13', 'Vectors in two dimensions', 'Vektor dalam dua dimensi'],
  ['0606-14', 'Calculus', 'Kalkulus'],
].map(([id, title, titleMs], i) => ({
  id,
  slug: id,
  group: 'Topics',
  label: `Topic ${i + 1}`,
  title,
  titleMs,
}))

export const TRACKS = {
  MY: [
    {
      slug: 'spm-matematik-1449',
      code: '1449',
      name: 'SPM Matematik',
      board: 'Lembaga Peperiksaan · KPM',
      lang: 'ms',
      status: 'content-ready',
      contentNote: 'Bank soalan Drive: 18 bab · 200 Latih Tubi, 140 Ulang Kaji dan 20 Boss setiap bab.',
      chapters: SPM_1449,
    },
    {
      slug: 'spm-matematik-tambahan-3472',
      code: '3472',
      name: 'SPM Matematik Tambahan',
      board: 'Lembaga Peperiksaan · KPM',
      lang: 'ms',
      status: 'planned',
      chapters: [],
    },
  ],
  INT: [
    {
      slug: 'igcse-additional-mathematics-0606',
      code: '0606',
      name: 'Cambridge IGCSE Additional Mathematics',
      board: 'Cambridge International',
      lang: 'en',
      status: 'content-ready',
      contentNote: 'Drive question bank: 14 topics · 200 practice, 140 revision and 20 Boss questions per topic.',
      chapters: IGCSE_0606,
    },
    {
      slug: 'igcse-mathematics-0580',
      code: '0580',
      name: 'Cambridge IGCSE Mathematics',
      board: 'Cambridge International',
      lang: 'en',
      status: 'planned',
      chapters: [],
    },
  ],
}

export function getCountry(slug) {
  return COUNTRIES.find(c => c.slug === slug) || null
}

export function getTracks(country) {
  return (country && TRACKS[country.code]) || []
}

export function getTrack(country, slug) {
  return getTracks(country).find(t => t.slug === slug) || null
}

export function getChapter(track, slug) {
  return (track && track.chapters.find(c => c.slug === slug)) || null
}
