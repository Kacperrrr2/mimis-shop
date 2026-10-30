import { Helmet } from "react-helmet-async";

const SITE_NAME = "MIMI Print Studio";
const SITE_URL = (import.meta.env.VITE_SITE_URL || window.location.origin).replace(/\/+$/, "");
const DEFAULT_IMAGE = "https://res.cloudinary.com/bsnpisbh/image/upload/f_auto,q_auto/mimi-shop/site/hero-img";
const DEFAULT_DESCRIPTION =
  "Personalized magnets, tote bags and creative kits for meaningful moments and memorable brands. Custom printing in Poland.";

type Props = {
  title?: string;
  description?: string;
  image?: string;
  url?: string;
  type?: "website" | "product";
  noIndex?: boolean;
};

export default function SEO({
  title,
  description = DEFAULT_DESCRIPTION,
  image = DEFAULT_IMAGE,
  url,
  type = "website",
  noIndex = false,
}: Props) {
  const fullTitle = title ? `${title} | ${SITE_NAME}` : `${SITE_NAME} — Personalized Gifts`;
  const fullUrl = url ? `${SITE_URL}${url}` : SITE_URL;

  return (
    <Helmet>
      {/* Primary */}
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      {noIndex && <meta name="robots" content="noindex,nofollow" />}
      <link rel="canonical" href={fullUrl} />

      {/* Open Graph (Facebook, LinkedIn, WhatsApp previews) */}
      <meta property="og:type" content={type} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:url" content={fullUrl} />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:locale" content="pl_PL" />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
    </Helmet>
  );
}
