import { GalleryIdea } from './types'

// In-memory store for gallery ideas (persists during server runtime)
// In production, replace with a database like Supabase or Planetscale
export const galleryStore: GalleryIdea[] = [
  {
    id: 'idea-001',
    title: 'AI Meal Planner for Keto Athletes',
    description: 'A SaaS platform that generates personalized weekly keto meal plans for CrossFit and endurance athletes, factoring in training intensity, macros, and recovery needs. Includes shopping lists and meal prep guides.',
    niche: 'fitness & nutrition',
    productFormat: 'SaaS',
    priceRange: '$29/month',
    votes: 247,
    publishedAt: new Date(Date.now() - 86400000 * 3).toISOString(),
    author: 'Sarah K.',
    tags: ['fitness', 'keto', 'AI', 'health'],
  },
  {
    id: 'idea-002',
    title: 'Freelance Contract Builder',
    description: 'A tool that helps freelancers generate legally-sound contracts, proposals, and scope-of-work documents in minutes. AI tailors language to the specific service type and jurisdiction.',
    niche: 'freelancing',
    productFormat: 'SaaS',
    priceRange: '$19/month',
    votes: 189,
    publishedAt: new Date(Date.now() - 86400000 * 5).toISOString(),
    author: 'Marcus T.',
    tags: ['freelance', 'legal', 'productivity'],
  },
  {
    id: 'idea-003',
    title: 'Dog Training Masterclass Bundle',
    description: 'A comprehensive online course teaching modern, positive-reinforcement dog training methods. Covers puppies to senior dogs, with video demonstrations, printable guides, and a private community.',
    niche: 'pet training',
    productFormat: 'Online Course',
    priceRange: '$197 one-time',
    votes: 156,
    publishedAt: new Date(Date.now() - 86400000 * 7).toISOString(),
    author: 'Emma R.',
    tags: ['dogs', 'training', 'course', 'pets'],
  },
  {
    id: 'idea-004',
    title: 'Remote Team Culture Playbook',
    description: 'An ebook + template pack for startup founders and HR managers building high-performing remote teams. Includes onboarding templates, async communication frameworks, and virtual culture-building activities.',
    niche: 'remote work',
    productFormat: 'Ebook + Templates',
    priceRange: '$67 one-time',
    votes: 134,
    publishedAt: new Date(Date.now() - 86400000 * 10).toISOString(),
    author: 'David L.',
    tags: ['remote work', 'HR', 'startup', 'leadership'],
  },
  {
    id: 'idea-005',
    title: 'Etsy SEO Optimization Membership',
    description: 'A monthly membership giving Etsy sellers keyword research tools, listing audit templates, SEO guides, and a community of sellers sharing what works. New content released weekly.',
    niche: 'e-commerce',
    productFormat: 'Membership Site',
    priceRange: '$37/month',
    votes: 112,
    publishedAt: new Date(Date.now() - 86400000 * 14).toISOString(),
    author: 'Priya M.',
    tags: ['etsy', 'SEO', 'ecommerce', 'membership'],
  },
  {
    id: 'idea-006',
    title: 'Mindful Money: Gen Z Finance Guide',
    description: 'A digital ebook designed specifically for 18-25 year olds covering budgeting, credit building, investing your first $1,000, and avoiding student debt traps. Written in plain language with real examples.',
    niche: 'personal finance',
    productFormat: 'Ebook',
    priceRange: '$27 one-time',
    votes: 98,
    publishedAt: new Date(Date.now() - 86400000 * 18).toISOString(),
    author: 'Alex J.',
    tags: ['finance', 'Gen Z', 'investing', 'budgeting'],
  },
]

export function getGalleryIdeas(): GalleryIdea[] {
  return [...galleryStore].sort((a, b) => b.votes - a.votes)
}

export function addGalleryIdea(idea: GalleryIdea): void {
  galleryStore.unshift(idea)
}

export function voteForIdea(id: string): GalleryIdea | null {
  const idea = galleryStore.find(i => i.id === id)
  if (idea) {
    idea.votes += 1
    return idea
  }
  return null
}

export function getIdeaById(id: string): GalleryIdea | null {
  return galleryStore.find(i => i.id === id) || null
}
