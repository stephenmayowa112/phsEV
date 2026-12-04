export const SITE_URL = process.env.APP_URL || 'https://phsenergy.ng';

export function getOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'PHS Energy',
    description:
      'Official distributor of Blaupunkt EV chargers and portable power stations in Nigeria.',
    url: SITE_URL,
    logo: `${SITE_URL}/logo.svg`,
    image: `${SITE_URL}/og-image.png`,
    parentOrganization: {
      '@type': 'Organization',
      name: 'PHS (Pro Hands Supplies)',
    },
    areaServed: {
      '@type': 'Country',
      name: 'Nigeria',
    },
    brand: {
      '@type': 'Brand',
      name: 'Blaupunkt',
    },
  };
}

export function getWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'PHS Energy — Official Blaupunkt EV Distributor in Nigeria',
    url: SITE_URL,
  };
}

export function getLocalBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'PHS Energy — Blaupunkt EV Chargers Nigeria',
    description:
      'Official Nigerian distributor of Blaupunkt AC home wallboxes, commercial DC fast chargers, portable EV chargers, and JuiceBox LiFePO4 portable power stations.',
    url: SITE_URL,
    telephone: '+234 814 798 2690',
    email: 'decompresshub@gmail.com',
    areaServed: ['Lagos', 'Abuja', 'Port Harcourt', 'Ibadan', 'Nigeria'],
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Victoria Island',
      addressLocality: 'Lagos',
      addressCountry: 'NG',
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '08:00',
        closes: '18:00',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Saturday'],
        opens: '09:00',
        closes: '15:00',
      },
    ],
  };
}

export function getBreadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

export function getFAQSchema(items: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

export function getProductSchema(product: {
  name: string;
  model: string;
  description: string;
  image: string;
  path: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    model: product.model,
    description: product.description,
    image: `${SITE_URL}${product.image}`,
    brand: {
      '@type': 'Brand',
      name: 'Blaupunkt',
    },
    offers: {
      '@type': 'Offer',
      priceCurrency: 'NGN',
      availability: 'https://schema.org/InStock',
      url: `${SITE_URL}${product.path}`,
      seller: {
        '@type': 'Organization',
        name: 'PHS Energy',
      },
    },
  };
}

export function getArticleSchema(article: {
  title: string;
  description: string;
  slug: string;
  updatedAtIso: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.description,
    datePublished: article.updatedAtIso,
    dateModified: article.updatedAtIso,
    author: {
      '@type': 'Organization',
      name: 'PHS Energy Technical Team',
    },
    publisher: {
      '@type': 'Organization',
      name: 'PHS Energy',
    },
    mainEntityOfPage: `${SITE_URL}/ev-guide/${article.slug}`,
  };
}

export function getServiceSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: 'EV Charger Site Survey, Installation and Commissioning',
    provider: {
      '@type': 'Organization',
      name: 'PHS Energy',
    },
    areaServed: [
      { '@type': 'City', name: 'Lagos' },
      { '@type': 'City', name: 'Abuja' },
      { '@type': 'City', name: 'Port Harcourt' },
      { '@type': 'City', name: 'Ibadan' },
    ],
    description:
      'Certified electrical assessment, load calculation, wallbox and DC fast charger installation, and after-sales technical support across Nigeria.',
  };
}
