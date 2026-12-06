import { parseHTML } from "linkedom";

const site = "https://reimage-demo.github.io/ollennu-associates/";
const firmName = "Ollennu & Associates, LLC";
const firmId = site + "#firm";
const attorneyId = site + "about.html#jeremiah";
const normalize = (text) => text.replace(/\s+/g, " ").trim();
const escapeHTML = (text) =>
  String(text)
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");

export function addPageMetadata(html, file) {
  const { document } = parseHTML(html);
  const url = document.querySelector('[rel="canonical"]').getAttribute("href");
  const title = normalize(document.title);
  const description = document.querySelector(
    'meta[name="description"]',
  ).content;
  const home = file === "index.html";
  const guide = document.querySelector(".topic-guide");
  const image = file === "about.html" ? "jeremiah.png" : "columns.jpg";
  const imageAlt =
    file === "about.html"
      ? "Portrait of Attorney Jeremiah N. Ollennu"
      : "Stone columns viewed from below";
  const pageType =
    {
      "faq.html": "FAQPage",
      "about.html": "AboutPage",
      "contact.html": "ContactPage",
      "services.html": "CollectionPage",
    }[file] || "WebPage";
  const page = {
    "@type": pageType,
    "@id": url + "#page",
    url,
    name: title,
    description,
    isPartOf: { "@id": site + "#website" },
    about: { "@id": firmId },
  };
  const graph = [
    {
      "@type": "WebSite",
      "@id": site + "#website",
      url: site,
      name: firmName,
      publisher: { "@id": firmId },
    },
    {
      "@type": "LegalService",
      "@id": firmId,
      name: firmName,
      url: "https://ollennuandassociates.com/",
      telephone: "+18602182122",
      logo: site + "assets/logo.png",
      address: {
        "@type": "PostalAddress",
        streetAddress: "262 Marlborough Street, Suite 101",
        addressLocality: "Portland",
        addressRegion: "CT",
        postalCode: "06480",
        addressCountry: "US",
      },
      areaServed: { "@type": "State", name: "Connecticut" },
    },
    page,
  ];
  if (file === "about.html") {
    graph.push({
      "@type": "Person",
      "@id": attorneyId,
      name: "Jeremiah N. Ollennu",
      jobTitle: "Attorney",
      image: site + "assets/jeremiah.png",
      worksFor: { "@id": firmId },
    });
    page.mainEntity = { "@id": attorneyId };
  }
  if (guide) {
    const serviceId = url + "#service";
    graph.push({
      "@type": "Service",
      "@id": serviceId,
      name: normalize(document.querySelector("h1").textContent),
      description,
      provider: { "@id": firmId },
      url,
    });
    page.mainEntity = { "@id": serviceId };
  }
  if (pageType === "FAQPage") {
    page.mainEntity = [...document.querySelectorAll("main details")].map(
      (el) => ({
        "@type": "Question",
        name: normalize(el.querySelector("summary").textContent),
        acceptedAnswer: {
          "@type": "Answer",
          text: normalize(el.querySelector("p").textContent),
        },
      }),
    );
  }
  if (!home) {
    const trail = [["Home", site]];
    if (guide) trail.push(["Practice areas", site + "services.html"]);
    trail.push([normalize(document.querySelector("main h1").textContent), url]);
    page.breadcrumb = { "@id": url + "#breadcrumbs" };
    graph.push({
      "@type": "BreadcrumbList",
      "@id": url + "#breadcrumbs",
      itemListElement: trail.map(([name, item], i) => ({
        "@type": "ListItem",
        position: i + 1,
        name,
        item,
      })),
    });
  }
  const tags = {
    "og:locale": "en_US",
    "og:type": "website",
    "og:site_name": firmName,
    "og:title": title,
    "og:description": description,
    "og:url": url,
    "og:image": site + "assets/" + image,
    "og:image:alt": imageAlt,
    "twitter:card": "summary_large_image",
    "twitter:title": title,
    "twitter:description": description,
    "twitter:image": site + "assets/" + image,
    "twitter:image:alt": imageAlt,
  };
  const markup = Object.entries(tags)
    .map(
      ([key, value]) =>
        "<meta " +
        (key.startsWith("og:") ? "property" : "name") +
        '="' +
        key +
        '" content="' +
        escapeHTML(value) +
        '">',
    )
    .join("\n");
  const json = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": graph,
  }).replaceAll("<", "\\u003c");
  return html.replace(
    "</head>",
    () =>
      markup +
      '\n<script type="application/ld+json">' +
      json +
      "</script>\n</head>",
  );
}

export function renderReviews(reviews) {
  return [...reviews]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 5)
    .map((r, i) => {
      const date = new Intl.DateTimeFormat("en-US", {
        dateStyle: "long",
        timeZone: "UTC",
      }).format(new Date(r.date + "T00:00:00Z"));
      const rating = r.rating;
      return (
        '<article class="slide"' +
        (i ? " hidden" : "") +
        '>\n<div class="stars" aria-label="' +
        rating +
        ' out of 5 stars">' +
        "★".repeat(rating) +
        "☆".repeat(5 - rating) +
        "</div>\n<blockquote>“" +
        escapeHTML(r.quote) +
        '”</blockquote>\n<a href="' +
        escapeHTML(r.url) +
        '">' +
        escapeHTML(r.author) +
        ' · Google review</a> · <time datetime="' +
        r.date +
        '">' +
        date +
        "</time>\n</article>"
      );
    })
    .join("\n");
}
