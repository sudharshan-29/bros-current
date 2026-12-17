import { createClient } from "@sanity/client";
import imageUrlBuilder from "@sanity/image-url";

export const sanityClient = createClient({
  projectId: import.meta.env.VITE_SANITY_PROJECT_ID || "wmwldhze",
  dataset: import.meta.env.VITE_SANITY_DATASET || "production",
  useCdn: import.meta.env.DEV ? false : true,
  apiVersion: "2024-01-01",
});

const builder = imageUrlBuilder(sanityClient);

export function urlFor(source) {
  return builder.image(source);
}

// ─── GROQ Queries ────────────────────────────────────────────────

export const QUERIES = {
  // Hero section — singleton doc with fixed ID "siteHomeHero"
  hero: `coalesce(
    *[_type == "hero" && _id == "drafts.siteHomeHero"][0]{
      line1,
      line2,
      tagline
    },
    *[_type == "hero" && _id == "siteHomeHero"][0]{
      line1,
      line2,
      tagline
    },
    *[_type == "hero" && _id == "drafts.siteHero"][0]{
      line1,
      line2,
      tagline
    },
    *[_type == "hero" && _id == "siteHero"][0]{
      line1,
      line2,
      tagline
    }
  )`,

  // About section — singleton doc with fixed ID "siteHomeAbout"
  about: `coalesce(
    *[_type == "about" && _id == "drafts.siteHomeAbout"][0]{
      founderImage,
      stats[]{ value, label },
      subtitle,
      founderBio
    },
    *[_type == "about" && _id == "siteHomeAbout"][0]{
      founderImage,
      stats[]{ value, label },
      subtitle,
      founderBio
    },
    *[_type == "about" && _id == "drafts.siteAbout"][0]{
      founderImage,
      stats[]{ value, label },
      subtitle,
      founderBio
    },
    *[_type == "about" && _id == "siteAbout"][0]{
      founderImage,
      stats[]{ value, label },
      subtitle,
      founderBio
    }
  )`,

  // FAQ — all items ordered by display order
  faqs: `*[_type == "faq"] | order(order asc){
    _id,
    question,
    answer,
    order
  }`,

  // Team members — ordered by display order
  team: `*[_type == "team"] | order(order asc){
    _id,
    name,
    role,
    photo,
    instagramUrl,
    order
  }`,

  // Other Services — logos for the 4 service cards
  otherServices: `*[_type == "otherService"]{
    _id,
    serviceKey,
    logo
  }`,

  // Production works — ALL items for the /production dedicated page
  productions: `*[_type == "production"] | order(publishedAt desc){
    _id,
    title,
    category,
    description,
    thumbnail,
    videoUrl,
    tags,
    showOnHomePage
  }`,

  // Production works — only items flagged for the home page
  homeProductions: `*[_type == "production" && showOnHomePage == true] | order(publishedAt desc){
    _id,
    title,
    category,
    description,
    thumbnail,
    videoUrl,
    tags
  }`,

  // Marketing showcases — ALL items for the /digital-marketing dedicated page
  marketingShowcases: `*[_type == "marketingShowcase"] | order(order asc){
    _id,
    title,
    description,
    results[],
    image,
    instagramUrl,
    order,
    showOnHomePage
  }`,

  // Marketing showcases — only items flagged for the home page
  homeMarketingShowcases: `*[_type == "marketingShowcase" && showOnHomePage == true] | order(order asc){
    _id,
    title,
    description,
    results[],
    image,
    instagramUrl,
    order
  }`,

  // Marketing collaboration images — singleton
  marketingCollaborations: `coalesce(
    *[_type == "marketingCollaboration" && _id == "drafts.siteMarketingCollaboration"][0]{
      images[]{ ..., asset-> }
    },
    *[_type == "marketingCollaboration" && _id == "siteMarketingCollaboration"][0]{
      images[]{ ..., asset-> }
    }
  )`,

  // Client reviews / testimonials
  testimonials: `*[_type == "testimonial"] | order(order asc){
    _id,
    name,
    role,
    company,
    quote,
    rating,
    order
  }`,

  // ── Clothing page — singleton ──────────────────────────────────
  clothing: `coalesce(
    *[_type == "clothing" && _id == "drafts.siteClothing"][0]{
      jerseys[]{ ..., asset-> },
      shirts[]{ ..., asset-> },
      jeans[]{ ..., asset-> },
      shoes[]{ ..., asset-> },
      watches[]{ ..., asset-> }
    },
    *[_type == "clothing" && _id == "siteClothing"][0]{
      jerseys[]{ ..., asset-> },
      shirts[]{ ..., asset-> },
      jeans[]{ ..., asset-> },
      shoes[]{ ..., asset-> },
      watches[]{ ..., asset-> }
    }
  )`,

  // ── Printora page — singleton ──────────────────────────────────
  printora: `coalesce(
    *[_type == "printora" && _id == "drafts.sitePrintora"][0]{
      featuredImages[]{ ..., asset-> }
    },
    *[_type == "printora" && _id == "sitePrintora"][0]{
      featuredImages[]{ ..., asset-> }
    }
  )`,

  // ── Production posters — singleton ────────────────────────────
  productionPosters: `coalesce(
    *[_type == "productionPosters" && _id == "drafts.siteProductionPosters"][0]{
      posters[]{ ..., asset-> }
    },
    *[_type == "productionPosters" && _id == "siteProductionPosters"][0]{
      posters[]{ ..., asset-> }
    }
  )`,
};
