export type Language = 'en' | 'ru' | 'uz';

export type ThemeMode = 'dark' | 'light';

export type RoutePath =
  | 'home'
  | 'explore'
  | 'categories'
  | 'category'
  | 'listing'
  | 'map'
  | 'ai'
  | 'how-it-works'
  | 'business'
  | 'pricing'
  | 'dashboard'
  | 'add-listing'
  | 'help';

export type CategorySlug =
  | 'home'
  | 'auto'
  | 'tech'
  | 'tools'
  | 'fashion'
  | 'events'
  | 'sport'
  | 'living'
  | 'space'
  | 'storage'
  | 'lifestyle'
  | 'business';

export type PricingUnit = 'hour' | 'day' | 'week' | 'month';

export type BookingStatus =
  | 'pending'
  | 'accepted'
  | 'confirmed'
  | 'active'
  | 'completed'
  | 'cancelled'
  | 'rejected';

export type VerificationStatus = 'verified' | 'pending' | 'unverified';

export interface LocalizedText {
  en: string;
  ru: string;
  uz: string;
}

export interface CategoryConfig {
  slug: CategorySlug;
  index: string;
  name: LocalizedText;
  shortName: LocalizedText;
  description: LocalizedText;
  subcategories: string[];
  accentHex: string;
  image?: string;
  motif:
    | 'villa'
    | 'auto'
    | 'cinema'
    | 'crane'
    | 'fashion'
    | 'events'
    | 'sport'
    | 'living'
    | 'studio'
    | 'storage'
    | 'lifestyle'
    | 'business';
  specFields: { key: string; label: LocalizedText; unit?: string }[];
  defaultUnit: PricingUnit;
  minBookingDays: number;
  featured: boolean;
}

export interface ListingOwner {
  id: string;
  name: string;
  organization?: string;
  city: string;
  verification: VerificationStatus;
  memberSince: string;
  responseTime: string;
  totalAssets: number;
  initials: string;
}

export interface ListingAddOn {
  id: string;
  name: LocalizedText;
  priceUZS: number;
  perDay?: boolean;
}

export interface Listing {
  id: string;
  slug: string;
  category: CategorySlug;
  subcategory: string;
  title: LocalizedText;
  description: LocalizedText;
  city: string;
  district: string;
  coordinates: { x: number; y: number; lat: number; lng: number };
  pricePerDay: number;
  pricePerHour?: number;
  pricePerWeek?: number;
  pricePerMonth?: number;
  depositUZS: number;
  rating: number;
  reviewCount: number;
  condition: 'New' | 'Like New' | 'Maintained' | 'Commercial Grade';
  instantBook: boolean;
  deliveryAvailable: boolean;
  deliveryFeeUZS: number;
  premium: boolean;
  trending: boolean;
  featured: boolean;
  image?: string;
  gallery?: string[];
  motif: CategoryConfig['motif'];
  specs: Record<string, string>;
  features: string[];
  addOns: ListingAddOn[];
  cancellationPolicy: 'Flexible' | 'Moderate' | 'Strict';
  owner: ListingOwner;
  blockedDates: string[];
  availabilityLabel: string;
}

export interface BookingRecord {
  id: string;
  listingId: string;
  listingTitle: string;
  listingCategory: CategorySlug;
  renterName: string;
  ownerName: string;
  startDate: string;
  endDate: string;
  unit: PricingUnit;
  durationCount: number;
  addOnIds: string[];
  subtotalUZS: number;
  serviceFeeUZS: number;
  depositUZS: number;
  deliveryFeeUZS: number;
  totalUZS: number;
  status: BookingStatus;
  createdAt: string;
  isSandbox: true;
  notes?: string;
}

export interface MessageThread {
  id: string;
  participantName: string;
  participantRole: 'Owner' | 'Renter' | 'Business' | 'Express';
  participantInitials: string;
  listingTitle: string;
  unreadCount: number;
  messages: {
    id: string;
    sender: 'me' | 'them';
    text: string;
    timestamp: string;
  }[];
}

export interface ExchangeProposal {
  id: string;
  offeredAsset: string;
  requestedAsset: string;
  partnerName: string;
  city: string;
  period: string;
  status: 'Open' | 'Proposed' | 'Accepted';
  valueDiffUZS: number;
}

export interface DeliveryOrder {
  id: string;
  bookingId: string;
  itemTitle: string;
  route: string;
  scheduledWindow: string;
  feeUZS: number;
  status: 'Requested' | 'Preparing' | 'In transit' | 'Delivered';
  isSandbox: true;
}

export interface SavedSearch {
  id: string;
  label: string;
  query: string;
  category: CategorySlug | 'all';
  city: string;
  createdAt: string;
}

export interface AIRecommendationResponse {
  summary: string;
  intent: {
    location?: string;
    durationDays?: number;
    budgetUZS?: number;
    categories: string[];
  };
  matchedListingIds: string[];
  estimatedTotalUZS: number;
  feeBreakdownNote: string;
  alternativesNote: string;
  caveat: string;
}

export interface AICreatedListingResponse {
  title: string;
  description: string;
  category: CategorySlug;
  subcategory: string;
  suggestedDailyPriceUZS: number;
  pricingExplanation: string;
  specs: Record<string, string>;
  tags: string[];
  caveat: string;
}
