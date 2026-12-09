/**
 * Furniture Hub — Product Catalog & Store Metadata
 * Realistic Modern Organic furniture collection across 6 categories.
 */

const CATEGORIES = [
  {
    id: 'Living Room',
    name: 'Living Room',
    tagline: 'Sculptural seating & organic stone tables',
    description: 'Sink into tactile bouclé, hand-rubbed walnut, and honed travertine anchors designed for unhurried conversation.',
    image: 'assets/images/prod-sofa.jpg',
    materials: 'Kiln-dried Oak, Belgian Bouclé, Travertine'
  },
  {
    id: 'Bedroom',
    name: 'Bedroom',
    tagline: 'Restorative silhouettes in solid timber',
    description: 'Low-profile joinery beds and serene bedside storage crafted to bring calm warmth to your sanctuary.',
    image: 'assets/images/prod-bed.jpg',
    materials: 'European White Oak, Organic Flax Linen'
  },
  {
    id: 'Dining Room',
    name: 'Dining Room',
    tagline: 'Heirloom tables & woven seating for gathering',
    description: 'Generously proportioned solid timber tables and tactile seating built for everyday rituals and festive evenings.',
    image: 'assets/images/prod-walnut-table.jpg',
    materials: 'American Black Walnut, Ash, Natural Oil'
  },
  {
    id: 'Office Furniture',
    name: 'Office Furniture',
    tagline: 'Focused, warm workspaces free of clutter',
    description: 'Ergonomic artisan chairs, sculpted study seating, and compact solid-wood surfaces for inspired daily work.',
    image: 'assets/images/prod-lounge-chair.jpg',
    materials: 'Solid Walnut, Natural Rattan Cane, Brass'
  },
  {
    id: 'Outdoor Furniture',
    name: 'Outdoor Furniture',
    tagline: 'Weather-ready teak & sunlit linen comfort',
    description: 'Grade-A plantation teak and quick-dry performance fabrics engineered to weather gracefully in courtyards and patios.',
    image: 'assets/images/prod-outdoor.jpg',
    materials: 'Grade-A Teak, Sunproof Olefin Linen'
  },
  {
    id: 'Storage Furniture',
    name: 'Storage Furniture',
    tagline: 'Architectural shelving & bedside organization',
    description: 'Clean-lined oak cabinets, side tables, and multi-tier stools that keep daily essentials effortlessly tucked away.',
    image: 'assets/images/prod-nightstand.jpg',
    materials: 'Solid White Oak, Honed Stone, Matte Brass'
  }
];

const PRODUCTS = [
  {
    id: 'fh-01',
    sku: 'FH-LV-101',
    name: 'Solvay Organic Bouclé Sofa',
    category: 'Living Room',
    price: 1890,
    oldPrice: 2150,
    badge: 'Best Seller',
    bestSeller: true,
    newArrival: false,
    rating: 4.9,
    reviews: 64,
    image: 'assets/images/prod-sofa.jpg',
    gallery: [
      'assets/images/prod-sofa.jpg',
      'assets/images/hero-banner.jpg',
      'assets/images/prod-oak-stool.jpg'
    ],
    description: 'Handcrafted with a sweeping solid European oak frame and plush cushions upholstered in heavyweight ivory bouclé. Designed with gently curved armrests for relaxed everyday lounging.',
    material: 'FSC-Certified Solid White Oak, Belgian Bouclé (75% Cotton, 25% Wool), High-Resilience Feather-Wrap Core',
    dimensions: '224 cm W × 92 cm D × 78 cm H (Seat Height: 43 cm)',
    colors: [
      { name: 'Cream Bouclé / Natural Oak', hex: '#F3ECE0' },
      { name: 'Warm Sand / Smoked Oak', hex: '#D8C7B2' },
      { name: 'Espresso Linen / Walnut', hex: '#5D4037' }
    ]
  },
  {
    id: 'fh-02',
    sku: 'FH-LV-104',
    name: 'Aura Travertine Coffee Table',
    category: 'Living Room',
    price: 940,
    oldPrice: null,
    badge: 'Best Seller',
    bestSeller: true,
    newArrival: true,
    rating: 4.8,
    reviews: 41,
    image: 'assets/images/prod-coffee-table.jpg',
    gallery: [
      'assets/images/prod-coffee-table.jpg',
      'assets/images/prod-travertine-side.jpg',
      'assets/images/hero-banner.jpg'
    ],
    description: 'A dramatic interplay of porous Italian travertine and a precision-fluted smoked oak drum base. Each stone slab carries singular mineral veining sealed for daily living.',
    material: 'Honed Roman Travertine Top, Fluted Smoked Solid Oak Pedestal',
    dimensions: '105 cm Dia × 38 cm H',
    colors: [
      { name: 'Ivory Travertine / Smoked Oak', hex: '#E6DEC8' },
      { name: 'Warm Beige / Natural Oak', hex: '#CBB89D' }
    ]
  },
  {
    id: 'fh-03',
    sku: 'FH-OF-201',
    name: 'Kanso Walnut & Cane Lounge Chair',
    category: 'Office Furniture',
    price: 780,
    oldPrice: 890,
    badge: 'Best Seller',
    bestSeller: true,
    newArrival: false,
    rating: 4.9,
    reviews: 53,
    image: 'assets/images/prod-lounge-chair.jpg',
    gallery: [
      'assets/images/prod-lounge-chair.jpg',
      'assets/images/hero-banner.jpg',
      'assets/images/prod-sofa.jpg'
    ],
    description: 'Sculpted solid walnut arms flow into mortise-and-tenon legs, framing breathable hand-woven rattan cane. Supportive enough for focused reading corners and executive studies.',
    material: 'Solid American Black Walnut, Hand-Woven Natural Indonesian Cane, Matte Plant-Oil Finish',
    dimensions: '71 cm W × 76 cm D × 79 cm H',
    colors: [
      { name: 'Oiled Walnut / Natural Cane', hex: '#6D4C3D' },
      { name: 'Natural Ash / Blond Cane', hex: '#C7A987' }
    ]
  },
  {
    id: 'fh-04',
    sku: 'FH-BD-301',
    name: 'Haven Solid Oak Platform Bed',
    category: 'Bedroom',
    price: 1650,
    oldPrice: null,
    badge: 'Best Seller',
    bestSeller: true,
    newArrival: false,
    rating: 5.0,
    reviews: 38,
    image: 'assets/images/prod-bed.jpg',
    gallery: [
      'assets/images/prod-bed.jpg',
      'assets/images/prod-nightstand.jpg',
      'assets/images/prod-sofa.jpg'
    ],
    description: 'Floating architectural proportions with exposed finger-joint corners and a softly angled solid wood headboard. Engineered with silent center-rail slats for restorative rest.',
    material: 'Solid European White Oak, Recessed Steel Brackets, Beeswax Natural Seal',
    dimensions: '172 cm W × 214 cm L × 92 cm H (Queen)',
    colors: [
      { name: 'Natural White Oak', hex: '#C69F73' },
      { name: 'Roasted Walnut', hex: '#5D4037' }
    ]
  },
  {
    id: 'fh-05',
    sku: 'FH-ST-402',
    name: 'Soren Oak Bedside Storage Nightstand',
    category: 'Storage Furniture',
    price: 490,
    oldPrice: null,
    badge: 'New Arrival',
    bestSeller: false,
    newArrival: true,
    rating: 4.8,
    reviews: 27,
    image: 'assets/images/prod-nightstand.jpg',
    gallery: [
      'assets/images/prod-nightstand.jpg',
      'assets/images/prod-bed.jpg',
      'assets/images/prod-travertine-side.jpg'
    ],
    description: 'A clean-lined storage companion featuring a soft-close mitered drawer and an open lower gallery shelf for art books, ceramics, and evening essentials.',
    material: 'Solid White Oak, Soft-Close Concealed Runners, Low-VOC Matte Lacquer',
    dimensions: '54 cm W × 44 cm D × 56 cm H',
    colors: [
      { name: 'Natural White Oak', hex: '#C69F73' },
      { name: 'Warm Honey Oak', hex: '#A97B50' }
    ]
  },
  {
    id: 'fh-06',
    sku: 'FH-DN-501',
    name: 'Verona Sculpted Walnut Low Table',
    category: 'Dining Room',
    price: 1120,
    oldPrice: 1290,
    badge: 'Seasonal Offer',
    bestSeller: true,
    newArrival: false,
    rating: 4.9,
    reviews: 31,
    image: 'assets/images/prod-walnut-table.jpg',
    gallery: [
      'assets/images/prod-walnut-table.jpg',
      'assets/images/hero-banner.jpg',
      'assets/images/prod-coffee-table.jpg'
    ],
    description: 'Inspired by Japanese low dining and tea tables, crafted from wide-plank American walnut with softly chamfered edges and twin monolithic slab legs.',
    material: 'Solid American Black Walnut, Hand-Rubbed Tung Oil',
    dimensions: '150 cm L × 80 cm W × 42 cm H',
    colors: [
      { name: 'Deep Walnut', hex: '#5A3E31' },
      { name: 'Smoked Oak', hex: '#433027' }
    ]
  },
  {
    id: 'fh-07',
    sku: 'FH-OD-601',
    name: 'Solstice Teak Courtyard Lounge Set',
    category: 'Outdoor Furniture',
    price: 2490,
    oldPrice: 2850,
    badge: 'New Arrival',
    bestSeller: false,
    newArrival: true,
    rating: 4.9,
    reviews: 22,
    image: 'assets/images/prod-outdoor.jpg',
    gallery: [
      'assets/images/prod-outdoor.jpg',
      'assets/images/prod-outdoor-chair.jpg',
      'assets/images/prod-outdoor-table.jpg'
    ],
    description: 'Complete 4-piece courtyard ensemble featuring a 3-seat sofa, two slatted lounge armchairs, and a slatted teak coffee table with UV-resistant linen-weave cushions.',
    material: 'Grade-A Heartwood Teak, Quick-Dry Reticulated Foam, Sunproof Linen Fabric',
    dimensions: 'Sofa: 215 cm W | Chairs: 78 cm W | Table: 130 cm L',
    colors: [
      { name: 'Natural Teak / Oat Linen', hex: '#D6C9B4' },
      { name: 'Weathered Teak / Stone', hex: '#A79B8D' }
    ]
  },
  {
    id: 'fh-08',
    sku: 'FH-OD-604',
    name: 'Riviera Teak & Linen Patio Armchair',
    category: 'Outdoor Furniture',
    price: 690,
    oldPrice: null,
    badge: 'New Arrival',
    bestSeller: false,
    newArrival: true,
    rating: 4.7,
    reviews: 19,
    image: 'assets/images/prod-outdoor-chair.jpg',
    gallery: [
      'assets/images/prod-outdoor-chair.jpg',
      'assets/images/prod-outdoor.jpg',
      'assets/images/prod-outdoor-table.jpg'
    ],
    description: 'Rounded tactile armrests and an angled slatted backrest cradle deep outdoor cushions upholstered in breathable, stain-resistant performance bouclé.',
    material: 'Sustainably Harvested Grade-A Teak, Weatherproof Performance Bouclé',
    dimensions: '78 cm W × 82 cm D × 74 cm H',
    colors: [
      { name: 'Warm Teak / Cream', hex: '#DDD3C2' },
      { name: 'Warm Teak / Earth Taupe', hex: '#8F7B68' }
    ]
  },
  {
    id: 'fh-09',
    sku: 'FH-ST-408',
    name: 'Monolith Travertine Pedestal Side Table',
    category: 'Storage Furniture',
    price: 540,
    oldPrice: null,
    badge: 'New Arrival',
    bestSeller: false,
    newArrival: true,
    rating: 4.8,
    reviews: 25,
    image: 'assets/images/prod-travertine-side.jpg',
    gallery: [
      'assets/images/prod-travertine-side.jpg',
      'assets/images/hero-banner.jpg',
      'assets/images/prod-coffee-table.jpg'
    ],
    description: 'Interlocking cross-slabs of honed natural travertine support a rounded square top—ideal beside a reading chair, entryway console, or bedside.',
    material: '100% Solid Italian Travertine, Protective Matte Stone Sealer',
    dimensions: '46 cm W × 46 cm D × 52 cm H',
    colors: [
      { name: 'Warm Honey Travertine', hex: '#C8B08E' },
      { name: 'Ivory Travertine', hex: '#E8DFCE' }
    ]
  },
  {
    id: 'fh-10',
    sku: 'FH-DN-505',
    name: 'Nora Solid Oak Tripod Utility Stool',
    category: 'Dining Room',
    price: 260,
    oldPrice: null,
    badge: null,
    bestSeller: false,
    newArrival: false,
    rating: 4.8,
    reviews: 34,
    image: 'assets/images/prod-oak-stool.jpg',
    gallery: [
      'assets/images/prod-oak-stool.jpg',
      'assets/images/prod-sofa.jpg',
      'assets/images/prod-nightstand.jpg'
    ],
    description: 'A versatile three-legged solid oak perch with wedged mortise stretchers. Functions equally well as extra dining seating, a plant plinth, or an intimate bedside table.',
    material: 'Solid European Oak, Natural Hardwax Oil',
    dimensions: '36 cm Dia × 46 cm H',
    colors: [
      { name: 'Natural Oak', hex: '#C69F73' },
      { name: 'Charred Oak', hex: '#3B2C24' }
    ]
  },
  {
    id: 'fh-11',
    sku: 'FH-OF-208',
    name: 'Atelier Curved Bouclé Studio Settee',
    category: 'Office Furniture',
    price: 1480,
    oldPrice: 1680,
    badge: 'Seasonal Offer',
    bestSeller: false,
    newArrival: false,
    rating: 4.9,
    reviews: 17,
    image: 'assets/images/hero-banner.jpg',
    gallery: [
      'assets/images/hero-banner.jpg',
      'assets/images/prod-sofa.jpg',
      'assets/images/prod-lounge-chair.jpg'
    ],
    description: 'An organic crescent silhouette designed for creative studios, reception lounges, and serene home offices. Continuous back-to-arm curvature invites relaxed focus.',
    material: 'Kiln-Dried Beech Frame, Organic Cream Bouclé, Solid Oak Base',
    dimensions: '205 cm W × 90 cm D × 75 cm H',
    colors: [
      { name: 'Ivory Bouclé', hex: '#F3ECE0' },
      { name: 'Warm Clay', hex: '#9E7B66' }
    ]
  },
  {
    id: 'fh-12',
    sku: 'FH-BD-309',
    name: 'Solstice Slatted Teak Bench & Table',
    category: 'Bedroom',
    price: 520,
    oldPrice: null,
    badge: null,
    bestSeller: false,
    newArrival: true,
    rating: 4.7,
    reviews: 14,
    image: 'assets/images/prod-outdoor-table.jpg',
    gallery: [
      'assets/images/prod-outdoor-table.jpg',
      'assets/images/prod-outdoor.jpg',
      'assets/images/prod-bed.jpg'
    ],
    description: 'Precision-spaced solid wood slats with tapered turned legs—styled effortlessly at the foot of a platform bed, in a sunlit conservatory, or on a covered terrace.',
    material: 'Kiln-Dried Plantation Teak, Stainless Hardware, Natural Oil',
    dimensions: '130 cm L × 65 cm W × 38 cm H',
    colors: [
      { name: 'Golden Teak', hex: '#B98D5B' },
      { name: 'Smoked Walnut', hex: '#5D4037' }
    ]
  }
];

const TESTIMONIALS = [
  {
    name: 'Elena Vance',
    location: 'Portland, OR',
    product: 'Solvay Organic Bouclé Sofa',
    quote: 'The oak frame and bouclé weave feel extraordinary in person. It anchored our entire living room in warm, calm texture without feeling bulky.'
  },
  {
    name: 'Marcus & Priya Nair',
    location: 'Austin, TX',
    product: 'Haven Solid Oak Platform Bed',
    quote: 'Zero squeaks, flawless joinery, and the white-glove delivery team assembled everything in under thirty minutes. Truly heirloom quality.'
  },
  {
    name: 'Claire Beaumont',
    location: 'Seattle, WA',
    product: 'Aura Travertine Coffee Table',
    quote: 'The natural travertine veining is gorgeous and the fluted oak base adds sculptural warmth. Every guest asks where we found it.'
  }
];

function getProductById(id) {
  return PRODUCTS.find((p) => p.id === id) || null;
}

function formatCurrency(amount) {
  return '$' + Number(amount).toLocaleString('en-US', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  });
}
