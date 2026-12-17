import { useState } from "react";
import { motion } from "framer-motion";
import { useScrollFx } from "../../lib/motion";
import Line from "../fx/Line";
import { dummyData } from "../../lib/dummyData";

const FALLBACK_SHOWCASES = dummyData.marketingShowcases;
const FALLBACK_RESULTS = dummyData.marketingResults;
const FALLBACK_TESTIMONIALS = dummyData.testimonials;

const LAYOUT = [
  "lg:col-span-7",
  "lg:col-span-5 lg:mt-32",
  "lg:col-span-4",
  "lg:col-span-4 lg:mt-16",
  "lg:col-span-4 lg:mt-32",
];

export default function Marketing({ marketingShowcases, results, testimonials }) {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  // ── Sanity data with fallbacks ─────────────────────────────────

  // Ordered fallback images matched by position
  const FALLBACK_IMAGES = FALLBACK_SHOWCASES.map((item) => item.src || item.image);

  // Work images — position-based merge: Sanity overrides only the matching slot.
  // Each marketingShowcase has an `order` field (1-based) that maps to a fallback
  // slot. Un-overridden slots keep their hardcoded image/description intact.
  const displayImages = (() => {
    const base = FALLBACK_SHOWCASES.map((item, idx) => ({
      ...item,
      isLastItem: idx === FALLBACK_SHOWCASES.length - 1,
    }));

    if (marketingShowcases && Array.isArray(marketingShowcases) && marketingShowcases.length) {
      marketingShowcases.forEach((item, sanityIdx) => {
        const idx =
          typeof item.order === "number" ? item.order - 1 : sanityIdx;

        if (idx >= 0 && idx < base.length) {
          base[idx] = {
            ...base[idx],
            ...item,
            _id: item._id || base[idx]._id,
            // Use Sanity image if uploaded, else keep fallback image for that slot
            src: item.src || item.image || base[idx].src,
            isLastItem: idx === base.length - 1,
          };
        } else {
          // Extra showcase beyond the 5 fallback slots — append it
          base.push({
            ...item,
            src: item.src || item.image || FALLBACK_IMAGES[sanityIdx] || FALLBACK_IMAGES[0],
            isLastItem: false,
          });
        }
      });
    }

    return base;
  })();


  // Result stats — position-based merge
  const displayResults = (() => {
    const base = FALLBACK_RESULTS.map((r) => ({ ...r }));

    if (results && Array.isArray(results) && results.length > 0) {
      results.forEach((sanityResult, sanityIdx) => {
        // Results don't have explicit order usually, so we map by index
        if (sanityIdx < base.length) {
          base[sanityIdx] = {
            ...base[sanityIdx],
            ...sanityResult,
          };
        } else {
          base.push(sanityResult);
        }
      });
    }

    return base;
  })();

  // Testimonials — position-based merge: Sanity overrides only the matching slot.
  const displayTestimonials = (() => {
    const base = FALLBACK_TESTIMONIALS.map((t) => ({ ...t }));

    if (testimonials && Array.isArray(testimonials) && testimonials.length > 0) {
      testimonials.forEach((sanityTestimonial, sanityIdx) => {
        const idx =
          typeof sanityTestimonial.order === "number" ? sanityTestimonial.order - 1 : sanityIdx;

        if (idx >= 0 && idx < base.length) {
          base[idx] = {
            ...base[idx],
            ...sanityTestimonial,
            _id: sanityTestimonial._id || base[idx]._id,
          };
        } else {
          base.push(sanityTestimonial);
        }
      });
    }

    return base;
  })();

  const t = displayTestimonials[activeTestimonial] || displayTestimonials[0];
  const ref = useScrollFx([displayImages.length, displayResults.length]);

  return (
    <section ref={ref} id="marketing" className="relative bg-cinema-black py-28 lg:py-44 overflow-hidden">
      <div className="absolute -left-1/4 top-1/4 w-2/3 h-1/3 rounded-full bg-cinema-gold/10 blur-[140px]" />
      <div className="shell relative">
        <p data-reveal className="section-label mb-6">Digital Marketing</p>
        <div className="grid lg:grid-cols-12 gap-8 mb-20">
          <h2 data-lines className="section-title lg:col-span-9">
            <Line>We Make Brands</Line>
            <Line><em className="text-gradient-gold">Impossible</em> to Ignore</Line>
          </h2>
          <p data-reveal className="lg:col-span-3 self-end text-cinema-muted leading-relaxed">
            From social media to full-scale campaigns, we build data-driven strategies wrapped in premium creative
            execution that turns audiences into loyal communities.
          </p>
        </div>

        <div data-zoom className="grid sm:grid-cols-2 lg:grid-cols-12 gap-x-6 gap-y-14 mb-32">
          {displayImages.map((item, i) => (
            <figure key={item._id} className={`group ${LAYOUT[i % LAYOUT.length]}`}>
              <div data-mask className="overflow-hidden rounded-2xl aspect-square bg-cinema-card">
                <img src={item.src} alt={item.title} loading="lazy" className="w-full h-full object-cover transition-[scale] duration-700 group-hover:scale-105" />
              </div>
              <figcaption data-reveal className="pt-4">
                <h3 className="font-display text-xl text-cinema-cream group-hover:text-cinema-gold transition-colors">{item.title}</h3>
                <p className="text-cinema-muted text-sm mt-1 max-w-md">{item.description}</p>
              </figcaption>
            </figure>
          ))}
        </div>

        <p data-reveal className="section-label mb-4">Results That Speak</p>
        <div data-stagger className="mb-32 border-t border-cinema-border">
          {displayResults.map((item, i) => (
            <div key={i} className="group relative flex flex-wrap items-baseline justify-between gap-4 border-b border-cinema-border py-7">
              <span className="absolute inset-0 origin-bottom scale-y-0 bg-cinema-card/60 transition-transform duration-500 group-hover:scale-y-100" />
              <p className="relative font-display text-6xl md:text-8xl text-gradient-gold">{item.metric}</p>
              <p className="relative section-label !text-cinema-muted group-hover:!text-cinema-cream">{item.label}</p>
            </div>
          ))}
        </div>

        <p data-reveal className="section-label mb-10">Client Reviews</p>
        <div data-reveal>
          <div className="min-h-[18rem]" aria-live="polite">
            <p className="text-cinema-gold mb-6" aria-label={`${t.rating || 5} stars`}>{"★".repeat(t.rating || 5)}</p>
            <motion.blockquote key={t._id} initial={{ opacity: 0, y: 24, filter: "blur(8px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} transition={{ duration: 0.6 }}>
              <p className="-indent-[0.42em] pl-[0.42em] font-display italic text-3xl md:text-5xl leading-[1.25] text-cinema-cream max-w-5xl mb-8">&ldquo;{t.quote}&rdquo;</p>
              <footer className="text-cinema-muted">
                <span className="text-cinema-cream font-medium">{t.name}</span> · {t.role} — {t.company}
              </footer>
            </motion.blockquote>
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            {displayTestimonials.map((item, i) => (
              <button key={item._id || i} onClick={() => setActiveTestimonial(i)} aria-pressed={i === activeTestimonial}
                className={`rounded-full border px-5 py-3 text-sm transition-colors ${i === activeTestimonial ? "border-cinema-gold bg-cinema-gold text-cinema-black" : "border-cinema-border text-cinema-muted hover:border-cinema-gold"}`}>
                {item.name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
