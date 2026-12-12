import { PRODUCTS } from '../data/products';
import {
  BRANCHES,
  FAQ_ITEMS,
  PAGE_LABELS,
  PAGE_PATHS,
  PageId,
  SITE_DOMAIN,
  STORE_EMAIL,
} from '../data/siteInfo';

export function buildPageJsonLd(page: PageId): object[] {
  const kundli = BRANCHES.find((b) => b.id === 'kundli')!;
  const delhi = BRANCHES.find((b) => b.id === 'delhi')!;

  const pyareSchema = {
    '@context': 'https://schema.org',
    '@type': 'HomeGoodsStore',
    '@id': `${SITE_DOMAIN}/#pyare-handicraft`,
    name: kundli.name,
    description:
      'Retail home furnishing showroom in Kundli, Sonipat offering bedsheets, blankets, mattresses, folding mattresses, pillows, towels, curtains, foot mats, carpets, table linen, and cushion covers. An initiative by the wholesalers of Chandni Chowk.',
    slogan: 'Shaping your home needs',
    url: `${SITE_DOMAIN}/`,
    image: `${SITE_DOMAIN}/images/shopfront-wide.webp`,
    email: STORE_EMAIL,
    telephone: kundli.schemaPhones[0],
    contactPoint: kundli.schemaPhones.map((tel) => ({
      '@type': 'ContactPoint',
      telephone: tel,
      contactType: 'sales',
    })),
    address: {
      '@type': 'PostalAddress',
      streetAddress: kundli.streetAddress,
      addressLocality: kundli.addressLocality,
      addressRegion: kundli.addressRegion,
      addressCountry: 'IN',
    },
    hasMap: kundli.directionsUrl,
    areaServed: ['Kundli', 'Sonipat', 'TDI City', 'Delhi NCR'],
  };

  const balajiSchema = {
    '@context': 'https://schema.org',
    '@type': 'HomeGoodsStore',
    '@id': `${SITE_DOMAIN}/#balaji-handlooms`,
    name: delhi.name,
    description:
      'Wholesale dealers in Bed Sheets, Blankets & Towel Sets in Krishna Bazar, Cloth Market, Chandni Chowk, Delhi-110006.',
    url: `${SITE_DOMAIN}/wholesale`,
    email: STORE_EMAIL,
    telephone: delhi.schemaPhones[0],
    founder: {
      '@type': 'Person',
      name: 'Rajeev Kochar',
    },
    contactPoint: delhi.schemaPhones.map((tel) => ({
      '@type': 'ContactPoint',
      telephone: tel,
      contactType: 'wholesale',
    })),
    address: {
      '@type': 'PostalAddress',
      streetAddress: delhi.streetAddress,
      addressLocality: delhi.addressLocality,
      postalCode: delhi.postalCode,
      addressRegion: delhi.addressRegion,
      addressCountry: 'IN',
    },
    hasMap: delhi.directionsUrl,
    areaServed: ['Delhi', 'Chandni Chowk'],
  };

  const breadcrumbItems =
    page === 'home'
      ? [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: `${SITE_DOMAIN}/`,
          },
        ]
      : [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: `${SITE_DOMAIN}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: PAGE_LABELS[page],
            item: `${SITE_DOMAIN}${PAGE_PATHS[page]}`,
          },
        ];

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbItems,
  };

  const schemas: object[] = [pyareSchema, balajiSchema, breadcrumbSchema];

  if (page === 'home') {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: FAQ_ITEMS.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    });
  }

  if (page === 'products' || page === 'home') {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Pyare Handicraft Home Furnishing Catalogue',
      itemListElement: PRODUCTS.map((product, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        item: {
          '@type': 'Product',
          name: product.name,
          description: product.description,
          category: product.category,
          image: `${SITE_DOMAIN}${product.image}`,
          material: product.material,
          size: product.size,
          brand: {
            '@type': 'Brand',
            name: 'Pyare Handicraft',
          },
        },
      })),
    });
  }

  return schemas;
}
