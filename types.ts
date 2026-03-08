export interface BusinessIdea {
  id: string
  name: string
  description: string
  targetAudience: string
  monetizationModel: string
  productFormat: string
  uniqueSellingProposition: string
  priceRange: string
  niche: string
  createdAt: string
}

export interface BrandKit {
  brandNames: Array<{
    name: string
    rationale: string
  }>
  taglines: string[]
  domains: Array<{
    domain: string
    available: boolean
  }>
  colorPalette: string[]
  brandVoice: string
}

export interface ProductStructure {
  title: string
  subtitle: string
  transformationPromise: string
  format: string
  totalLength: string
  chapters: Array<{
    number: number
    title: string
    description: string
    keyPoints: string[]
    exercise?: string
  }>
  bonuses: Array<{
    title: string
    description: string
    value: string
  }>
  targetOutcome: string
}

export interface SalesPage {
  headline: string
  subheadline: string
  heroDescription: string
  problemStatement: string
  solutionIntro: string
  benefits: Array<{
    title: string
    description: string
    icon: string
  }>
  socialProof: Array<{
    quote: string
    author: string
    result: string
  }>
  offerStack: Array<{
    item: string
    value: string
  }>
  price: string
  priceJustification: string
  guarantee: string
  faq: Array<{
    question: string
    answer: string
  }>
  callToAction: string
  urgencyText: string
}

export interface GalleryIdea {
  id: string
  title: string
  description: string
  niche: string
  productFormat: string
  priceRange: string
  votes: number
  publishedAt: string
  author: string
  tags: string[]
}

export interface BuilderState {
  step: 1 | 2 | 3 | 4
  niche: string
  selectedIdea: BusinessIdea | null
  brandKit: BrandKit | null
  productStructure: ProductStructure | null
  salesPage: SalesPage | null
}
