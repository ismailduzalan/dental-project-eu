import {
  CLINIC_GEO,
  CLINIC_MAPS_URL,
  CLINIC_NAME,
  CLINIC_OPENING_HOURS,
  CLINIC_POSTAL_ADDRESS,
  CLINIC_SHORT_NAME,
  getSiteUrl,
} from '@/lib/clinic-info';
import { PATIENT_REVIEWS } from '@/lib/reviews';
import { FAQ_ITEMS } from '@/lib/faqs';
import type { DentalService } from '@/lib/services';
import { SITE_DESCRIPTION } from '@/lib/site-metadata';
import {
  CLINIC_PHONE_DISPLAY,
  INSTAGRAM_LINK,
  WHATSAPP_PHONE_NUMBER,
} from '@/lib/whatsapp';

const DENTIST_ID_SUFFIX = '#dentist';
const WEBSITE_ID_SUFFIX = '#website';

function getDentistNode(siteUrl: string) {
  return {
    '@type': 'Dentist',
    '@id': `${siteUrl}${DENTIST_ID_SUFFIX}`,
    name: CLINIC_NAME,
    alternateName: CLINIC_SHORT_NAME,
    url: siteUrl,
    image: `${siteUrl}/opengraph-image`,
    logo: `${siteUrl}/YAZISIZ_LOGO.png`,
    telephone: CLINIC_PHONE_DISPLAY,
    description: SITE_DESCRIPTION,
    address: {
      '@type': 'PostalAddress',
      ...CLINIC_POSTAL_ADDRESS,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: CLINIC_GEO.latitude,
      longitude: CLINIC_GEO.longitude,
    },
    hasMap: CLINIC_MAPS_URL,
    openingHoursSpecification: CLINIC_OPENING_HOURS.map((hours) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: [...hours.dayOfWeek],
      opens: hours.opens,
      closes: hours.closes,
    })),
    sameAs: [INSTAGRAM_LINK, `https://wa.me/${WHATSAPP_PHONE_NUMBER}`],
    priceRange: '€€',
    currenciesAccepted: 'EUR',
    paymentAccepted: 'Cash, Credit Card',
    areaServed: [
      { '@type': 'City', name: 'Istanbul' },
      { '@type': 'Country', name: 'Turkey' },
      { '@type': 'AdministrativeArea', name: 'Europe' },
    ],
    medicalSpecialty: 'Dentistry',
    availableService: [
      'Dental Implants',
      'Zirconium Crowns',
      'Porcelain Crowns',
      'Laminate Crowns',
      'Dental Fillings',
      'Root Canal Treatment',
      'Teeth Whitening',
      'Complete Dentures',
    ],
  };
}

function getWebsiteNode(siteUrl: string) {
  return {
    '@type': 'WebSite',
    '@id': `${siteUrl}${WEBSITE_ID_SUFFIX}`,
    url: siteUrl,
    name: CLINIC_NAME,
    description: SITE_DESCRIPTION,
    inLanguage: 'en',
    publisher: { '@id': `${siteUrl}${DENTIST_ID_SUFFIX}` },
  };
}

function getReviewNodes(siteUrl: string) {
  const dentistRef = { '@id': `${siteUrl}${DENTIST_ID_SUFFIX}` };

  return PATIENT_REVIEWS.map((review, index) => ({
    '@type': 'Review',
    '@id': `${siteUrl}/#review-${index + 1}`,
    author: {
      '@type': 'Person',
      name: review.name,
    },
    reviewRating: {
      '@type': 'Rating',
      ratingValue: review.rating,
      bestRating: 5,
      worstRating: 1,
    },
    reviewBody: review.comment,
    itemReviewed: dentistRef,
  }));
}

function getFaqNode(siteUrl: string) {
  return {
    '@type': 'FAQPage',
    '@id': `${siteUrl}/#faq`,
    mainEntity: FAQ_ITEMS.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

export function getSiteJsonLd() {
  const siteUrl = getSiteUrl();

  return {
    '@context': 'https://schema.org',
    '@graph': [
      getDentistNode(siteUrl),
      getWebsiteNode(siteUrl),
      getFaqNode(siteUrl),
      ...getReviewNodes(siteUrl),
    ],
  };
}

export function getServiceProcedureJsonLd(service: DentalService) {
  const siteUrl = getSiteUrl();

  return {
    '@context': 'https://schema.org',
    '@type': 'MedicalProcedure',
    '@id': `${siteUrl}/${service.slug}/#procedure`,
    name: service.title,
    description: service.seoDescription,
    url: `${siteUrl}/${service.slug}`,
    image: `${siteUrl}${service.cardBackgroundSrc}`,
    procedureType: service.title,
    provider: { '@id': `${siteUrl}${DENTIST_ID_SUFFIX}` },
    offers: service.priceOptions.map((option) => ({
      '@type': 'Offer',
      name: option.label || service.title,
      price: option.price.replace(/[^\d.]/g, ''),
      priceCurrency: 'EUR',
      url: `${siteUrl}/${service.slug}`,
      availability: 'https://schema.org/InStock',
    })),
  };
}

/** @deprecated Use getSiteJsonLd instead */
export function getDentistJsonLd() {
  return getDentistNode(getSiteUrl());
}
