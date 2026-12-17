import { useEffect, useState, lazy, Suspense } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import ScrollToTop from "./components/ScrollToTop";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Marketing from "./components/sections/Marketing";
import Production from "./components/sections/Production";
import Team from "./components/sections/Team";
import FAQ from "./components/sections/FAQ";
import Contact from "./components/sections/Contact";
import OtherServices from "./components/sections/OtherServices";
import SEO from "./components/SEO";
import Intro from "./components/Intro";
import MotionRoot from "./components/fx/MotionRoot";
import FloatingWhatsApp from "./components/ui/FloatingWhatsApp";
import { sanityClient, QUERIES, urlFor } from "./lib/sanity";
import { dummyData } from "./lib/dummyData";

// ── Lazy-loaded subpages (route-level code splitting) ─────────────
const ServicePage = lazy(() => import("./pages/ServicePage"));
const ClothingPage = lazy(() => import("./pages/ClothingPage"));
const PrintoraPage = lazy(() => import("./pages/PrintoraPage"));
const DigitalMarketing = lazy(() => import("./pages/DigitalMarketing"));
const CareersPage = lazy(() => import("./pages/CareersPage"));
const NotFound = lazy(() => import("./pages/NotFound"));


// ─── Image URL helpers ───────────────────────────────────────────
const buildImageUrl = (source) => (source ? urlFor(source).url() : null);

const mapHero = (hero) =>
  hero
    ? {
      line1: hero.line1 || null,
      line2: hero.line2 || null,
      tagline: hero.tagline || null,
    }
    : null;

const mapAbout = (about) =>
  about
    ? {
      ...about,
      founderImage: about.founderImage
        ? buildImageUrl(about.founderImage)
        : null,
    }
    : null;

const mapProduction = (item) =>
  item
    ? {
      ...item,
      // Sanity stores it as `videoUrl`; component uses `link`
      link: item.videoUrl || item.link || null,
      thumbnail: item.thumbnail ? buildImageUrl(item.thumbnail) : null,
    }
    : item;

const mapTeamMember = (member) =>
  member
    ? {
      ...member,
      photo: member.photo ? buildImageUrl(member.photo) : null,
    }
    : member;

const mapOtherService = (svc) =>
  svc
    ? {
      ...svc,
      logo: svc.logo ? buildImageUrl(svc.logo) : null,
    }
    : svc;

const mapMarketingShowcase = (item) =>
  item
    ? {
      ...item,
      image: item.image ? buildImageUrl(item.image) : null,
      // `src` alias so Marketing.jsx displayImages can use either key
      src: item.image ? buildImageUrl(item.image) : null,
    }
    : item;

// Flatten result stats from all marketing showcases
const flattenMarketingResults = (showcases) => {
  if (!Array.isArray(showcases)) return [];
  const results = showcases.flatMap((s) => s?.results || []);
  return results.length > 0 ? results : null;
};

// ─── Home page ───────────────────────────────────────────────────
function Home({ content }) {
  const {
    hero,
    about,
    faqs,
    team,
    otherServices,
    productions,
    marketingShowcases,
    marketingResults,
    testimonials,
  } = content;

  return (
    <main>
      <SEO
        title="Bros Companies | Digital Marketing Agency & Short Film Production in Chennai"
        description="Bros Companies is a Digital Marketing Agency and Short Film Production company in Koyambedu, Chennai. We offer digital marketing, ad films, short films, custom clothing and printing services to help brands grow."
        path="/"
        keywords={[
          "Social Media Marketing Chennai",
          "Bros Digital Marketing",
          "Bros Clothing",
          "Bros Printora",
          "custom printing Chennai",
        ]}
      />
      <Hero data={hero} />
      <About data={about} />
      <OtherServices otherServices={otherServices} />
      <Marketing
        marketingShowcases={marketingShowcases}
        results={marketingResults}
        testimonials={testimonials}
      />
      <Production productions={productions} />
      <Team team={team} />
      <FAQ faqs={faqs} />
      <Contact />
    </main>
  );
}

// ─── App ─────────────────────────────────────────────────────────
export default function App() {
  const [content, setContent] = useState(dummyData);
  const { pathname } = useLocation();
  const [firstPath] = useState(pathname);

  useEffect(() => {
    async function loadSanity() {
      const [
        heroRes,
        aboutRes,
        faqsRes,
        teamRes,
        otherServicesRes,
        productionsRes,
        marketingRes,
        testimonialsRes,
      ] = await Promise.allSettled([
        sanityClient.fetch(QUERIES.hero),
        sanityClient.fetch(QUERIES.about),
        sanityClient.fetch(QUERIES.faqs),
        sanityClient.fetch(QUERIES.team),
        sanityClient.fetch(QUERIES.otherServices),
        sanityClient.fetch(QUERIES.homeProductions),
        sanityClient.fetch(QUERIES.homeMarketingShowcases),
        sanityClient.fetch(QUERIES.testimonials),
      ]);

      // ── Hero ──────────────────────────────────────────────────
      const hero =
        heroRes.status === "fulfilled" && heroRes.value
          ? mapHero(heroRes.value)
          : null;

      // ── About ─────────────────────────────────────────────────
      const about =
        aboutRes.status === "fulfilled" && aboutRes.value
          ? mapAbout(aboutRes.value)
          : null;

      // ── FAQs ──────────────────────────────────────────────────
      const faqs =
        faqsRes.status === "fulfilled" &&
          Array.isArray(faqsRes.value) &&
          faqsRes.value.length
          ? faqsRes.value
          : null;

      // ── Team ──────────────────────────────────────────────────
      const team =
        teamRes.status === "fulfilled" &&
          Array.isArray(teamRes.value) &&
          teamRes.value.length
          ? teamRes.value.map(mapTeamMember)
          : null;

      // ── Other Services ────────────────────────────────────────
      const otherServices =
        otherServicesRes.status === "fulfilled" &&
          Array.isArray(otherServicesRes.value) &&
          otherServicesRes.value.length
          ? otherServicesRes.value.map(mapOtherService)
          : null;

      // ── Productions ───────────────────────────────────────────
      const productions =
        productionsRes.status === "fulfilled" &&
          Array.isArray(productionsRes.value) &&
          productionsRes.value.length
          ? productionsRes.value.map(mapProduction)
          : null;

      // ── Marketing Showcases ───────────────────────────────────
      const marketingShowcases =
        marketingRes.status === "fulfilled" &&
          Array.isArray(marketingRes.value) &&
          marketingRes.value.length
          ? marketingRes.value.map(mapMarketingShowcase)
          : null;

      // ── Marketing Result Stats (flattened from showcases) ─────
      const marketingResults = marketingShowcases
        ? flattenMarketingResults(marketingShowcases)
        : null;

      // ── Testimonials ──────────────────────────────────────────
      const testimonials =
        testimonialsRes.status === "fulfilled" &&
          Array.isArray(testimonialsRes.value) &&
          testimonialsRes.value.length
          ? testimonialsRes.value
          : null;

      setContent({
        hero: hero ?? dummyData.hero,
        about: about ?? dummyData.about,
        faqs: faqs ?? dummyData.faqs,
        team: team ?? dummyData.team,
        otherServices: otherServices ?? dummyData.otherServices,
        productions: productions ?? dummyData.productions,
        marketingShowcases: marketingShowcases ?? dummyData.marketingShowcases,
        marketingResults: marketingResults ?? dummyData.marketingResults,
        testimonials: testimonials ?? dummyData.testimonials,
      });
    }

    loadSanity().catch((error) => {
      console.warn("[Sanity] fetch failed — using fallback data:", error);
    });
  }, []);

  return (
    <div className="relative grain">
      <Intro />
      <MotionRoot />
      <ScrollToTop />
      <Navbar />

      {pathname !== firstPath && <div key={pathname} className="route-wipe" aria-hidden="true" />}

      <div id="page">
      <Suspense
        fallback={
          <div className="min-h-screen bg-cinema-black grid place-items-center px-6">
            <p className="font-mono text-xs uppercase tracking-cinematic text-cinema-muted animate-pulse" role="status" aria-live="polite">
              Loading website, please wait...
            </p>
          </div>
        }
      >
        <Routes>
          <Route path="/" element={<Home content={content} />} />
          <Route path="/production" element={<ServicePage customSlug="bros-production" />} />
          <Route path="/printora" element={<PrintoraPage />} />
          <Route path="/clothing" element={<ClothingPage />} />
          <Route path="/digital-marketing" element={<DigitalMarketing />} />
          <Route path="/careers" element={<CareersPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>

      </div>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
