export type DraftStatus = 'in_progress' | 'ready' | 'failed'

export type Draft = {
  id: string
  name: string
  status: DraftStatus
  createdAt: string
  sizeLabel?: string
  title?: string
}

export type LibraryFolder = {
  name: string
  year: string
  items: number
  personas: string
  type: string
  category: string
  brand: string
}

export type LibraryDoc = {
  id: string
  title: string
  year: string
  type: 'Interview' | 'Report' | 'Study' | 'Analysis' | 'Notes'
  category: string
  brand: string
  country: string
  personas: string[]
  updatedAt: string
  excerpt: string
}

export type KnowledgeZone = {
  id: string
  title: string
  type: 'CATEGORY' | 'BRAND' | 'HOT TOPIC'
  description: string
  tags: string[]
  files: number
  gradient: string
}

export type PersonaGroup = {
  id: string
  title: string
  description: string
  count: number | null
  avatars: string[]
}

export const libraryFolders: LibraryFolder[] = [
  {
    name: '2020',
    year: '2020',
    items: 17,
    personas: 'Midol, Aleve, Tylenol…',
    type: '—',
    category: '—',
    brand: '—',
  },
  {
    name: '2022',
    year: '2022',
    items: 4,
    personas: 'Claritin, Bepanthen',
    type: '—',
    category: '—',
    brand: '—',
  },
  {
    name: '2024',
    year: '2024',
    items: 6,
    personas: 'Priorin, Talcid, Aspirin',
    type: '—',
    category: '—',
    brand: '—',
  },
  {
    name: '2025',
    year: '2025',
    items: 5,
    personas: 'Canesten, Iberogast',
    type: '—',
    category: '—',
    brand: '—',
  },
  {
    name: '2026',
    year: '2026',
    items: 2,
    personas: 'Elevit',
    type: '—',
    category: '—',
    brand: '—',
  },
  {
    name: 'Not set',
    year: '—',
    items: 1,
    personas: '—',
    type: '—',
    category: '—',
    brand: '—',
  },
]

export const libraryDocuments: LibraryDoc[] = [
  {
    id: 'doc-1',
    title: 'Germany pharmacy counselling — cough & cold',
    year: '2024',
    type: 'Interview',
    category: 'Cough & Cold',
    brand: 'Aspirin',
    country: 'Germany',
    personas: ['Pharmacist', 'Consumer'],
    updatedAt: '2024-11-12',
    excerpt: 'Pharmacists emphasise trust at the shelf and clear symptom mapping before recommending OTC options.',
  },
  {
    id: 'doc-2',
    title: 'Priorin hair health CDJ deep dive',
    year: '2024',
    type: 'Study',
    category: 'Hair Health',
    brand: 'Priorin',
    country: 'Germany',
    personas: ['Consumer'],
    updatedAt: '2024-09-03',
    excerpt: 'Sufferers want credible proof early; packaging cues and HCP endorsement reduce abandonment.',
  },
  {
    id: 'doc-3',
    title: 'Bepanthen brand equity tracker',
    year: '2022',
    type: 'Report',
    category: 'Dermatology',
    brand: 'Bepanthen',
    country: 'Germany',
    personas: ['Consumer', 'HCP'],
    updatedAt: '2022-06-18',
    excerpt: 'Trust and gentleness remain core equities; regenerative claims need careful proof framing.',
  },
  {
    id: 'doc-4',
    title: 'US Claritin seasonal demand notes',
    year: '2022',
    type: 'Notes',
    category: 'Allergy',
    brand: 'Claritin',
    country: 'United States',
    personas: ['Consumer'],
    updatedAt: '2022-04-02',
    excerpt: 'Seasonality drives search spikes; pharmacy recommendation still converts fence-sitters.',
  },
  {
    id: 'doc-5',
    title: 'Talcid packaging clarity interviews',
    year: '2024',
    type: 'Interview',
    category: 'Digestive',
    brand: 'Talcid',
    country: 'Germany',
    personas: ['Consumer', 'Pharmacist'],
    updatedAt: '2024-08-21',
    excerpt: 'Shoppers struggle with claim hierarchy; pharmacists want faster on-pack differentiation.',
  },
  {
    id: 'doc-6',
    title: 'Canesten path-to-purchase map',
    year: '2025',
    type: 'Analysis',
    category: 'Intimate Care',
    brand: 'Canesten',
    country: 'Germany',
    personas: ['Consumer'],
    updatedAt: '2025-02-14',
    excerpt: 'Embarrassment shapes search behaviour; discreet packaging and clear next steps matter.',
  },
  {
    id: 'doc-7',
    title: 'Iberogast HCP recommendation study',
    year: '2025',
    type: 'Study',
    category: 'Digestive',
    brand: 'Iberogast',
    country: 'Germany',
    personas: ['HCP', 'Pharmacist'],
    updatedAt: '2025-05-09',
    excerpt: 'HCPs cite multi-symptom fit; evidence snippets help justify recommendation in short consults.',
  },
  {
    id: 'doc-8',
    title: 'Elevit prenatal journey synthesis',
    year: '2026',
    type: 'Report',
    category: 'Prenatal',
    brand: 'Elevit',
    country: 'Germany',
    personas: ['Consumer'],
    updatedAt: '2026-01-20',
    excerpt: 'Early pregnancy uncertainty increases reliance on trusted brands and midwife advice.',
  },
  {
    id: 'doc-9',
    title: 'Midol consumer pain points workshop',
    year: '2020',
    type: 'Analysis',
    category: 'Pain Relief',
    brand: 'Midol',
    country: 'United States',
    personas: ['Consumer'],
    updatedAt: '2020-10-11',
    excerpt: 'Unmet needs cluster around onset speed, lifestyle fit, and stigma around discussing symptoms.',
  },
  {
    id: 'doc-10',
    title: 'Aleve vs Tylenol shelf behaviour',
    year: '2020',
    type: 'Interview',
    category: 'Pain Relief',
    brand: 'Aleve',
    country: 'United States',
    personas: ['Consumer', 'Pharmacist'],
    updatedAt: '2020-07-28',
    excerpt: 'Duration claims compete with familiarity; pharmacists mediate when shoppers feel overwhelmed.',
  },
  {
    id: 'doc-11',
    title: 'Brazil digestive category scan',
    year: '2024',
    type: 'Report',
    category: 'Digestive',
    brand: 'Talcid',
    country: 'Brazil',
    personas: ['Consumer'],
    updatedAt: '2024-03-16',
    excerpt: 'Coverage is lighter than EU; pharmacy advice and family recommendation remain primary cues.',
  },
  {
    id: 'doc-12',
    title: 'Unfiled research dump — Q1',
    year: 'Not set',
    type: 'Notes',
    category: 'Other',
    brand: '—',
    country: '—',
    personas: [],
    updatedAt: '2025-12-01',
    excerpt: 'Needs metadata enrichment before it can power Insights reliably.',
  },
]

export const knowledgeZones: KnowledgeZone[] = [
  {
    id: 'cough',
    title: 'Cough & Cold',
    type: 'CATEGORY',
    description: 'Seasonal demand, pharmacy counselling and symptom relief journeys.',
    tags: ['Seasonality', 'Symptom relief', 'Pharmacy'],
    files: 10,
    gradient: 'linear-gradient(120deg,#2563eb,#7c3aed)',
  },
  {
    id: 'derm',
    title: 'Dermatology',
    type: 'CATEGORY',
    description: 'Skin regimens, HCP guidance and consumer trust cues.',
    tags: ['Skin', 'HCP', 'Regimen'],
    files: 8,
    gradient: 'linear-gradient(120deg,#ea580c,#eab308)',
  },
  {
    id: 'bepanthen',
    title: 'Bepanthen',
    type: 'BRAND',
    description: 'Brand equity, Germany deep-dives and trust drivers.',
    tags: ['Brand', 'Trust', 'Germany'],
    files: 6,
    gradient: 'linear-gradient(120deg,#db2777,#f97316)',
  },
  {
    id: 'priorin',
    title: 'Priorin / Hair Health',
    type: 'BRAND',
    description: 'Hair loss sufferers, CDJ moments and packaging cues.',
    tags: ['Hair', 'CDJ', 'Packaging'],
    files: 5,
    gradient: 'linear-gradient(120deg,#7c3aed,#ec4899)',
  },
  {
    id: 'pain',
    title: 'Consumer Pain Points',
    type: 'HOT TOPIC',
    description: 'Unmet needs and friction across categories.',
    tags: ['Needs', 'Friction', 'OTC'],
    files: 4,
    gradient: 'linear-gradient(120deg,#dc2626,#f97316)',
  },
  {
    id: 'emerging',
    title: 'Emerging Needs',
    type: 'HOT TOPIC',
    description: 'Signals that are rising across markets and personas.',
    tags: ['Trends', 'Signals', 'Future'],
    files: 3,
    gradient: 'linear-gradient(120deg,#0d9488,#2563eb)',
  },
]

export const personaGroups: PersonaGroup[] = [
  {
    id: 'consumers',
    title: 'Consumers',
    description: 'People who buy and use our products: shoppers, patients, people living with a condition.',
    count: 8,
    avatars: ['AL', 'JM', 'SK', 'RP'],
  },
  {
    id: 'customers',
    title: 'Customers',
    description: 'Who sells or recommends our products: pharmacists, pharmacy teams, doctors, retailers.',
    count: 4,
    avatars: ['PH', 'DR', 'RT', 'NS'],
  },
  {
    id: 'employees',
    title: 'Employees',
    description: 'Bayer colleagues: sales, marketing, commerce and everyone else in-house.',
    count: 5,
    avatars: ['MB', 'KT', 'LW', 'AN'],
  },
  {
    id: 'partners',
    title: 'Partners',
    description: 'Who we work with: agencies, suppliers, research vendors, consultants, freelancers.',
    count: null,
    avatars: [],
  },
  {
    id: 'stakeholders',
    title: 'Stakeholders',
    description: 'Who shapes the rules: policy makers, regulators, authorities, associations, insurers.',
    count: null,
    avatars: [],
  },
]

export const journeyStages = [
  { id: 'trigger', label: 'Trigger', tone: '#ccfbf1' },
  { id: 'search', label: 'Search', tone: '#e2e8f0' },
  { id: 'evaluate', label: 'Evaluate', tone: '#cbd5e1' },
  { id: 'purchase', label: 'Purchase', tone: '#e9d5ff' },
  { id: 'use', label: 'Use', tone: '#d8b4fe' },
  { id: 'repeat', label: 'Repeat', tone: '#c084fc' },
]

export const chatPrompts = [
  'What do we know about hair loss sufferers in Germany?',
  'Summarise what pharmacists say about packaging.',
  'Which studies cover Talcid?',
  'What are the biggest unmet needs across our research?',
]

export const docTypes = [
  { label: 'Interview', count: 22, color: '#0d9488' },
  { label: 'Report', count: 7, color: '#2563eb' },
  { label: 'Study', count: 3, color: '#ea580c' },
  { label: 'Analysis', count: 2, color: '#7c3aed' },
  { label: 'Other', count: 1, color: '#16a34a' },
]

export const geoTags = [
  { label: 'Germany', count: 24 },
  { label: 'United States', count: 4 },
  { label: 'Brazil', count: 2 },
  { label: 'Belgium', count: 1 },
  { label: 'China', count: 1 },
  { label: 'Costa Rica', count: 1 },
  { label: 'Luxembourg', count: 1 },
  { label: 'Netherlands', count: 1 },
]

export const signals = [
  {
    title: 'Recurrences',
    value: 128,
    docs: 36,
    blurb: 'Themes appearing repeatedly across documents.',
  },
  {
    title: 'Contradictions',
    value: 24,
    docs: 18,
    blurb: 'Findings that point in different directions.',
  },
  {
    title: 'Change over time',
    value: 42,
    docs: 22,
    blurb: 'Shifts in attitudes, needs or behaviours.',
  },
  {
    title: 'Segment differences',
    value: 57,
    docs: 29,
    blurb: 'Differences between audiences or personas.',
  },
  {
    title: 'Geographic differences',
    value: 19,
    docs: 14,
    blurb: 'Patterns that vary between markets.',
  },
  {
    title: 'Reinforcement',
    value: 86,
    docs: 31,
    blurb: 'Independent evidence supporting a finding.',
  },
]

export function inventAssistantReply(question: string) {
  return `Based on the published library, here’s a concise take on “${question}”. Across interviews and reports, the strongest pattern is trust at the shelf, followed by packaging clarity and pharmacist recommendation. Germany remains the densest source of evidence; US and Brazil show similar needs with lighter coverage.`
}
