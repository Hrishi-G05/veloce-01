export type CameraAngle = 'lateral' | 'dynamic' | 'heel' | 'forefoot';

export const CAMERA_ANGLES: { id: CameraAngle; code: string; label: string }[] = [
  { id: 'lateral', code: 'CAM 01', label: 'Lateral 0°' },
  { id: 'dynamic', code: 'CAM 02', label: 'Launch 32°' },
  { id: 'heel', code: 'CAM 03', label: 'Heel & Air' },
  { id: 'forefoot', code: 'CAM 04', label: 'Forefoot' },
];

export interface Colorway {
  id: 'signal-chalk' | 'carbon-chalk' | 'concrete-slate';
  code: string;
  name: string;
  accentLabel: string;
  sku: string;
  edition: string;
  weightGrams: string;
  price: number;
  swatchPrimary: string;
  swatchSecondary: string;
  image: string;
  angles: Record<CameraAngle, string>;
  imageAlt: string;
  upperSpec: string;
  midsoleSpec: string;
  stockBadge: string;
  isLimited: boolean;
}

export interface SizeOption {
  uk: string;
  eu: string;
  us: string;
  cm: string;
  inStock: boolean;
  stockNote: string;
}

export interface MaterialSpec {
  id: 'carbon-plate' | 'knit-upper' | 'nitrogen-foam';
  index: string;
  title: string;
  metric: string;
  metricUnit: string;
  summary: string;
  calloutZone: string;
  beaconPos: { x: string; y: string };
  zoomClass: string;
  bars: { label: string; valueText: string; percent: number }[];
  specs: { label: string; value: string }[];
}

export const DROP_META = {
  brand: 'VYONEX',
  product: 'VELOCE 01',
  editionTotal: '001/500',
  releaseDate: 'DEC 2026',
  stackHeight: '38mm / 32mm',
  heelDrop: '6mm Offset',
  priceFormatted: '£210',
};

export const COLORWAYS: Colorway[] = [
  {
    id: 'signal-chalk',
    code: 'CW-01',
    name: 'Signal / Chalk',
    accentLabel: 'Signal Red Chassis',
    sku: 'VX-V01-SC01',
    edition: '001/500',
    weightGrams: '194g',
    price: 210,
    swatchPrimary: '#E63946',
    swatchSecondary: '#FFFFFF',
    image: '/images/veloce-01-signal-lateral.jpg',
    angles: {
      lateral: '/images/veloce-01-signal-lateral.jpg',
      dynamic: '/images/veloce-01-signal-dynamic.jpg',
      heel: '/images/veloce-01-signal-heel.jpg',
      forefoot: '/images/veloce-01-signal-forefoot.jpg',
    },
    imageAlt:
      'Veloce 01 running shoe in Signal Red and Chalk colorway with perforated white upper and Signal Red mudguard',
    upperSpec: 'Laser-perforated Chalk monofilament upper with welded collar',
    midsoleSpec: 'Supercritical nitrogen foam with Signal Red 3K carbon rim',
    stockBadge: 'Limited · 14 Pairs Left',
    isLimited: true,
  },
  {
    id: 'carbon-chalk',
    code: 'CW-02',
    name: 'Carbon / Chalk',
    accentLabel: 'Pitch Carbon Plate',
    sku: 'VX-V01-CC02',
    edition: '001/500',
    weightGrams: '191g',
    price: 210,
    swatchPrimary: '#0A0A0A',
    swatchSecondary: '#FFFFFF',
    image: '/images/veloce-01-carbon-lateral.jpg',
    angles: {
      lateral: '/images/veloce-01-carbon-lateral.jpg',
      dynamic: '/images/veloce-01-carbon-dynamic.jpg',
      heel: '/images/veloce-01-carbon-heel.jpg',
      forefoot: '/images/veloce-01-carbon-forefoot.jpg',
    },
    imageAlt:
      'Veloce 01 running shoe in Carbon and Chalk colorway with white perforated upper and Pitch Black mudguard',
    upperSpec: 'Stark Chalk engineered mesh with Pitch Black lockdown wrap',
    midsoleSpec: 'Full-length exposed matte carbon fork with high-rebound core',
    stockBadge: 'In Stock · Ready to Ship',
    isLimited: false,
  },
  {
    id: 'concrete-slate',
    code: 'CW-03',
    name: 'Concrete / Slate',
    accentLabel: 'Cast Concrete Wrap',
    sku: 'VX-V01-CS03',
    edition: '001/500',
    weightGrams: '196g',
    price: 210,
    swatchPrimary: '#E5E5E5',
    swatchSecondary: '#0A0A0A',
    image: '/images/veloce-01-concrete-lateral.jpg',
    angles: {
      lateral: '/images/veloce-01-concrete-lateral.jpg',
      dynamic: '/images/veloce-01-concrete-dynamic.jpg',
      heel: '/images/veloce-01-concrete-heel.jpg',
      forefoot: '/images/veloce-01-concrete-forefoot.jpg',
    },
    imageAlt:
      'Veloce 01 running shoe in Concrete and Slate colorway with tonal grey mudguard and white perforated upper',
    upperSpec: 'Tonal Chalk knit with abrasion-resistant Concrete grey wrap',
    midsoleSpec: 'Nitrogen-injected chassis with high-density asphalt lugs',
    stockBadge: 'Limited · 9 Pairs Left',
    isLimited: true,
  },
];

export const UK_SIZES: SizeOption[] = [
  { uk: '6', eu: '40', us: '7', cm: '25.0', inStock: true, stockNote: 'In Stock' },
  { uk: '7', eu: '41', us: '8', cm: '26.0', inStock: false, stockNote: 'Out of Stock' },
  { uk: '8', eu: '42.5', us: '9', cm: '27.0', inStock: true, stockNote: 'Low Stock' },
  { uk: '9', eu: '44', us: '10', cm: '28.0', inStock: true, stockNote: 'In Stock' },
  { uk: '10', eu: '45', us: '11', cm: '29.0', inStock: false, stockNote: 'Out of Stock' },
  { uk: '11', eu: '46', us: '12', cm: '30.0', inStock: true, stockNote: 'Low Stock' },
];

export const MATERIAL_SPECS: MaterialSpec[] = [
  {
    id: 'carbon-plate',
    index: '01',
    title: 'Carbon Plate',
    metric: '1.2',
    metricUnit: 'mm Forked Weave',
    summary:
      'Full-length 3K aerospace carbon fiber spoon sculpted with dual forefoot splits for torsional stability across uneven asphalt and tight city turns.',
    calloutZone: 'Midsole Propulsion Core',
    beaconPos: { x: '50%', y: '56%' },
    zoomClass: 'mat-zoom--carbon',
    bars: [
      { label: 'Torsional Stiffness', valueText: '92 N/mm', percent: 92 },
      { label: 'Propulsion Snap', valueText: '94%', percent: 94 },
    ],
    specs: [
      { label: 'Layup', value: '8-Ply 3K Twill' },
      { label: 'Plate Weight', value: '24g' },
      { label: 'Geometry', value: 'Dual Split Fork' },
    ],
  },
  {
    id: 'knit-upper',
    index: '02',
    title: 'Knit Upper',
    metric: '110',
    metricUnit: 'gsm Warp Mesh',
    summary:
      'Single-piece hydro-wicking monofilament knit reinforced with heat-welded midfoot tension bands to lock the arch down without seam irritation.',
    calloutZone: 'Laser-Perforated Quarter',
    beaconPos: { x: '46%', y: '44%' },
    zoomClass: 'mat-zoom--knit',
    bars: [
      { label: 'Airflow Permeability', valueText: '420 L/m²/s', percent: 88 },
      { label: 'Midfoot Lockdown', valueText: '90%', percent: 90 },
    ],
    specs: [
      { label: 'Heel Lock', value: 'Internal TPU Shell' },
      { label: 'Lacing', value: 'Serrated Flatlock' },
      { label: 'Moisture Shed', value: 'Hydrophobic Yarn' },
    ],
  },
  {
    id: 'nitrogen-foam',
    index: '03',
    title: 'Nitrogen Foam',
    metric: '84%',
    metricUnit: 'Energy Return',
    summary:
      'Supercritical nitrogen-infused PEBA midsole calibrated for high-cadence tarmac runs, pairing responsive toe-off snap with controlled heel impact.',
    calloutZone: 'Heel Impact Chassis',
    beaconPos: { x: '34%', y: '58%' },
    zoomClass: 'mat-zoom--foam',
    bars: [
      { label: 'Rebound Return', valueText: '84%', percent: 84 },
      { label: 'Impact Damping', valueText: '42 Asker C', percent: 80 },
    ],
    specs: [
      { label: 'Density', value: '0.11 g/cm³' },
      { label: 'Stack Height', value: '38mm / 32mm' },
      { label: 'Drop Offset', value: '6mm' },
    ],
  },
];

export const SHIPPING_STRIP_ITEMS = [
  {
    stat: '24H',
    title: 'Fast Dispatch',
    detail: 'Serialized pairs ship insured within one business day.',
  },
  {
    stat: '£0',
    title: 'Free Express',
    detail: 'Tracked courier delivery included on every drop order.',
  },
  {
    stat: '14D',
    title: 'Easy Returns',
    detail: 'Prepaid return label with intact Vyonex tamper seal.',
  },
  {
    stat: '1×',
    title: 'Fair Allocation',
    detail: 'Limited to one pair per size at bag checkout.',
  },
];
