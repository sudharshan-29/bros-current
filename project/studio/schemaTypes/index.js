// Studio Schema Index — registers all document types
import hero from './hero'
import about from './about'
import faq from './faq'
import team from './team'
import otherService from './otherService'
import production from './production'
import marketingShowcase from './marketing'
import marketingCollaboration from './marketingCollaboration'
import clothing from './clothing'
import printora from './printora'
import productionPosters from './productionPosters'
import testimonial from './testimonals'

export const schemaTypes = [
  // Singleton / page-level sections
  hero,
  about,

  // List-based content
  faq,
  team,
  otherService,
  production,
  marketingShowcase,
  marketingCollaboration,
  clothing,
  printora,
  productionPosters,
  testimonial,
]
