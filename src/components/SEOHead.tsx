import React, { useEffect } from 'react';
import { BUSINESS_INFO } from '../data/pharmacyData';

interface SEOHeadProps {
  title: string;
  description: string;
  canonicalUrl?: string;
  keywords?: string[];
  ogType?: string;
  pageName?: string;
  schemaType?: 'Pharmacy' | 'FAQPage' | 'BreadcrumbList';
  faqData?: { question: string; answer: string }[];
}

export const SEOHead: React.FC<SEOHeadProps> = ({
  title,
  description,
  canonicalUrl = window.location.href,
  keywords = [
    "Jay Maa Gayatri Medical Hall",
    "Pharmacy in Shakurabad",
    "Medical Store Shakurabad Bihar",
    "Genuine Medicines Shakurabad",
    "Buy Medicines WhatsApp Shakurabad",
    "Chemists in Jehanabad Bihar 804425",
    "BP Monitor Glucose Strips Shakurabad",
    "OTC Medicines Shakurabad"
  ],
  ogType = 'website',
  pageName = 'Home',
  schemaType = 'Pharmacy',
  faqData = []
}) => {
  useEffect(() => {
    // 1. Update document title
    const fullTitle = `${title} | ${BUSINESS_INFO.name}`;
    document.title = fullTitle;

    // 2. Helper to set or create meta tag
    const setMetaTag = (nameAttr: string, attrVal: string, contentVal: string) => {
      let element = document.querySelector(`meta[${nameAttr}="${attrVal}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(nameAttr, attrVal);
        document.head.appendChild(element);
      }
      element.setAttribute('content', contentVal);
    };

    // Standard Meta Tags
    setMetaTag('name', 'description', description);
    setMetaTag('name', 'keywords', keywords.join(', '));
    setMetaTag('name', 'author', BUSINESS_INFO.name);

    // Open Graph
    setMetaTag('property', 'og:title', fullTitle);
    setMetaTag('property', 'og:description', description);
    setMetaTag('property', 'og:type', ogType);
    setMetaTag('property', 'og:url', canonicalUrl);
    setMetaTag('property', 'og:site_name', BUSINESS_INFO.name);
    setMetaTag('property', 'og:locale', 'en_IN');

    // Twitter Card
    setMetaTag('name', 'twitter:card', 'summary_large_image');
    setMetaTag('name', 'twitter:title', fullTitle);
    setMetaTag('name', 'twitter:description', description);

    // Canonical link tag
    let canonicalLink = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalUrl);

    // Inject JSON-LD Schema
    const scriptId = 'jmgm-jsonld-schema';
    let scriptTag = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!scriptTag) {
      scriptTag = document.createElement('script');
      scriptTag.id = scriptId;
      scriptTag.type = 'application/ld+json';
      document.head.appendChild(scriptTag);
    }

    const localBusinessSchema = {
      "@context": "https://schema.org",
      "@type": "Pharmacy",
      "name": BUSINESS_INFO.name,
      "image": "https://images.unsplash.com/photo-1586015555751-63bb77f4322a?auto=format&fit=crop&q=80&w=1000",
      "telephon": BUSINESS_INFO.phone,
      "url": canonicalUrl,
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "5W33+92P, Main Chowk",
        "addressLocality": "Shakurabad",
        "addressRegion": "Bihar",
        "postalCode": "804425",
        "addressCountry": "IN"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": 25.05,
        "longitude": 85.0
      },
      "openingHoursSpecification": [
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
          "opens": "07:00",
          "closes": "22:00"
        },
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": "Sunday",
          "opens": "08:00",
          "closes": "20:00"
        }
      ],
      "priceRange": "₹"
    };

    const breadcrumbSchema = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": window.location.origin + "/"
        },
        ...(pageName !== 'Home' ? [{
          "@type": "ListItem",
          "position": 2,
          "name": pageName,
          "item": canonicalUrl
        }] : [])
      ]
    };

    let schemas: any[] = [localBusinessSchema, breadcrumbSchema];

    if (schemaType === 'FAQPage' && faqData.length > 0) {
      schemas.push({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": faqData.map(item => ({
          "@type": "Question",
          "name": item.question,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": item.answer
          }
        }))
      });
    }

    scriptTag.textContent = JSON.stringify(schemas);

  }, [title, description, canonicalUrl, keywords, ogType, pageName, schemaType, faqData]);

  return null;
};
