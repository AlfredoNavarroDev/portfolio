export function PersonJsonLd() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://portfolio.vercel.app";

  const data = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Alfredo Navarro Tejeda",
    jobTitle: "Backend / Full Stack Developer",
    url: siteUrl,
    email: "mailto:alfredont1088@gmail.com",
    sameAs: [
      "https://www.linkedin.com/in/alfredo-navarro-tejeda/",
      "https://github.com/AlfredoNavarroDev",
    ],
  };

  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
