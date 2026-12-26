import { companyInfo } from './companyInfo';
import { servicePages } from './servicePages';
import { blogPosts } from './blogPosts';

export const SITE_URL = 'https://www.aspiremediatechsolution.in';

const pages = {
  '/': {
    title: 'Digital Marketing Agency Near Lulu Mall, Lucknow | Aspire',
    description:
      'Digital marketing agency in Sushant Golf City, near Lulu Mall, Lucknow. SEO, Google and Meta Ads, websites from ₹8,000 and apps. Call +91 91940 35877.'
  },
  '/about': {
    title: 'About Aspire MediaTech Solutions, Lucknow',
    description:
      'Aspire MediaTech Solutions is a software and digital marketing company near Lulu Mall, Lucknow, founded by Rajdeep Singh, who has 10 years of experience.',
    name: 'About'
  },
  '/services': {
    title: 'Web, App & Digital Marketing Services in Lucknow',
    description:
      'Website and app development, e-commerce stores, Google and Meta Ads, video editing and graphic design in Lucknow, with prices and timelines for each service.',
    name: 'Services'
  },
  '/catalogue': {
    title: 'Website, App & Marketing Prices | Aspire MediaTech',
    description:
      'See prices for websites, mobile apps, online stores, SEO, Google and Meta Ads, reels and logo design. Build your own estimate online.',
    name: 'Catalogue'
  },
  '/portfolio': {
    title: 'Website & App Projects | Aspire MediaTech Lucknow',
    description:
      'Browse website, mobile app, e-commerce and marketing solutions by Aspire MediaTech Solutions for healthcare, retail, food, education and fitness.',
    name: 'Portfolio'
  },
  '/contact': {
    title: 'Contact Aspire MediaTech | Near Lulu Mall, Lucknow',
    description:
      'Call +91 91940 35877 or visit 203 A, Felix Square, Sushant Golf City, near Lulu Mall, Lucknow. Open Monday to Saturday, 9:30 AM to 7:30 PM.',
    name: 'Contact'
  }
};

for (const s of servicePages) {
  pages[`/services/${s.slug}`] = {
    title: s.title,
    description: s.description,
    name: s.navLabel,
    service: s
  };
}

pages['/privacy-policy'] = {
  title: 'Privacy Policy | Aspire MediaTech Solutions',
  description:
    'What information Aspire MediaTech Solutions collects on this website, how we use it, who handles it, and how to ask us to correct or delete it.',
  name: 'Privacy Policy'
};

pages['/blog'] = {
  title: 'Website & Marketing Guides | Aspire MediaTech Lucknow',
  description:
    'Guides for business owners in Lucknow on website budgets, SEO, Google Ads, online stores and video, from the team at Aspire MediaTech Solutions.',
  name: 'Blog'
};

for (const p of blogPosts) {
  pages[`/blog/${p.slug}`] = {
    title: p.seoTitle,
    description: p.description,
    name: p.title,
    post: p
  };
}

export const indexablePaths = Object.keys(pages);

export function getSeo(pathname) {
  const path = pathname.replace(/\/+$/, '') || '/';
  const page = pages[path];
  if (page) return { ...page, path, canonical: `${SITE_URL}${path}` };
  return {
    path,
    title: path === '/admin' ? 'Admin | Aspire MediaTech' : 'Page Not Found | Aspire MediaTech',
    description: '',
    noindex: true
  };
}

const BUSINESS_ID = `${SITE_URL}/#business`;

// aggregateRating is left out on purpose: Google does not allow a business to
// mark up its own rating on its own site.
const business = {
  '@type': 'ProfessionalService',
  '@id': BUSINESS_ID,
  name: companyInfo.name,
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/logo-512.png`,
  image: `${SITE_URL}/og-image.jpg`,
  telephone: companyInfo.phoneClean,
  email: companyInfo.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: '1st Floor, 203 A, Felix Square, Sushant Golf City, Ansal API, Near Lulu Mall',
    addressLocality: 'Lucknow',
    addressRegion: 'Uttar Pradesh',
    postalCode: companyInfo.pincode,
    addressCountry: 'IN'
  },
  geo: { '@type': 'GeoCoordinates', latitude: 26.7814331, longitude: 80.9871667 },
  founder: {
    '@type': 'Person',
    '@id': `${SITE_URL}/about#founder`,
    name: companyInfo.founder.name,
    jobTitle: companyInfo.founder.role,
    image: `${SITE_URL}${companyInfo.founder.photo}`,
    url: `${SITE_URL}/about`
  },
  sameAs: [companyInfo.social.instagram, companyInfo.social.facebook],
  hasMap: companyInfo.gmbSearchUrl,
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    opens: '09:30',
    closes: '19:30'
  },
  areaServed: [
    { '@type': 'City', name: 'Lucknow' },
    { '@type': 'Country', name: 'India' }
  ]
};

export function getJsonLd(pathname) {
  const seo = getSeo(pathname);
  if (seo.noindex) return null;
  const graph = [business];

  if (seo.path === '/') {
    graph.push({
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: companyInfo.name,
      publisher: { '@id': BUSINESS_ID }
    });
  } else {
    const trail = [{ name: 'Home', path: '/' }];
    if (seo.post) trail.push({ name: 'Blog', path: '/blog' });
    if (seo.service) trail.push({ name: 'Services', path: '/services' });
    trail.push({ name: seo.name, path: seo.path });
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: trail.map((t, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: t.name,
        item: `${SITE_URL}${t.path}`
      }))
    });
  }

  if (seo.service) {
    graph.push({
      '@type': 'Service',
      name: seo.service.h1,
      serviceType: seo.service.navLabel,
      description: seo.description,
      url: seo.canonical,
      provider: { '@id': BUSINESS_ID },
      areaServed: { '@type': 'City', name: 'Lucknow' }
    });
  }
  if (seo.post) {
    graph.push({
      '@type': 'BlogPosting',
      headline: seo.post.title,
      description: seo.description,
      datePublished: seo.post.date,
      dateModified: seo.post.updated || seo.post.date,
      image: `${SITE_URL}/og-image.jpg`,
      mainEntityOfPage: seo.canonical,
      author: { '@id': BUSINESS_ID },
      publisher: { '@id': BUSINESS_ID }
    });
  }
  return { '@context': 'https://schema.org', '@graph': graph };
}
