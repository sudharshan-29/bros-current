import { LuFootprints, LuShirt } from "react-icons/lu";
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { staggerContainer, fadeUpVariant, scaleUpVariant } from "../hooks/useReveal";
import { sanityClient, QUERIES, urlFor } from "../lib/sanity";
import Contact from "../components/sections/Contact";
import SEO from "../components/SEO";

import jersey1 from "../assets/images/jersey_collection_1.jpg";
import jersey2 from "../assets/images/jersey_collection_2.jpg";
import jersey3 from "../assets/images/jersey_collection_3.jpg";
import shirt1 from "../assets/images/shirts_collection_1.jpg";
import shirt2 from "../assets/images/shirts_collection_2.jpg";
import shirt3 from "../assets/images/shirts_collection_3.jpg";
import shoe1 from "../assets/images/nike_shoe_1.jpg";
import shoe2 from "../assets/images/nike_shoe_3.jpg";
import shoe3 from "../assets/images/nike_shoe_4.jpg";
import watch1 from "../assets/images/watch_collection_1.jpg";
import watch2 from "../assets/images/watch_collection_2.jpg";
import watch3 from "../assets/images/watch_collection_3.jpg";
import jeans1 from "../assets/images/jeans_collection_1.jpg";
import jeans2 from "../assets/images/jeans_collection_2.jpg";
import jeans3 from "../assets/images/jeans_collection_3.jpg";

import localBgVideo from "../assets/videos/bros_clothing_land_anim.mp4";

const DEFAULT_PALETTE_STYLE = {
  background: "linear-gradient(180deg,rgb(var(--card)),rgb(var(--bg)))",
};

/* ─── Style highlights ─── */
const STYLE_FEATURES = [
  {
    icon: <LuShirt aria-hidden="true" />,
    title: "Jerseys & Activewear",
    desc: "Performance-grade fabrics built for movement — sublimation-printed with your team colours and custom numbering.",
    tags: ["Dry-fit", "Anti-odour", "Custom Print"],
  },
  {
    icon: <LuShirt aria-hidden="true" />,
    title: "Premium Shirts",
    desc: "From crisp formal whites to relaxed linens, our shirts are stitched with 100% cotton or premium blends.",
    tags: ["100% Cotton", "Slim & Regular fit", "Sizes XS–5XL"],
  },
  {
    icon: <LuFootprints aria-hidden="true" />,
    title: "Footwear",
    desc: "Curated sneakers, loafers and sport shoes for every lifestyle — comfort-engineered for all-day wear.",
    tags: ["Ergonomic Sole", "Breathable Mesh", "Limited Drops"],
  },
  {
    icon: "⌚",
    title: "Watches & Accessories",
    desc: "Timepieces that make a statement. From minimalist dials to bold chronographs, styled for the modern individual.",
    tags: ["Sapphire Glass", "Water Resistant", "Leather & Metal"],
  },
];

/* ─── Why choose us ─── */
const WHY_US = [
  { stat: "500+",     label: "Satisfied Customers" },
  { stat: "50+",      label: "Brand Collaborations" },
  { stat: "100%",     label: "Quality Checked" },
  { stat: "48 hrs",   label: "Avg. Delivery Time" },
];

/* ─── Fabric guide ─── */
const FABRIC_GUIDE = [
  { fabric: "100% Cotton",       feel: "Soft & Breathable",      best: "Casual Shirts · T-shirts" },
  { fabric: "Cotton-Polyester",  feel: "Durable & Wrinkle-free", best: "Formal Wear · Uniforms" },
  { fabric: "Dry-fit Polyester", feel: "Moisture-wicking",       best: "Jerseys · Activewear" },
  { fabric: "Linen",             feel: "Cool & Lightweight",     best: "Summer Shirts · Resort Wear" },
  { fabric: "Denim (12 oz)",     feel: "Sturdy & Structured",    best: "Jeans · Jackets" },
  { fabric: "Fleece",            feel: "Warm & Plush",           best: "Hoodies · Sweatshirts" },
];

function ImageGrid({ title, images }) {
  const scrollToContact = () => {
    document
      .getElementById("contact")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section className="mb-20">
      <div className="flex items-center gap-3 mb-6">
        <div className="gold-line" />
        <span className="section-label">{title}</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {images.map((src, idx) => (
          <div
            key={idx}
            onClick={scrollToContact}
            className="group relative overflow-hidden border border-cinema-border hover:border-cinema-gold/40 transition-all duration-500 cursor-pointer bg-cinema-card hover:-translate-y-2 hover:shadow-[0_0_30px_rgba(212,175,55,0.15)]"
          >
            {/* Image */}
            <div className="h-72 overflow-hidden">
              <img
                src={src}
                alt={`${title} ${idx + 1}`}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
            </div>

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80" />

            {/* Category Badge */}
            <div className="absolute top-4 left-4">
              <span className="font-mono text-xs tracking-cinematic uppercase border border-cinema-gold/30 bg-black/40 backdrop-blur-sm px-2 py-1 text-cinema-gold">
                {title}
              </span>
            </div>

            {/* Bottom Content */}
            <div className="absolute bottom-4 left-4 right-4">
              <h4 className="text-lg text-cinema-cream font-light mb-1 group-hover:text-cinema-gold transition-colors duration-300">
                {title} #{idx + 1}
              </h4>
              <p className="text-sm text-cinema-muted">Click to Enquire</p>
            </div>

            {/* Hover Arrow */}
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500">
              <div className="w-12 h-12 rounded-full border border-cinema-gold bg-black/40 backdrop-blur-sm flex items-center justify-center text-cinema-gold text-xl">
                →
              </div>
            </div>

            {/* Gold Reveal Line */}
            <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-cinema-gold group-hover:w-full transition-all duration-500" />
          </div>
        ))}
      </div>
    </section>
  );
}

// ── Helper: resolve Sanity image ref → URL ─────────────────────────
function resolveImageArray(arr, fallback) {
  if (!Array.isArray(arr) || arr.length === 0) return fallback;
  const resolved = arr
    .map((it) => {
      if (typeof it === "string") return it;
      if (it?.asset?._ref) {
        try { return urlFor(it).url(); } catch { return null; }
      }
      if (it?.asset?.url) return it.asset.url;
      return null;
    })
    .filter(Boolean);
  return resolved.length > 0 ? resolved : fallback;
}

export default function ClothingPage() {
  const [videoLoaded, setVideoLoaded] = useState(false);

  // ── State initialised with hardcoded fallbacks ──────────────────
  const [jerseysResolved, setJerseys]  = useState([jersey1, jersey2, jersey3]);
  const [shirtsResolved,  setShirts]   = useState([shirt1, shirt2, shirt3]);
  const [jeansResolved,   setJeans]    = useState([jeans1, jeans2, jeans3]);
  const [shoesResolved,   setShoes]    = useState([shoe1, shoe2, shoe3]);
  const [watchesResolved, setWatches]  = useState([watch1, watch2, watch3]);

  useEffect(() => {
    let mounted = true;

    sanityClient
      .fetch(QUERIES.clothing)
      .then((res) => {
        if (!mounted || !res) return;
        setJerseys(resolveImageArray(res.jerseys,  [jersey1, jersey2, jersey3]));
        setShirts (resolveImageArray(res.shirts,   [shirt1,  shirt2,  shirt3]));
        setJeans  (resolveImageArray(res.jeans,    [jeans1,  jeans2,  jeans3]));
        setShoes  (resolveImageArray(res.shoes,    [shoe1,   shoe2,   shoe3]));
        setWatches(resolveImageArray(res.watches,  [watch1,  watch2,  watch3]));
      })
      .catch(() => { /* silently use hardcoded fallbacks */ });

    return () => { mounted = false; };
  }, []);

  const finalBgVideo = localBgVideo;

  return (
    <div className="video-page">
      <SEO
        title="Custom Clothing & Merchandise | Bros Companies Chennai"
        description="Bros Companies offers custom jerseys, branded merchandise, corporate uniforms and fashion apparel — designed and produced in Koyambedu, Chennai."
        path="/clothing"
        keywords={[
          "Custom Clothing Chennai",
          "Custom Jerseys Chennai",
          "Branded Merchandise Chennai",
          "Corporate Uniforms Chennai",
          "Custom Apparel Koyambedu",
        ]}
      />
      {/* ── Hero ── */}
      <section className="page-hero relative h-[clamp(500px,75vh,800px)] flex items-center justify-center overflow-hidden">
        <div className="noise-overlay" />

        {finalBgVideo && (
          <video
            src={finalBgVideo}
            autoPlay muted loop playsInline
            onCanPlay={() => setVideoLoaded(true)}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${videoLoaded ? "opacity-50" : "opacity-0"}`}
          />
        )}
        {!videoLoaded && <div className="absolute inset-0" style={DEFAULT_PALETTE_STYLE} />}

        {/* Dark gradient overlay */}
        <div className="hero-overlay absolute inset-0 bg-gradient-to-b from-cinema-black/50 via-cinema-black/70 to-cinema-black" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 text-center">
          <div className="flex items-center justify-center gap-3 mb-5">
            <div className="gold-line" />
            <span className="section-label">Bros Clothings</span>
            <div className="gold-line" />
          </div>

          <h1 className="section-title mb-4">Bros Clothings</h1>

          <p className="text-cinema-muted max-w-2xl mx-auto">
            Premium jerseys, shirts, jeans, shoes and watches — curated for
            individuals and teams who live by the standard of excellence.
          </p>

          <button
            onClick={() =>
              document.getElementById("contact")?.scrollIntoView({ behavior: "smooth", block: "start" })
            }
            className="mt-8 inline-flex items-center gap-2 px-6 py-3 border border-cinema-gold text-cinema-gold font-mono text-sm uppercase tracking-cinematic hover:bg-cinema-gold hover:text-cinema-black transition-all duration-300"
          >
            Shop Now <span>→</span>
          </button>
        </div>
      </section>

      {/* ── Stats Strip ── */}
      <section className="relative bg-cinema-black border-y border-cinema-border py-12 overflow-hidden">
        <div className="noise-overlay" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center"
          >
            {WHY_US.map((w, i) => (
              <motion.div key={i} variants={scaleUpVariant} className="group">
                <div className="font-display text-4xl lg:text-5xl text-cinema-gold font-light mb-2 group-hover:scale-105 transition-transform duration-300">
                  {w.stat}
                </div>
                <div className="font-mono text-xs tracking-cinematic uppercase text-cinema-muted">
                  {w.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Category Overview ── */}
      <section className="relative bg-cinema-black py-20 overflow-hidden">
        <div className="noise-overlay" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="mb-12"
          >
            <motion.div variants={fadeUpVariant} className="flex items-center gap-3 mb-5">
              <div className="gold-line" />
              <span className="section-label">What We Offer</span>
            </motion.div>
            <motion.h2 variants={fadeUpVariant} className="section-title">
              Our{" "}
              <em className="text-gradient-gold not-italic">Categories</em>
            </motion.h2>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {STYLE_FEATURES.map((s, i) => (
              <motion.div
                key={i}
                variants={fadeUpVariant}
                className="bg-cinema-card border border-cinema-border p-7 hover:border-cinema-gold/40 transition-all duration-300 group flex gap-5"
              >
                <div className="text-4xl shrink-0 mt-1">{s.icon}</div>
                <div>
                  <h3 className="text-cinema-cream font-display text-xl mb-2 group-hover:text-cinema-gold transition-colors duration-300">
                    {s.title}
                  </h3>
                  <p className="text-cinema-muted text-sm leading-relaxed mb-4">{s.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {s.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-xs tracking-cinematic uppercase border border-cinema-gold/30 px-2 py-1 text-cinema-gold"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Fabric Guide ── */}
      <section className="relative bg-cinema-black py-24 overflow-hidden">
        <div className="noise-overlay" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="mb-12"
          >
            <motion.div variants={fadeUpVariant} className="flex items-center gap-3 mb-5">
              <div className="gold-line" />
              <span className="section-label">Material Guide</span>
            </motion.div>
            <motion.h2 variants={fadeUpVariant} className="section-title">
              Fabric{" "}
              <em className="text-gradient-gold not-italic">Quality</em>
            </motion.h2>
            <motion.p variants={fadeUpVariant} className="text-cinema-muted mt-4 max-w-xl">
              Every piece we stock is chosen for its fabric integrity. Here's
              what each material means for your comfort and durability.
            </motion.p>
          </motion.div>

          <div className="overflow-x-auto border border-cinema-border">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-cinema-border bg-cinema-card">
                  <th className="text-left px-6 py-4 text-cinema-gold font-mono text-xs tracking-cinematic uppercase">Fabric</th>
                  <th className="text-left px-6 py-4 text-cinema-gold font-mono text-xs tracking-cinematic uppercase">Feel</th>
                  <th className="text-left px-6 py-4 text-cinema-gold font-mono text-xs tracking-cinematic uppercase hidden md:table-cell">Best For</th>
                </tr>
              </thead>
              <tbody>
                {FABRIC_GUIDE.map((row, i) => (
                  <tr
                    key={i}
                    className="border-b border-cinema-border/50 hover:bg-cinema-card/60 transition-colors duration-200"
                  >
                    <td className="px-6 py-4 text-cinema-cream font-light">{row.fabric}</td>
                    <td className="px-6 py-4 text-cinema-gold font-mono text-xs">{row.feel}</td>
                    <td className="px-6 py-4 text-cinema-muted hidden md:table-cell">{row.best}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-8 border-l-2 border-cinema-gold pl-6 py-2">
            <p className="text-cinema-cream font-display text-lg italic">
              "All custom jerseys are crafted in{" "}
              <span className="text-cinema-gold not-italic font-mono">dry-fit polyester</span>{" "}
              with sublimation printing — colours that never fade, wash after wash."
            </p>
          </div>
        </div>
      </section>

      {/* ── Products Section ── */}
      <section className="relative bg-cinema-black py-24 lg:py-36 overflow-hidden">
        <div className="noise-overlay" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="mb-16"
          >
            <motion.div variants={fadeUpVariant} className="flex items-center gap-3 mb-5">
              <div className="gold-line" />
              <span className="section-label">Collection</span>
            </motion.div>
            <motion.h2 variants={fadeUpVariant} className="section-title">
              Featured{" "}
              <em className="text-gradient-gold not-italic">Products</em>
            </motion.h2>
            <motion.p variants={fadeUpVariant} className="text-cinema-muted mt-4 max-w-xl">
              Click any item to enquire or place a custom order.
            </motion.p>
          </motion.div>

          <ImageGrid title="Jerseys" images={jerseysResolved} />
          <ImageGrid title="Shirts"  images={shirtsResolved} />
          <ImageGrid title="Jeans"   images={jeansResolved} />
          <ImageGrid title="Shoes"   images={shoesResolved} />
          <ImageGrid title="Watches" images={watchesResolved} />
        </div>
      </section>

      <Contact />
    </div>
  );
}
