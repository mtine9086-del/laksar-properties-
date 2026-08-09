/**
 * ============================================================================
 * PROPERTY DATA — Laksar Properties
 * ============================================================================
 * Data is deliberately separated from presentation (spec Phase 16/17).
 * Today this file is the data source; later it can be swapped for a CMS,
 * database or API without touching components.
 *
 * HONESTY RULE (spec Phase 0): never fabricate real listings.
 * Every record below is SAMPLE inventory for demonstration:
 *   • sample: true            → rendered with a "Sample listing" badge
 *   • price: null             → displayed as "Price on request"
 * Replace with real inventory, then set `showSampleListings: false`
 * in src/config/site.ts.
 * ============================================================================
 */

export type PropertyType = 'residential-plot' | 'agricultural-land' | 'house' | 'commercial';
export type PropertyStatus = 'available' | 'under-offer' | 'sold';
export type AreaUnit = 'sq yd' | 'sq ft' | 'acre' | 'bigha';

export interface Property {
  id: string;
  slug: string;
  title: string;
  type: PropertyType;
  location: string; // locality description (no fake street addresses)
  area: number;
  areaUnit: AreaUnit;
  price: number | null; // null → "Price on request" (never invent prices)
  status: PropertyStatus;
  shortDescription: string;
  description: string;
  features: string[];
  facing?: string;
  roadAccess?: string;
  images: { src: string; alt: string }[];
  coordinates: { lat: number; lng: number } | null;
  sample: boolean;
  updatedAt: string; // ISO date
}

export const propertyTypeLabels: Record<PropertyType, string> = {
  'residential-plot': 'Residential Plot',
  'agricultural-land': 'Agricultural Land',
  house: 'House',
  commercial: 'Commercial',
};

export const propertyStatusLabels: Record<PropertyStatus, string> = {
  available: 'Available',
  'under-offer': 'Under Offer',
  sold: 'Sold',
};

/**
 * SAMPLE INVENTORY — clearly flagged, prices intentionally "on request".
 * Localities reference the real service area from the project brief.
 */
export const properties: Property[] = [
  {
    id: 'LP-S-001',
    slug: 'residential-plot-near-nh-334-laksar',
    title: 'Residential Plot near NH-334',
    type: 'residential-plot',
    location: 'Laksar town edge, near NH-334',
    area: 150,
    areaUnit: 'sq yd',
    price: null,
    status: 'available',
    shortDescription: 'Rectangular plot on a developed internal road, close to the highway.',
    description:
      'A rectangular residential plot on the town edge of Laksar, set on a developed internal road with straightforward access to NH-334. Suitable for a family home in a settled neighbourhood with daily needs within easy reach. Site visit can be arranged on request.',
    features: ['Rectangular shape', 'Internal road access', 'Near highway', 'Settled neighbourhood'],
    facing: 'East',
    roadAccess: 'Approx. 20 ft internal road',
    images: [
      {
        src: '/images/properties/plot-nh334.webp',
        alt: 'Open residential plot beside a gravel road on the edge of an Indian town',
      },
    ],
    coordinates: { lat: 29.762, lng: 78.0451 },
    sample: true,
    updatedAt: '2026-07-20',
  },
  {
    id: 'LP-S-002',
    slug: 'corner-plot-developing-colony-laksar',
    title: 'Corner Plot in a Developing Colony',
    type: 'residential-plot',
    location: 'Developing colony, Laksar outskirts',
    area: 200,
    areaUnit: 'sq yd',
    price: null,
    status: 'available',
    shortDescription: 'Two-side-open corner plot in a growing plotted colony.',
    description:
      'A two-side-open corner plot in a developing plotted colony on the outskirts of Laksar. New internal roads are laid and a few homes are already built nearby. A practical option for buyers planning construction over the next few years.',
    features: ['Corner, two-side open', 'New internal roads', 'Homes coming up nearby', 'Clear boundaries'],
    facing: 'North-East',
    roadAccess: 'Two-side road access',
    images: [
      {
        src: '/images/properties/plot-colony.webp',
        alt: 'Marked corner plot in a developing plotted colony with fresh gravel roads',
      },
    ],
    coordinates: { lat: 29.7538, lng: 78.0332 },
    sample: true,
    updatedAt: '2026-07-18',
  },
  {
    id: 'LP-S-003',
    slug: 'agricultural-land-khanpur-road',
    title: 'Agricultural Land — Khanpur Road Side',
    type: 'agricultural-land',
    location: 'Rural belt, Khanpur road (near Laksar)',
    area: 2.5,
    areaUnit: 'acre',
    price: null,
    status: 'available',
    shortDescription: 'Level farmland with irrigation access and a field-side approach road.',
    description:
      'Level agricultural land in the rural belt off Khanpur road, a short drive from Laksar town. The parcel has an established field-side approach and irrigation access typical of the area. Fit for continued farming or long-term holding. Verification visit recommended.',
    features: ['Level parcel', 'Irrigation access', 'Field-side approach', 'Clear boundary markers'],
    roadAccess: 'Kachcha field road to the parcel',
    images: [
      {
        src: '/images/properties/land-khanpur.webp',
        alt: 'Green agricultural fields with tree-lined boundaries in rural Uttarakhand',
      },
    ],
    coordinates: { lat: 29.7105, lng: 78.0712 },
    sample: true,
    updatedAt: '2026-07-12',
  },
  {
    id: 'LP-S-004',
    slug: 'three-bhk-independent-house-laksar',
    title: '3 BHK Independent House',
    type: 'house',
    location: 'Residential lane, Laksar town',
    area: 180,
    areaUnit: 'sq yd',
    price: null,
    status: 'under-offer',
    shortDescription: 'Two-storey family house with a small courtyard in a settled lane.',
    description:
      'A two-storey independent house on a 180 sq yd plot in a settled residential lane of Laksar town. Ground floor with living space and kitchen; bedrooms above; a small courtyard brings in light. Walkable to the main market. Currently under offer — similar options available on request.',
    features: ['Two storeys', 'Small courtyard', 'Walkable to market', 'Settled lane'],
    roadAccess: 'Approx. 12 ft lane',
    images: [
      {
        src: '/images/properties/house-3bhk.webp',
        alt: 'Two-storey independent Indian family house with a boundary wall and small yard',
      },
    ],
    coordinates: { lat: 29.7592, lng: 78.0401 },
    sample: true,
    updatedAt: '2026-07-08',
  },
  {
    id: 'LP-S-005',
    slug: 'single-storey-kothi-laksar-area',
    title: 'Single-Storey Kothi with Open Front',
    type: 'house',
    location: 'Laksar area, quiet residential pocket',
    area: 140,
    areaUnit: 'sq yd',
    price: null,
    status: 'available',
    shortDescription: 'Compact single-storey home with an open front and boundary wall.',
    description:
      'A compact single-storey kothi in a quiet residential pocket of the Laksar area, with an open front and a full boundary wall. Practical for a small family; scope to add a floor later subject to local norms. Visit on request.',
    features: ['Single storey', 'Boundary wall', 'Open front', 'Expansion scope'],
    roadAccess: 'Approx. 15 ft road',
    images: [
      {
        src: '/images/properties/house-kothi.webp',
        alt: 'Single-storey Indian kothi with a boundary wall and open front yard',
      },
    ],
    coordinates: { lat: 29.7649, lng: 78.0522 },
    sample: true,
    updatedAt: '2026-06-30',
  },
  {
    id: 'LP-S-006',
    slug: 'commercial-space-main-market-road-laksar',
    title: 'Commercial Space — Main Market Road',
    type: 'commercial',
    location: 'Main market road, Laksar',
    area: 450,
    areaUnit: 'sq ft',
    price: null,
    status: 'available',
    shortDescription: 'Street-facing commercial space suited to retail or services.',
    description:
      'A street-facing commercial space on the main market road of Laksar with steady local footfall. Suited to retail or service businesses. Details of frontage and terms shared on enquiry.',
    features: ['Street-facing', 'Market footfall', 'Suited to retail/services'],
    roadAccess: 'Direct main-road frontage',
    images: [
      {
        src: '/images/properties/commercial-market.webp',
        alt: 'Street-facing shops on the main market road of an Indian town',
      },
    ],
    coordinates: { lat: 29.7577, lng: 78.0389 },
    sample: true,
    updatedAt: '2026-06-22',
  },
];

/* ------------------------- Query helpers ------------------------- */

import { site } from '@/config/site';

/** Listings visible for the current config (real inventory + samples if enabled). */
export function visibleProperties(): Property[] {
  return properties.filter((p) => !p.sample || site.showSampleListings);
}

export function featuredProperties(limit = 3): Property[] {
  return visibleProperties().slice(0, limit);
}

export function getPropertyBySlug(slug: string): Property | undefined {
  return visibleProperties().find((p) => p.slug === slug);
}

export function allPropertySlugs(): string[] {
  return visibleProperties().map((p) => p.slug);
}

export function relatedProperties(current: Property, limit = 3): Property[] {
  const sameType = visibleProperties().filter((p) => p.id !== current.id && p.type === current.type);
  const others = visibleProperties().filter((p) => p.id !== current.id && p.type !== current.type);
  return [...sameType, ...others].slice(0, limit);
}

/** Distinct locations for filter dropdowns. */
export function propertyLocations(): string[] {
  return Array.from(new Set(visibleProperties().map((p) => p.location)));
}
