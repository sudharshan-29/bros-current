import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import Contact from "../components/sections/Contact";
import { motion } from "framer-motion";
import { staggerContainer, fadeUpVariant } from "../hooks/useReveal";
import { sanityClient, urlFor, QUERIES } from "../lib/sanity";
import { FaPlay } from "react-icons/fa";
import SEO from "../components/SEO";
import VideoModal from "../components/ui/VideoModal";
import prodVideoHardcoded from "../assets/videos/bros_prod_landing_animation.mp4";
import ClothingPage from "./ClothingPage";
import shortFilm1 from "../assets/images/shortFilm1.jpg";
import shortFilm2 from "../assets/images/shortFilm2.jpg";
import shortFilm3 from "../assets/images/shortFilm3.jpg";
import poster1 from "../assets/images/production_page_poster_1.jpeg";
import poster3 from "../assets/images/production_page_poster_3.jpeg";
import poster4 from "../assets/images/production_page_poster_4.jpeg";
import poster5 from "../assets/images/lily_production_poster_2.jpg"
import poster6 from "../assets/images/lily_production_poster_3.webp"
import poster7 from "../assets/images/lily_production_poster_4.jpg"
import poster8 from "../assets/images/lily_production_poster_5.webp"

const TITLE_MAP = {
  "bros-production": "Bros Production",
  "bros-digital-marketing": "Bros Digital Marketing",
  "bros-clothings": "Bros Clothings",
  "bros-printos": "Bros Printos",
};

// Helper to build Sanity file URL
const getSanityFileUrl = (file) => {
  if (!file?.asset?._ref) return null;
  const ref = file.asset._ref;
  const [, , filename] = ref.split("-");
  return `https://cdn.sanity.io/files/${sanityClient.config().projectId}/${sanityClient.config().dataset}/${filename}`;
};

// Default production data with fallback thumbnails
const DEFAULT_PRODUCTIONS = [
  {
    _id: "p1",
    title: "Anbil Mudikiren | Short film | Chennai tales | Bros Production",
    category: "Short Film",
    description:
      "A Chennai Tales film exploring the fragility of love. Directed by Sujith Babu.",
    tags: ["Short Film", "Drama", "Tamil"],
    thumbnail: shortFilm1,
    link: "https://youtu.be/EkX4EDGtqc0?si=sfVXmGLujvAJqNHH",
  },
  {
    _id: "p2",
    title:
      "Lilly - A tale by Arun | A Lakshith Anand Film | Esemor Productions | Chennai Tales",
    category: "Short Film",
    description:
      " A touching short film about love, loss, and remembrance. Lilly explores how memories keep our loved ones alive long after they are gone.",
    tags: ["Commercial"],
    thumbnail: shortFilm2,
    link: "https://youtu.be/FGtf4mCjJt8?si=UITF5chi16CtMXk_",
  },
  {
    _id: "p3",
    title:
      "Vidai Peravaa | Short Film | Akash | Krisha | Aarit Bala | Lakshith | Esemor Productions",
    category: "Short Film",
    description:
      "A heartwarming short film that captures the essence of love, companionship, and the beauty of everyday moments shared between Ram and Janani.",
    tags: ["YouTube", "Campaign"],
    thumbnail: shortFilm3,
    link: "https://youtu.be/H8B30f-jH4Y?si=4yiQujVeoUfmZDIc",
  },
];

const PRODUCTION_POSTERS = [
  {
    id: "poster-2",
    image: poster3,
    title: "Production Poster 02",
  },
  {
    id: "poster-3",
    image: poster4,
    title: "Production Poster 03",
  },
  {
    id: "poster-4",
    image: poster5,
    title: "Production Poster 04",
  },
  {
    id: "poster-5",
    image: poster6,
    title: "Production Poster 05",
  },
  {
    id: "poster-6",
    image: poster7,
    title: "Production Poster 06",
  },
  {
    id: "poster-7",
    image: poster8,
    title: "Production Poster 07",
  },
  {
    id: "poster-8",
    image: shortFilm2,
    title: "Production Poster 08",
  },
  {
    id: "poster-9",
    image: shortFilm3,
    title: "Production Poster 09",
  },
  {
    id: "poster-1",
    image: poster1,
    title: "Production Poster 01",
  },
];

const CATEGORY_COLORS = {
  "Short Film": "text-red-400 border-red-400/30",
  "Ad Film": "text-blue-400 border-blue-400/30",
};

export default function ServicePage({ customSlug }) {
  const { slug: paramSlug } = useParams();
  const slug = customSlug || paramSlug;

  // Special-case: delegate bros-clothings to the ClothingPage component
  if (slug === "bros-clothings") {
    return <ClothingPage />;
  }

  const title = TITLE_MAP[slug] || "Our Service";
  const [videoUrl, setVideoUrl] = useState(null);
  const [productions, setProductions] = useState(
    slug === "bros-production" ? DEFAULT_PRODUCTIONS : [],
  );
  const [posters, setPosters] = useState(PRODUCTION_POSTERS);
  const [activeVideo, setActiveVideo] = useState(null);

  // Fetch video background + productions + posters for Bros Production page
  useEffect(() => {
    if (slug === "bros-production") {
      // Video background
      sanityClient
        .fetch(`*[_type == "production" && backgroundVideo != null][0]{ backgroundVideo }`)
        .then((data) => {
          const sanityUrl = getSanityFileUrl(data?.backgroundVideo);
          setVideoUrl(sanityUrl || prodVideoHardcoded);
        })
        .catch(() => setVideoUrl(prodVideoHardcoded));

      // Productions grid
      sanityClient
        .fetch(
          `*[_type == "production"] | order(publishedAt desc){
            _id,
            title,
            category,
            description,
            thumbnail,
            videoUrl,
            tags
          }`,
        )
        .then((data) => {
          const mapped = data.map((item) => ({
            ...item,
            thumbnail: item.thumbnail ? urlFor(item.thumbnail).url() : null,
            link: item.videoUrl,
          }));
          setProductions(mapped.length > 0 ? mapped : DEFAULT_PRODUCTIONS);
        })
        .catch(() => setProductions(DEFAULT_PRODUCTIONS));

      // Production posters
      sanityClient
        .fetch(QUERIES.productionPosters)
        .then((res) => {
          if (!Array.isArray(res?.posters) || res.posters.length === 0) return;
          const mapped = res.posters
            .map((img, i) => {
              let imageUrl = null;
              if (img?.asset?._ref) {
                try { imageUrl = urlFor(img).url(); } catch { imageUrl = null; }
              } else if (img?.asset?.url) {
                imageUrl = img.asset.url;
              }
              return imageUrl ? { id: `sanity-poster-${i}`, image: imageUrl, title: `Poster ${i + 1}` } : null;
            })
            .filter(Boolean);
          if (mapped.length > 0) setPosters(mapped);
        })
        .catch(() => { /* silently use PRODUCTION_POSTERS fallback */ });
    }
  }, [slug]);

  return (
    <main>
      {slug === "bros-production" ? (
        <SEO
          title="Short Film & Ad Film Production Company in Chennai | Bros Production"
          description="Bros Production is a Short Film Agency in Chennai (Koyambedu) creating short films, ad films, brand videos, product shoots and social media content — from concept to final delivery."
          path="/production"
          keywords={[
            "Short Film Agency in Chennai",
            "Short Film Production Company in Chennai",
            "Ad Film Makers in Chennai",
            "Video Production Company in Chennai",
            "Brand Video Production Chennai",
            "Tamil Short Films",
          ]}
        />
      ) : (
        <SEO
          title={`${title} | Bros Companies`}
          description={`A focused showcase of our work in ${title}. Bros Companies — creative agency in Koyambedu, Chennai.`}
          path={`/services/${slug}`}
        />
      )}
      {/* Hero Section with Video Background - Full Screen */}
      {slug === "bros-production" ? (
        <>
          <section className="page-hero relative h-[clamp(500px,75vh,800px)] flex items-center justify-center overflow-hidden">
            <div className="noise-overlay" />

            {/* Video Background */}
            {videoUrl && (
              <video
                src={videoUrl}
                autoPlay
                muted
                loop
                playsInline
                className="absolute inset-0 w-full h-full object-cover opacity-40 "
              />
            )}

            {/* Overlay */}
            <div className="hero-overlay absolute inset-0 bg-gradient-to-b from-cinema-black/50 via-cinema-black/70 to-cinema-black" />

            {/* Content */}
            <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 text-center">
              <motion.div
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
                className="mb-16"
              >
                <motion.div
                  variants={fadeUpVariant}
                  className="flex items-center justify-center gap-3 mb-5"
                >
                  <div className="gold-line" />
                  <span className="section-label">{title}</span>
                  <div className="gold-line" />
                </motion.div>
                <motion.h2
                  variants={fadeUpVariant}
                  className="section-title mb-4"
                >
                  {title}
                </motion.h2>
                <motion.p
                  variants={fadeUpVariant}
                  className="text-cinema-muted text-base leading-relaxed max-w-2xl mx-auto"
                >
                  Our cinematic work in production. Explore selected projects
                  and reach out to collaborate.
                </motion.p>
              </motion.div>
            </div>
          </section>

          {/* Productions Grid Section */}
          <section className="relative bg-cinema-black py-24 lg:py-36 overflow-hidden">
            <div className="noise-overlay" />
            <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">
              {/* Section Header */}
              <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-80px" }}
                className="mb-16"
              >
                <motion.div
                  variants={fadeUpVariant}
                  className="flex items-center gap-3 mb-5"
                >
                  <div className="gold-line" />
                  <span className="section-label">Our Work</span>
                </motion.div>
                <motion.h3 variants={fadeUpVariant} className="section-title">
                  Featured{" "}
                  <em className="text-gradient-gold not-italic">Productions</em>
                </motion.h3>
              </motion.div>

              {/* Productions Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {productions.map((item, i) => (
                  <ProductionCard
                    key={item._id}
                    item={item}
                    index={i}
                    onSelect={() => setActiveVideo(item)}
                  />
                ))}
              </div>

              {/* Video Modal Player */}
              <VideoModal
                item={activeVideo}
                onClose={() => setActiveVideo(null)}
              />

              {/* Production Posters */}
              <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="mt-24"
              >
                <motion.div
                  variants={fadeUpVariant}
                  className="flex items-center gap-3 mb-5"
                >
                  <div className="gold-line" />
                  <span className="section-label">Posters</span>
                </motion.div>

                <motion.h3
                  variants={fadeUpVariant}
                  className="section-title mb-10"
                >
                  Production{" "}
                  <em className="text-gradient-gold not-italic">Posters</em>
                </motion.h3>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {posters.map((poster, index) => (
                    <PosterCard key={poster.id} poster={poster} index={index} />
                  ))}
                </div>
              </motion.div>
            </div>
          </section>
        </>
      ) : (
        <section className="relative bg-cinema-black py-24 lg:py-36 overflow-hidden">
          <div className="noise-overlay" />
          <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              className="mb-16 text-center"
            >
              <motion.div
                variants={fadeUpVariant}
                className="flex items-center justify-center gap-3 mb-5"
              >
                <div className="gold-line" />
                <span className="section-label">{title}</span>
                <div className="gold-line" />
              </motion.div>
              <motion.h2
                variants={fadeUpVariant}
                className="section-title mb-4"
              >
                {title}
              </motion.h2>
              <motion.p
                variants={fadeUpVariant}
                className="text-cinema-muted text-base leading-relaxed max-w-xl mx-auto"
              >
                A focused showcase of our work in {title}. Explore selected
                projects and reach out to collaborate.
              </motion.p>
            </motion.div>

            {/* Placeholder for works - keep simple per brief */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-cinema-card border border-cinema-border p-6">
                Work 1
              </div>
              <div className="bg-cinema-card border border-cinema-border p-6">
                Work 2
              </div>
              <div className="bg-cinema-card border border-cinema-border p-6">
                Work 3
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Reuse existing Contact section */}
      <Contact />
    </main>
  );
}

// Production Card Component
function ProductionCard({ item, index, onSelect }) {
  return (
    <motion.div
      onClick={onSelect}
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="group relative bg-cinema-card border border-cinema-border hover:border-cinema-gold/40 transition-all duration-400 overflow-hidden cursor-pointer block"
    >
      {/* Thumbnail */}
      <div className="aspect-video bg-cinema-dark flex items-center justify-center relative overflow-hidden">
        {item.thumbnail ? (
          <img
            src={item.thumbnail}
            alt={item.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-cinema-card to-cinema-dark">
            <div className="text-center">
              <FaPlay className="text-cinema-gold/30 text-2xl mb-2 mx-auto group-hover:text-cinema-gold/60 transition-colors duration-300" />
              <p className="font-mono text-xs text-cinema-muted tracking-cinematic">
                ADD THUMBNAIL
              </p>
            </div>
          </div>
        )}
        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-cinema-gold/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <div className="w-10 h-10 rounded-full border border-cinema-gold flex items-center justify-center">
            <FaPlay size={12} className="text-cinema-gold" />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex items-center gap-2 mb-2">
          <span
            className={`font-mono text-xs tracking-cinematic uppercase border px-2 py-0.5 ${CATEGORY_COLORS[item.category] || "text-cinema-gold border-cinema-gold/30"}`}
          >
            {item.category}
          </span>
        </div>
        <h3 className="font-display text-lg text-cinema-cream font-light mb-2 group-hover:text-cinema-gold transition-colors duration-300">
          {item.title}
        </h3>
        <p className="text-cinema-muted text-sm leading-relaxed line-clamp-2">
          {item.description}
        </p>

        {/* Tags */}
        {item.tags && (
          <div className="flex flex-wrap gap-1 mt-3">
            {item.tags.map((tag) => (
              <span
                key={tag}
                className="font-mono text-xs text-cinema-muted px-2 py-0.5 bg-cinema-dark"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Bottom Gold Line Reveal */}
      <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-cinema-gold group-hover:w-full transition-all duration-500" />
    </motion.div>
  );
}

function PosterCard({ poster, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="group relative overflow-hidden border border-cinema-border hover:border-cinema-gold/40 transition-all duration-500 bg-cinema-card"
    >
      <div className="overflow-hidden">
        <img
          src={poster.image}
          // alt={poster.title}
          className="w-full h-[500px] object-cover group-hover:scale-105 transition-transform duration-700"
        />
      </div>

      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80" />

      <div className="absolute bottom-5 left-5">
        <h4 className="font-display text-xl text-cinema-cream group-hover:text-cinema-gold transition-colors duration-300">
          {/* {poster.title} */}
        </h4>
      </div>

      <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-cinema-gold group-hover:w-full transition-all duration-500" />
    </motion.div>
  );
}
