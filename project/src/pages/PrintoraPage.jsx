import { LuFile, LuGift, LuLeaf, LuMonitor, LuPackage, LuPrinter, LuRecycle, LuSparkles } from "react-icons/lu";
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { staggerContainer, fadeUpVariant, scaleUpVariant } from "../hooks/useReveal";
import { sanityClient, QUERIES, urlFor } from "../lib/sanity";
import Contact from "../components/sections/Contact";
import SEO from "../components/SEO";

import bros_printora1 from "../assets/images/bros_printora3.webp";
import bros_printora2 from "../assets/images/bros_printora_2.webp";
import bros_printora3 from "../assets/images/bors_printora.webp";

import localBgVideo from "../assets/videos/bros_printor_landing_anim.mp4";

const DEFAULT_PALETTE_STYLE = {
  background: "linear-gradient(180deg,rgb(var(--card)),rgb(var(--bg)))",
};

/* ─── GSM data ─── */
const GSM_ITEMS = [
  { item: "Flyers & Leaflets",      gsm: "90 – 150 GSM",  note: "Lightweight, cost-effective" },
  { item: "Brochures",              gsm: "150 – 250 GSM", note: "Sturdy, professional feel" },
  { item: "Business Cards",         gsm: "300 – 400 GSM", note: "Thick, premium impression" },
  { item: "Invitation Cards",       gsm: "300 – 350 GSM", note: "Elegant & weighty" },
  { item: "Posters & Banners",      gsm: "170 – 250 GSM", note: "Bold, eye-catching prints" },
  { item: "Certificates & Awards",  gsm: "250 – 300 GSM", note: "Formal, durable finish" },
  { item: "Book Covers",            gsm: "300 – 400 GSM", note: "Hard-wearing protection" },
  { item: "Photo Prints",           gsm: "260 – 300 GSM", note: "Rich colour reproduction" },
  { item: "Product Catalogues",     gsm: "130 – 200 GSM", note: "Balanced quality & bulk" },
  { item: "Stickers & Labels",      gsm: "80 – 100 GSM",  note: "Flexible adhesive stock" },
];

/* ─── Paper finish types ─── */
const PAPER_TYPES = [
  {
    icon: <LuSparkles aria-hidden="true" />,
    name: "Glossy",
    desc: "Vibrant, reflective finish that makes colours pop. Perfect for photos, posters and product flyers.",
    best: "Posters · Product Flyers · Photos",
  },
  {
    icon: <LuFile aria-hidden="true" />,
    name: "Matte",
    desc: "Soft, non-reflective surface for a sophisticated look. Easy to write on and reduces glare.",
    best: "Business Cards · Brochures · Certificates",
  },
  {
    icon: <LuLeaf aria-hidden="true" />,
    name: "Silk / Satin",
    desc: "The best of both worlds — slight sheen without harsh reflection. Sharp text with vivid images.",
    best: "Magazines · Catalogues · High-end Brochures",
  },
  {
    icon: <LuRecycle aria-hidden="true" />,
    name: "Recycled",
    desc: "Eco-friendly uncoated stock with a natural texture. Ideal for sustainable brand identities.",
    best: "Eco Brands · Packaging · Invites",
  },
];

/* ─── Process steps ─── */
const PROCESS_STEPS = [
  { step: "01", title: "Brief & Design",  desc: "Share your artwork or let our team design it. We support PDF, AI, PSD and print-ready files." },
  { step: "02", title: "Paper & Finish",  desc: "Choose your GSM, coating, and finish. We'll send you a digital proof before printing." },
  { step: "03", title: "Print & QC",      desc: "Premium CMYK / Pantone printing with a strict quality control check on every batch." },
  { step: "04", title: "Deliver & Smile", desc: "Fast, secure delivery across Chennai and Pan-India. Bulk orders dispatched within 48 hrs." },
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
            <div className="h-72 overflow-hidden">
              <img
                src={src}
                alt={`${title} ${idx + 1}`}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
            </div>

            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80" />

            <div className="absolute top-4 left-4">
              <span className="font-mono text-xs tracking-cinematic uppercase border border-cinema-gold/30 bg-black/40 backdrop-blur-sm px-2 py-1 text-cinema-gold">
                {title}
              </span>
            </div>

            <div className="absolute bottom-4 left-4 right-4">
              <h4 className="text-lg text-cinema-cream font-light mb-1 group-hover:text-cinema-gold transition-colors duration-300">
                {title} #{idx + 1}
              </h4>
              <p className="text-sm text-cinema-muted">Click to Order</p>
            </div>

            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500">
              <div className="w-12 h-12 rounded-full border border-cinema-gold bg-black/40 backdrop-blur-sm flex items-center justify-center text-cinema-gold text-xl">
                →
              </div>
            </div>

            <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-cinema-gold group-hover:w-full transition-all duration-500" />
          </div>
        ))}
      </div>
    </section>
  );
}

// ── Helper: resolve Sanity image array → URL array ──────────────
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

export default function PrintoraPage() {
  const [videoLoaded, setVideoLoaded] = useState(false);

  // ── State initialised with hardcoded fallbacks ──────────────────
  const [imagesResolved, setImages] = useState([bros_printora1, bros_printora2, bros_printora3]);

  useEffect(() => {
    let mounted = true;

    sanityClient
      .fetch(QUERIES.printora)
      .then((res) => {
        if (!mounted || !res) return;
        setImages(resolveImageArray(res.featuredImages, [bros_printora1, bros_printora2, bros_printora3]));
      })
      .catch(() => { /* silently use hardcoded fallbacks */ });

    return () => { mounted = false; };
  }, []);

  const finalBgVideo = localBgVideo;

  return (
    <div className="video-page">
      <SEO
        title="Printora — Printing & Packaging Solutions Chennai | Bros Companies"
        description="Printora by Bros Companies delivers high-quality printing, packaging, brochures, business cards and brand collateral from Koyambedu, Chennai."
        path="/printora"
        keywords={[
          "Printing Services Chennai",
          "Business Cards Printing Chennai",
          "Brochure Printing Chennai",
          "Packaging Solutions Chennai",
          "Printora Koyambedu",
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
            <span className="section-label">Bros Companies</span>
            <div className="gold-line" />
          </div>

          <h1 className="section-title mb-4">Bros Printora</h1>

          <p className="text-cinema-muted max-w-2xl mx-auto">
            Premium offset &amp; digital printing with GSM ranges from 80 to 400 —
            crafted for brands that refuse to compromise on quality.
          </p>

          <button
            onClick={() =>
              document.getElementById("contact")?.scrollIntoView({ behavior: "smooth", block: "start" })
            }
            className="mt-8 inline-flex items-center gap-2 px-6 py-3 border border-cinema-gold text-cinema-gold font-mono text-sm uppercase tracking-cinematic hover:bg-cinema-gold hover:text-cinema-black transition-all duration-300"
          >
            Get a Quote <span>→</span>
          </button>
        </div>
      </section>

      {/* ── Services Strip ── */}
      <section className="relative bg-cinema-black py-16 overflow-hidden">
        <div className="noise-overlay" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {[
              { icon: <LuPrinter aria-hidden="true" />, title: "Offset Printing",   desc: "High-volume, razor-sharp CMYK prints for bulk runs with consistent colour accuracy." },
              { icon: <LuMonitor aria-hidden="true" />, title: "Digital Printing",  desc: "Short-run, quick-turn prints ideal for prototypes, personalised materials and events." },
              { icon: <LuGift aria-hidden="true" />, title: "Custom Merch",      desc: "Branded merchandise — T-shirts, tote bags, mugs — printed with your artwork." },
              { icon: <LuPackage aria-hidden="true" />, title: "Packaging",         desc: "Product boxes, labels and packaging inserts tailored to elevate unboxing experience." },
            ].map((s, i) => (
              <motion.div
                key={i}
                variants={fadeUpVariant}
                className="bg-cinema-card border border-cinema-border p-6 hover:border-cinema-gold/40 transition-all duration-300 group"
              >
                <div className="text-3xl mb-3">{s.icon}</div>
                <h3 className="text-cinema-cream font-display text-lg mb-2 group-hover:text-cinema-gold transition-colors duration-300">
                  {s.title}
                </h3>
                <p className="text-cinema-muted text-sm leading-relaxed">{s.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── GSM Guide ── */}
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
              <span className="section-label">Paper Weight Guide</span>
            </motion.div>
            <motion.h2 variants={fadeUpVariant} className="section-title">
              GSM{" "}
              <em className="text-gradient-gold not-italic">Ranges</em>
            </motion.h2>
            <motion.p variants={fadeUpVariant} className="text-cinema-muted mt-4 max-w-xl">
              GSM (grams per square metre) determines how thick and premium your
              print feels. Higher GSM = heavier, more luxurious stock.
            </motion.p>
          </motion.div>

          {/* Table */}
          <div className="overflow-x-auto border border-cinema-border">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-cinema-border bg-cinema-card">
                  <th className="text-left px-6 py-4 text-cinema-gold font-mono text-xs tracking-cinematic uppercase">Print Item</th>
                  <th className="text-left px-6 py-4 text-cinema-gold font-mono text-xs tracking-cinematic uppercase">GSM Range</th>
                  <th className="text-left px-6 py-4 text-cinema-gold font-mono text-xs tracking-cinematic uppercase hidden md:table-cell">Feel</th>
                </tr>
              </thead>
              <tbody>
                {GSM_ITEMS.map((row, i) => (
                  <tr
                    key={i}
                    className="border-b border-cinema-border/50 hover:bg-cinema-card/60 transition-colors duration-200"
                  >
                    <td className="px-6 py-4 text-cinema-cream font-light">{row.item}</td>
                    <td className="px-6 py-4 text-cinema-gold font-mono">{row.gsm}</td>
                    <td className="px-6 py-4 text-cinema-muted hidden md:table-cell">{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Callout */}
          <div className="mt-8 border-l-2 border-cinema-gold pl-6 py-2">
            <p className="text-cinema-cream font-display text-lg italic">
              "Our sweet spot for premium prints is{" "}
              <span className="text-cinema-gold not-italic font-mono">300 GSM</span> —
              thick enough to impress, light enough to mail."
            </p>
          </div>
        </div>
      </section>

      {/* ── Paper Finishes ── */}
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
              <span className="section-label">Finishes</span>
            </motion.div>
            <motion.h2 variants={fadeUpVariant} className="section-title">
              Paper{" "}
              <em className="text-gradient-gold not-italic">Finishes</em>
            </motion.h2>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {PAPER_TYPES.map((p, i) => (
              <motion.div
                key={i}
                variants={scaleUpVariant}
                className="bg-cinema-card border border-cinema-border p-6 hover:border-cinema-gold/40 transition-all duration-300 group flex flex-col gap-3"
              >
                <div className="text-4xl">{p.icon}</div>
                <h3 className="text-cinema-cream font-display text-xl group-hover:text-cinema-gold transition-colors duration-300">
                  {p.name}
                </h3>
                <p className="text-cinema-muted text-sm leading-relaxed flex-1">{p.desc}</p>
                <div className="pt-3 border-t border-cinema-border/50">
                  <p className="font-mono text-xs text-cinema-gold tracking-cinematic uppercase">Best for</p>
                  <p className="text-cinema-muted text-xs mt-1">{p.best}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Our Process ── */}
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
              <span className="section-label">How It Works</span>
            </motion.div>
            <motion.h2 variants={fadeUpVariant} className="section-title">
              Our{" "}
              <em className="text-gradient-gold not-italic">Process</em>
            </motion.h2>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {PROCESS_STEPS.map((s, i) => (
              <motion.div key={i} variants={fadeUpVariant} className="relative group">
                <div className="font-mono text-5xl font-light text-cinema-gold/20 group-hover:text-cinema-gold/40 transition-colors duration-500 mb-4">
                  {s.step}
                </div>
                <div className="h-px bg-cinema-gold/30 mb-5 w-12 group-hover:w-full transition-all duration-700" />
                <h3 className="text-cinema-cream font-display text-xl mb-3 group-hover:text-cinema-gold transition-colors duration-300">
                  {s.title}
                </h3>
                <p className="text-cinema-muted text-sm leading-relaxed">{s.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Portfolio Gallery ── */}
      <section className="relative bg-cinema-black py-24 lg:py-36 overflow-hidden">
        <div className="noise-overlay" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">
          <div className="mb-16">
            <div className="flex items-center gap-3 mb-5">
              <div className="gold-line" />
              <span className="section-label">Portfolio</span>
            </div>
            <h2 className="section-title">
              Featured{" "}
              <em className="text-gradient-gold not-italic">Prints</em>
            </h2>
            <p className="text-cinema-muted mt-4 max-w-xl">
              Click any print to discuss how we can bring your vision to life.
            </p>
          </div>

          <ImageGrid title="Printora" images={imagesResolved} />
        </div>
      </section>

      <Contact />
    </div>
  );
}
