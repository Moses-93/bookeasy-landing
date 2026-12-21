export type PricingFeatureKey =
  | 'portfolio'
  | 'notifications'
  | 'statistics'
  | 'blacklist'
  | 'visitHistory'
  | 'onlineBooking'
  | 'notes'
  | 'noOverlaps'
  | 'selfCancellation';

export interface PricingPlan {
  id: number;
  title: string;
  plan_type: string;
  price: string;
  old_price: string | null;
  currency: string;
  duration: string;
  is_active: boolean;
  is_public: boolean;
  featureKeys: readonly PricingFeatureKey[];
}

const CARE_FEATURE_KEYS: readonly PricingFeatureKey[] = [
  'portfolio',
  'notifications',
  'statistics',
  'blacklist',
  'visitHistory',
  'onlineBooking',
  'notes',
  'noOverlaps',
  'selfCancellation',
] as const;

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 2,
    title: 'Care',
    plan_type: 'basic',
    price: '225.00',
    old_price: '350.00',
    currency: 'UAH',
    duration: 'P30D',
    is_active: true,
    is_public: true,
    featureKeys: CARE_FEATURE_KEYS,
  },
  {
    id: 13,
    title: 'Care',
    plan_type: 'basic',
    price: '2250.00',
    old_price: '2700.00',
    currency: 'UAH',
    duration: 'P1Y',
    is_active: true,
    is_public: true,
    featureKeys: CARE_FEATURE_KEYS,
  },
];
