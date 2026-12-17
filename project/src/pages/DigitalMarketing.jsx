import { FiBarChart2, FiEdit3, FiSmartphone, FiTarget } from "react-icons/fi";
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { staggerContainer, fadeUpVariant } from "../hooks/useReveal";
import Contact from "../components/sections/Contact";
import SEO from "../components/SEO";
import { FaInstagram } from "react-icons/fa";
import { sanityClient, QUERIES, urlFor } from "../lib/sanity";

import dm1 from "../assets/images/sudhas_DM1.png";
import dm2 from "../assets/images/sudhas_DM2.png";
import dm4 from "../assets/images/sudhas_DM4.webp";
import dm6 from "../assets/images/sudhas_DM6.png";
import dm9 from "../assets/images/lion_DM.webp";
import dm7 from "../assets/images/digital_market_page_img_2.webp";
import dm8 from "../assets/images/digital_market_page_img.webp";
import dm10 from "../assets/images/collab_img_DM.webp";
import dm11 from "../assets/images/collab_img_DM2.webp";

import localBgVideo from "../assets/videos/bros_digital_marketing_anim.mp4";

// ─── Hardcoded fallback data ──────────────────────────────────────
const FALLBACK_FEATURED = [
  { src: dm1, insta: "https://www.instagram.com/kaviyin.kural/" },
  { src: dm2, insta: "https://www.instagram.com/sudhas_beauty_buzz_academy/" },
  { src: dm4, insta: "https://www.instagram.com/lifefitnessstudio.mogapair/" },
  { src: dm6, insta: "https://www.instagram.com/rangaramfoods/" },
  { src: dm9, insta: "https://www.instagram.com/dinerzden/" },
];

const FALLBACK_COLLAB = [
  { src: dm7 },
  { src: dm8 },
  { src: dm10 },
  { src: dm11 },
];

const DEFAULT_PALETTE_STYLE = {
  background: "linear-gradient(180deg,rgb(var(--card)),rgb(var(--bg)))",
};

// ─── Helper: resolve Sanity image ref → URL ───────────────────────
function resolveImageUrl(imgObj) {
  if (!imgObj) return null;
  if (typeof imgObj === "string") return imgObj;
  if (imgObj?.asset?._ref) {
    try { return urlFor(imgObj).url(); } catch { return null; }
  }
  if (imgObj?.asset?.url) return imgObj.asset.url;
  return null;
}

// ─── ImageGrid ────────────────────────────────────────────────────
function ImageGrid({ images, collaboration = false }) {
  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section className="mb-20">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {images.map((item, idx) => (
          <div
            key={idx}
            onClick={() => {
              if (item.insta) {
                window.open(item.insta, "_blank");
              } else {
                scrollToContact();
              }
            }}
            className="group relative overflow-hidden border border-cinema-border hover:border-cinema-gold/40 transition-all duration-500 cursor-pointer bg-cinema-card hover:-translate-y-2 hover:shadow-[0_0_30px_rgba(212,175,55,0.15)]"
          >
            {/* Image */}
            <div className="aspect-square overflow-hidden flex items-center justify-center p-4 bg-cinema-dark">
              <img
                src={item.src}
                alt={item.label || ""}
                className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-110"
              />
            </div>

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80" />

            {/* Category Badge */}
            {!collaboration && (
              <div className="absolute top-4 left-4">
                <span className="font-mono text-xs tracking-cinematic uppercase border border-cinema-gold/30 bg-black/40 backdrop-blur-sm px-2 py-1 text-cinema-gold">
                  Digital Marketing
                </span>
              </div>
            )}

            {/* Bottom Content */}
            {!collaboration && (
              <div className="absolute bottom-4 left-4 right-4 flex gap-2">
                <p className="text-sm text-cinema-muted">Click to view Client's</p>
                <span className="text-pink-400 text-xl inline">
                  <FaInstagram />
                </span>
              </div>
            )}

            {/* Hover Arrow */}
            {!collaboration && (
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500">
                <div className="w-12 h-12 rounded-full border border-cinema-gold bg-black/40 backdrop-blur-sm flex items-center justify-center text-cinema-gold text-xl">
                  →
                </div>
              </div>
            )}

            {/* Gold Reveal Line */}
            <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-cinema-gold group-hover:w-full transition-all duration-500" />
          </div>
        ))}
      </div>
    </section>
  );
}

export default function DigitalMarketing() {
  const [videoLoaded, setVideoLoaded] = useState(false);

  // ── State initialised with hardcoded fallbacks ─────────────────
  const [featuredImages, setFeaturedImages] = useState(FALLBACK_FEATURED);
  const [collabImages, setCollabImages]     = useState(FALLBACK_COLLAB);

  useEffect(() => {
    let mounted = true;

    // Fetch ALL featured work for the dedicated /digital-marketing page
    sanityClient
      .fetch(QUERIES.marketingShowcases)
      .then((data) => {
        if (!mounted || !Array.isArray(data) || data.length === 0) return;
        const mapped = data
          .map((item) => {
            const src = resolveImageUrl(item.image);
            if (!src) return null;
            return { src, insta: item.instagramUrl || null, label: item.title };
          })
          .filter(Boolean);
        if (mapped.length > 0) setFeaturedImages(mapped);
      })
      .catch(() => {/* silently use fallback */});

    // Fetch collaboration images
    sanityClient
      .fetch(QUERIES.marketingCollaborations)
      .then((data) => {
        if (!mounted || !Array.isArray(data?.images) || data.images.length === 0) return;
        const mapped = data.images
          .map((img) => {
            const src = resolveImageUrl(img);
            return src ? { src } : null;
          })
          .filter(Boolean);
        if (mapped.length > 0) setCollabImages(mapped);
      })
      .catch(() => {/* silently use fallback */});

    return () => { mounted = false; };
  }, []);

  return (
    <div className="video-page">
      <SEO
        title="Digital Marketing Agency in Chennai | Bros Companies"
        description="Bros Companies is a leading Digital Marketing Agency in Koyambedu, Chennai — offering social media marketing, branding, SEO, content strategy and digital campaigns for businesses across Tamil Nadu."
        path="/digital-marketing"
        keywords={[
          "Chennai Digital Marketing",
          "Digital Marketing Agency in Chennai",
          "Digital Marketing Agency in Koyambedu Chennai",
          "Social Media Marketing Chennai",
          "Digital Branding Agency Chennai",
          "SEO Services Chennai",
        ]}
      />
      {/* ── Hero Section ── */}
      <section className="page-hero relative h-[clamp(500px,75vh,800px)] flex items-center justify-center overflow-hidden">
        <div className="noise-overlay" />

        <video
          src={localBgVideo}
          autoPlay
          muted
          loop
          playsInline
          onCanPlay={() => setVideoLoaded(true)}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
            videoLoaded ? "opacity-50" : "opacity-0"
          }`}
        />

        {!videoLoaded && (
          <div className="absolute inset-0" style={DEFAULT_PALETTE_STYLE} />
        )}

        <div className="hero-overlay absolute inset-0 bg-gradient-to-b from-cinema-black/50 via-cinema-black/70 to-cinema-black" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 text-center">
          <div className="flex items-center justify-center gap-3 mb-5">
            <div className="gold-line" />
            <span className="section-label">Bros Digital Marketing</span>
            <div className="gold-line" />
          </div>

          <h1 className="section-title mb-4">Bros Digital Marketing</h1>

          <p className="text-cinema-muted max-w-2xl mx-auto">
            Elevating brands through strategic social media, compelling content,
            and data-driven performance marketing that delivers real results.
          </p>

          <button
            onClick={() =>
              document.getElementById("contact")?.scrollIntoView({ behavior: "smooth", block: "start" })
            }
            className="mt-8 inline-flex items-center gap-2 px-6 py-3 border border-cinema-gold text-cinema-gold font-mono text-sm uppercase tracking-cinematic hover:bg-cinema-gold hover:text-cinema-black transition-all duration-300"
          >
            Get in Touch <span>→</span>
          </button>
        </div>
      </section>

      {/* ── Services Overview ── */}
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
              { icon: <FiSmartphone aria-hidden="true" />, title: "Social Media", desc: "Strategic content calendars and community management across all major platforms." },
              { icon: <FiTarget aria-hidden="true" />, title: "Performance Ads", desc: "Data-driven paid campaigns on Meta, Google & YouTube that maximise ROI." },
              { icon: <FiEdit3 aria-hidden="true" />, title: "Content Creation", desc: "High-quality visuals, reels, and copy tailored to your brand voice." },
              { icon: <FiBarChart2 aria-hidden="true" />, title: "Analytics & SEO", desc: "In-depth reporting, insights and search optimisation to grow your reach." },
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

      {/* ── Portfolio / Gallery Section ── */}
      <section className="relative bg-cinema-black py-24 lg:py-36 overflow-hidden">
        <div className="noise-overlay" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="mb-16"
          >
            <motion.div variants={fadeUpVariant} className="flex items-center gap-3 mb-5">
              <div className="gold-line" />
              <span className="section-label">Portfolio</span>
            </motion.div>

            <motion.h2 variants={fadeUpVariant} className="section-title">
              Featured <em className="text-gradient-gold not-italic">Work</em>
            </motion.h2>

            <motion.p variants={fadeUpVariant} className="text-cinema-muted mt-4 max-w-xl">
              Click any card to discuss how we can craft a similar strategy for your brand.
            </motion.p>
          </motion.div>

          <ImageGrid images={featuredImages} />

          {/* ── Collaborations Section ── */}
          <div className="mt-24">
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              className="mb-16"
            >
              <motion.div variants={fadeUpVariant} className="flex items-center gap-3 mb-5">
                <div className="gold-line" />
                <span className="section-label">Collaborations</span>
              </motion.div>

              <motion.h2 variants={fadeUpVariant} className="section-title">
                Brand{" "}
                <em className="text-gradient-gold not-italic">Collaborations</em>
              </motion.h2>

              <motion.p variants={fadeUpVariant} className="text-cinema-muted mt-4 max-w-xl">
                Strategic partnerships, creative campaigns, and collaborative projects
                that helped brands reach wider audiences and create lasting impact.
              </motion.p>
            </motion.div>

            <ImageGrid images={collabImages} collaboration={true} />
          </div>
        </div>
      </section>

      {/* ── Contact ── */}
      <Contact />
    </div>
  );
}
