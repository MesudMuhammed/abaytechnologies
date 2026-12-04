import { Helmet } from "react-helmet-async";

const SITE_URL = "https://abaytechnologies.vercel.app";

interface SEOProps {
  title: string;
  description: string;
  path: string; // starts with "/"
  keywords?: string;
  image?: string;
  type?: "website" | "article";
  publishedTime?: string;
  jsonLd?: object | object[];
  noindex?: boolean;
}

/**
 * Per-route SEO tags: title, description, canonical, og/twitter, JSON-LD.
 * canonical + og:url self-reference the current route so crawlers attribute
 * each page correctly.
 */
export const SEO = ({
  title,
  description,
  path,
  keywords,
  image,
  type = "website",
  publishedTime,
  jsonLd,
  noindex = false,
}: SEOProps) => {
  const url = `${SITE_URL}${path}`;
  const schemas = jsonLd
    ? Array.isArray(jsonLd)
      ? jsonLd
      : [jsonLd]
    : [];

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      {keywords && <meta name="keywords" content={keywords} />}
      <link rel="canonical" href={url} />
      {noindex && <meta name="robots" content="noindex, nofollow" />}

      <meta property="og:type" content={type} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      {image && <meta property="og:image" content={image} />}
      {publishedTime && <meta property="article:published_time" content={publishedTime} />}

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      {image && <meta name="twitter:image" content={image} />}

      {schemas.map((schema, i) => (
        <script key={i} type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      ))}
    </Helmet>
  );
};

export default SEO;
