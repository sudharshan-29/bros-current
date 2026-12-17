import { Helmet } from "react-helmet-async";

// ─── Site-wide SEO constants ─────────────────────────────────────
export const SITE_URL = "https://broscompanies.com";
export const SITE_NAME = "Bros Companies";
const DEFAULT_IMAGE = `${SITE_URL}/og-image.jpg`;

// Core local-search keywords shared by every page.
const BASE_KEYWORDS = [
  "Bros Companies",
  "Bros Production",
  "Chennai Digital Marketing",
  "Digital Marketing Agency in Chennai",
  "Digital Marketing Agency in Koyambedu Chennai",
  "Short Film Agency in Chennai",
  "Short Film Production Company in Chennai",
  "Ad Film Production in Chennai",
  "Creative Agency in Chennai",
  "Koyambedu",
  "Chennai",
  "Tamil Nadu",
];

/**
 * Per-page SEO tags.
 *
 * IMPORTANT: index.html marks its default meta tags with data-rh="true" so
 * Helmet replaces them instead of duplicating them. Helmet removes any
 * data-rh tag that the current page doesn't render, so this component must
 * always output the FULL set of tags (title, description, keywords,
 * canonical, Open Graph and Twitter). Always use <SEO /> rather than a bare
 * <Helmet> on pages.
 */
export default function SEO({
  title,
  description,
  path = "/",
  keywords = [],
  image = DEFAULT_IMAGE,
  noindex = false,
}) {
  const url = `${SITE_URL}${path === "/" ? "" : path}`;
  const allKeywords = [...new Set([...keywords, ...BASE_KEYWORDS])].join(", ");

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={allKeywords} />
      <meta
        name="robots"
        content={noindex ? "noindex, follow" : "index, follow"}
      />
      <link rel="canonical" href={url} />

      {/* Open Graph */}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:locale" content="en_IN" />
      <meta property="og:image" content={image} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
    </Helmet>
  );
}
