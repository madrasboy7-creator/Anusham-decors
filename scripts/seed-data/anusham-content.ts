export interface SeedSpec {
  label: string;
  value: string;
}

export interface SeedCategory {
  slug: string;
  name: string;
  short_name: string;
  catalogue_page: 1 | 2;
  description: string;
  specifications: SeedSpec[];
  cover_image_url: string;
  cover_image_alt: string;
  related_service_slug: string;
  is_featured: boolean;
  sort_order: number;
  items: {
    slug: string;
    title: string;
    caption: string;
    image_url: string;
    thumbnail_url: string;
    image_alt: string;
    is_partial_asset?: boolean;
    sort_order: number;
  }[];
}

export interface SeedService {
  slug: string;
  number_label: string;
  title: string;
  short_title: string;
  description: string;
  additional_note: string | null;
  specifications: SeedSpec[];
  image_url: string;
  image_alt: string;
  related_category_slug: string | null;
  related_catalogue_page: 1 | 2 | null;
  enquiry_product_name: string;
  sort_order: number;
}

export const SITE_SETTINGS_SEED = {
  singleton_key: "default",
  business_name: "Anusham Decors",
  associated_brand: "Nekha Blinds",
  associated_brand_note:
    "Printed Roller Blinds, Wooden Venetian Blinds & Triple Shade Blinds.",
  established_year: 2012,
  tagline: "Commitment in Quality Service",
  contact_person: "C. Mohan",
  leadership_role: "Founder & Leadership",
  phone_display: "+91-96294 44441",
  phone_raw: "+919629444441",
  whatsapp_number: "919629444441",
  address: null as string | null,
  email: null as string | null,
  business_hours: null as string | null,
  footer_description:
    "Manufacturer and supplier of designer window coverings, curtains, wallpapers, exterior awnings, flooring and upholstery across South India and Goa.",
  copyright_name: "Anusham Decors",
  brand_logo_url: "/images/brand/anusham-logo-official.png",
  associated_brand_logo_url: "/images/brand/nekha.jpg",
  social_links: {} as Record<string, string>,
};

export const PAGE_SECTIONS_SEED = [
  {
    page_slug: "home",
    section_key: "hero",
    eyebrow: "Established in the year 2012",
    title: "Anusham Decors",
    subtitle: "Commitment in Quality Service.",
    body: "Full range of innovative window covering products for homes, offices, hotels, commercial entities, hospitality industry, residences, shops and hospitals.",
    secondary_body: null,
    quote: null,
    image_url: "/images/big/ts2.jpg",
    image_alt: "Triple shade blinds by Anusham Decors",
    cta_label: "View Products",
    cta_href: "/products",
    secondary_cta_label: "Contact Us",
    secondary_cta_href: "/contact",
    metadata: {
      aside_label: "Nekha Blinds",
      aside_text:
        "Printed Roller Blinds, Wooden Venetian Blinds & Triple Shade Blinds.",
    },
    sort_order: 1,
    is_published: true,
  },
  {
    page_slug: "home",
    section_key: "intro",
    eyebrow: "Welcome to Anusham Decors",
    title: "Manufacturer & Supplier of Designer Window Blinds",
    subtitle: null,
    body: "Anusham Decors offers you a full range of innovative window covering products. Our range of products includes Vertical Blinds, Roller Blinds (Plain/Printed), Wallpaper, Curtains, Wooden Venetian Blinds, Bamboo Blinds, Roman Blinds, Zebra & Triple Shade Blinds, PVC Exterior Blinds, Monsoon Blinds, Cellular Blinds (Honeycomb), Upholstery (Sofa fabric), Garden Umbrella, Awnings, Wooden Flooring, Vinyl Flooring and Carpets. Our products give you the latest window fashion for your home and offices. Our window dressing range is well known in the market for quality products and continuous innovations, adding a touch of elegance to your decor.",
    secondary_body:
      "Anusham Decors introduces itself as a prominent manufacturer and supplier of a wide range of products including designer window blinds. These products are widely used in places like corporate offices, hotels, commercial entities, the hospitality industry, residences, shops and hospitals. We execute projects in Chennai, Trichy, Salem, Tanjore, Pondicherry, Ooty, Kodaikanal, Yercaud, Bangalore, Goa, Hyderabad, Tirupati, Cochin and Trivandrum.",
    quote: null,
    image_url: "/images/big/wv4.jpg",
    image_alt: "Wooden venetian blinds by Anusham Decors",
    cta_label: "About Us",
    cta_href: "/about",
    secondary_cta_label: null,
    secondary_cta_href: null,
    metadata: {
      caption_left: "Wooden Venetian Blinds",
      caption_right: "Anusham Decors",
    },
    sort_order: 2,
    is_published: true,
  },
  {
    page_slug: "home",
    section_key: "featured_products",
    eyebrow: "Products",
    title: "Featured Window Coverings",
    subtitle:
      "From our Vertical Blinds, Roller Blinds, Wooden Venetian Blinds, Zebra Blinds, Curtains and Wallpaper collections.",
    body: null,
    secondary_body: null,
    quote: null,
    image_url: null,
    image_alt: null,
    cta_label: "View Products",
    cta_href: "/products",
    secondary_cta_label: null,
    secondary_cta_href: null,
    metadata: {},
    sort_order: 3,
    is_published: true,
  },
  {
    page_slug: "home",
    section_key: "interlude",
    eyebrow: null,
    title: null,
    subtitle: null,
    body: null,
    secondary_body: null,
    quote:
      "Our motive is to provide our customers quality and durability combined with aesthetics.",
    image_url: "/images/big/ts3.jpg",
    image_alt: "Triple shade blinds installed in a modern room",
    cta_label: null,
    cta_href: null,
    secondary_cta_label: null,
    secondary_cta_href: null,
    metadata: {},
    sort_order: 4,
    is_published: true,
  },
  {
    page_slug: "home",
    section_key: "range_overview",
    eyebrow: "Services",
    title: "Range of Products & Services",
    subtitle: "All product categories listed on Anusham Decors.",
    body: null,
    secondary_body: null,
    quote: null,
    image_url: null,
    image_alt: null,
    cta_label: "View Services",
    cta_href: "/services",
    secondary_cta_label: null,
    secondary_cta_href: null,
    metadata: {
      groups: [
        {
          index: "01",
          title: "Window Blinds",
          items: [
            "Vertical Blinds & Roller Blinds (Plain/Printed)",
            "Wooden Venetian Blinds & Bamboo Blinds",
            "Wooden Roller Blinds & Roman Blinds",
            "Zebra, Cellular & Triple Shade Blinds",
          ],
          linkLabel: "Window Blinds Catalogue",
          linkHref: "/products",
        },
        {
          index: "02",
          title: "Exterior & Screening",
          items: [
            "PVC Exterior Blinds & Monsoon Blinds",
            "Polycarbonate Sheet & Retractable Awnings",
            "Mosquito Net (Rollup System & Frame Type)",
            "Sun Control Film, Frosted Sticker & Garden Umbrella",
          ],
          linkLabel: "Decor & Exterior Catalogue",
          linkHref: "/products/decor-exterior",
        },
        {
          index: "03",
          title: "Walls, Floors & Fabric",
          items: [
            "Curtains & Wallpaper",
            "Wooden Flooring (Laminate Floors)",
            "Vinyl Flooring",
            "Carpet (Wall to Wall) & Upholstery (Sofa fabric)",
          ],
          linkLabel: "All 18 Specifications",
          linkHref: "/services",
        },
      ],
    },
    sort_order: 5,
    is_published: true,
  },
  {
    page_slug: "about",
    section_key: "profile",
    eyebrow: "Anusham Decors",
    title: "Manufacturer & Supplier of Window Coverings",
    subtitle: null,
    body: "Anusham Decors introduces itself as a prominent manufacturer and supplier of a wide range of products including designer window blinds. These products are widely used in a number of places like corporate offices, hotels, commercial entities, the hospitality industry, residences, shops and hospitals. We execute projects in Chennai, Trichy, Salem, Tanjore, Pondicherry, Ooty, Kodaikanal, Yercaud, Bangalore, Goa, Hyderabad, Tirupati, Cochin and Trivandrum.",
    secondary_body:
      "We are a professionally managed company engaged in manufacturing and supplying a vast range of window coverings to satisfy the needs of our valuable clients. We have been providing our customers with quality products and superior services, earning a strong reputation. Putting our best efforts to match the changing trends and tastes of our clients, our range encompasses a variety of blinds, curtains, wallpapers and flooring.",
    quote: null,
    image_url: "/images/big/w3.jpg",
    image_alt: "Bamboo blinds by Anusham Decors",
    cta_label: null,
    cta_href: null,
    secondary_cta_label: null,
    secondary_cta_href: null,
    metadata: {
      caption_left: "Bamboo Blinds",
      caption_right: "Anusham Decors",
    },
    sort_order: 1,
    is_published: true,
  },
  {
    page_slug: "about",
    section_key: "motive_leadership",
    eyebrow: "Established in 2012",
    title: "Our Motive & Leadership",
    subtitle: null,
    body: "Our motive is to provide our customers quality and durability combined with aesthetics.",
    secondary_body:
      "Established in the year 2012, under the leadership of C. Mohan, we have carved our niche in the field of window dressing.",
    quote: null,
    image_url: "/images/big/cb3.jpg",
    image_alt: "Cellular blinds by Anusham Decors",
    cta_label: null,
    cta_href: null,
    secondary_cta_label: null,
    secondary_cta_href: null,
    metadata: {
      leader_name: "C. Mohan",
      leader_initials: "CM",
      leader_role: "Founder & Leadership",
    },
    sort_order: 2,
    is_published: true,
  },
  {
    page_slug: "contact",
    section_key: "header",
    eyebrow: "Direct Enquiry",
    title: "Contact Us",
    subtitle: "Send your requirement directly to Anusham Decors.",
    body: "Submit your enquiry below and we will record it securely and prepare a pre-filled WhatsApp message addressed directly to +91-96294 44441.",
    secondary_body: null,
    quote: null,
    image_url: null,
    image_alt: null,
    cta_label: null,
    cta_href: null,
    secondary_cta_label: null,
    secondary_cta_href: null,
    metadata: {},
    sort_order: 1,
    is_published: true,
  },
];

export const PRINCIPLES_SEED = [
  {
    number_label: "01",
    title: "Quality",
    description:
      "Design selection and choice of materials, components & assembly, and installation — these are the main principles of Anusham Decors, graded in terms of functional quality.",
    sort_order: 1,
  },
  {
    number_label: "02",
    title: "Innovation",
    description:
      "With a constant eye on market evolutions, we constantly offer improved solutions both in terms of aesthetics and durability, with care for concreteness and reliability.",
    sort_order: 2,
  },
  {
    number_label: "03",
    title: "Design",
    description:
      "Aesthetics and choice of design go together for today's market, for which we provide our customers with the best choice of materials suited to any taste with respect to durability.",
    sort_order: 3,
  },
  {
    number_label: "04",
    title: "Precision",
    description:
      "Experience as specialists in window covering and interior products helps us improve our products and train our technicians & installers to guarantee precision for all commercial and residential projects.",
    sort_order: 4,
  },
  {
    number_label: "05",
    title: "Presentation",
    description:
      "In today's modern world, presentation of products is key to success, and we take this seriously as shown through our samples and swatches.",
    sort_order: 5,
  },
];

export const SERVICE_REGIONS_SEED = [
  { name: "Chennai", state_region: "Tamil Nadu", sort_order: 1 },
  { name: "Trichy", state_region: "Tamil Nadu", sort_order: 2 },
  { name: "Salem", state_region: "Tamil Nadu", sort_order: 3 },
  { name: "Tanjore", state_region: "Tamil Nadu", sort_order: 4 },
  { name: "Pondicherry", state_region: "Puducherry", sort_order: 5 },
  { name: "Ooty", state_region: "Tamil Nadu", sort_order: 6 },
  { name: "Kodaikanal", state_region: "Tamil Nadu", sort_order: 7 },
  { name: "Yercaud", state_region: "Tamil Nadu", sort_order: 8 },
  { name: "Bangalore", state_region: "Karnataka", sort_order: 9 },
  { name: "Goa", state_region: "Goa", sort_order: 10 },
  { name: "Hyderabad", state_region: "Telangana", sort_order: 11 },
  { name: "Tirupati", state_region: "Andhra Pradesh", sort_order: 12 },
  { name: "Cochin", state_region: "Kerala", sort_order: 13 },
  { name: "Trivandrum", state_region: "Kerala", sort_order: 14 },
];

export const CLIENT_LOGOS_SEED = [
  { name: "Aavin", logo_url: "/images/clients/c1.jpg", alt_text: "Aavin", sort_order: 1 },
  { name: "Punjab National Bank", logo_url: "/images/clients/c2.jpg", alt_text: "Punjab National Bank", sort_order: 2 },
  { name: "Trimble", logo_url: "/images/clients/c3.jpg", alt_text: "Trimble", sort_order: 3 },
  { name: "KCG College of Technology", logo_url: "/images/clients/c4.jpg", alt_text: "KCG College of Technology", sort_order: 4 },
  { name: "Hindustan University", logo_url: "/images/clients/c5.jpg", alt_text: "Hindustan University", sort_order: 5 },
  { name: "Vel Tech Engineering College", logo_url: "/images/clients/c6.jpg", alt_text: "Vel Tech Engineering College", sort_order: 6 },
  { name: "Matrix Business Centre", logo_url: "/images/clients/c7.jpg", alt_text: "Matrix Business Centre", sort_order: 7 },
  { name: "Khivraj", logo_url: "/images/clients/c8.jpg", alt_text: "Khivraj", sort_order: 8 },
  { name: "Hotel Accord Puducherry", logo_url: "/images/clients/c9.jpg", alt_text: "Hotel Accord Puducherry", sort_order: 9 },
  { name: "Hotel Grand Tiara", logo_url: "/images/clients/c10.jpg", alt_text: "Hotel Grand Tiara", sort_order: 10 },
  { name: "Grand Residence", logo_url: "/images/clients/c11.jpg", alt_text: "Grand Residence", sort_order: 11 },
  { name: "Ideal Group of Resorts", logo_url: "/images/clients/c12.jpg", alt_text: "Ideal Group of Resorts", sort_order: 12 },
  { name: "E Hotel Chennai", logo_url: "/images/clients/c13.jpg", alt_text: "E Hotel Chennai", sort_order: 13 },
  { name: "Hotel Shree Bhavan", logo_url: "/images/clients/c14.jpg", alt_text: "Hotel Shree Bhavan", sort_order: 14 },
  { name: "Mahindra World City", logo_url: "/images/clients/c15.jpg", alt_text: "Mahindra World City", sort_order: 15 },
  { name: "Ford", logo_url: "/images/clients/c16.jpg", alt_text: "Ford", sort_order: 16 },
  { name: "CS 123 Health Studio", logo_url: "/images/clients/c17.jpg", alt_text: "CS 123 Health Studio", sort_order: 17 },
  { name: "Rich India", logo_url: "/images/clients/c18.jpg", alt_text: "Rich India", sort_order: 18 },
  { name: "Phoenix MarketCity", logo_url: "/images/clients/c19.jpg", alt_text: "Phoenix MarketCity", sort_order: 19 },
  { name: "Radha Hometel Bengaluru", logo_url: "/images/clients/c20.jpg", alt_text: "Radha Hometel Bengaluru", sort_order: 20 },
];

export const PRODUCT_CATEGORIES_SEED: SeedCategory[] = [
  // ---- PAGE 1: Window Blinds (7 Categories, 31 Valid Photos) ----
  {
    slug: "vertical-blinds",
    name: "Vertical Blinds",
    short_name: "Vertical",
    catalogue_page: 1,
    description:
      "Vertical blinds are practical, stylish and offer great control over how much light is filtered into a room.",
    specifications: [
      { label: "Head rail", value: "42mm x 35mm box section of aluminium alloy to ensure strength, rigidity and smooth operation." },
      { label: "Spacer", value: "80 mm spacers for perfect closure with fabric overlap of 20 mm." },
      { label: "Components", value: "Superior mechanism and components from Taiwan." },
      { label: "Fabric", value: "Translucent, Blackout, Dim-out and fire-retardant fabrics (100 mm width)." },
    ],
    cover_image_url: "/images/big/v1.jpg",
    cover_image_alt: "Vertical blinds installed in an office",
    related_service_slug: "vertical-blinds",
    is_featured: true,
    sort_order: 1,
    items: [1, 2, 5].map((n, i) => ({
      slug: `vertical-blinds-design-${n}`,
      title: `Vertical Blinds — Design ${n}`,
      caption: `Vertical Blinds — Design ${n}`,
      image_url: `/images/big/v${n}.jpg`,
      thumbnail_url: `/images/small/v${n}.jpg`,
      image_alt: `Vertical Blinds — Design ${n} by Anusham Decors`,
      sort_order: i + 1,
    })),
  },
  {
    slug: "roller-blinds",
    name: "Roller Blinds",
    short_name: "Roller",
    catalogue_page: 1,
    description:
      "Wide range of Roller Blinds with a choice of Translucent, Blackout, Sunscreen, Dim-out, Glass fiber and PVC screen fabrics to suit any interiors.",
    specifications: [
      { label: "Operation", value: "Manual and Motorised (Somfy from France)." },
      { label: "Fabric choices", value: "Translucent, Blackout, Sunscreen, Dim-out, Glass fiber and PVC screen." },
      { label: "Printed collections", value: "Nekha Blinds floral, abstract, Blackout, Translucent and sheer fabrics." },
    ],
    cover_image_url: "/images/big/rb1.jpg",
    cover_image_alt: "Roller blinds installed in an office",
    related_service_slug: "roller-blinds",
    is_featured: true,
    sort_order: 2,
    items: [1, 2, 4, 5].map((n, i) => ({
      slug: `roller-blinds-design-${n}`,
      title: `Roller Blinds — Design ${n}`,
      caption: `Roller Blinds — Design ${n}`,
      image_url: `/images/big/rb${n}.jpg`,
      thumbnail_url: `/images/small/rb${n}.jpg`,
      image_alt: `Roller Blinds — Design ${n} by Anusham Decors`,
      sort_order: i + 1,
    })),
  },
  {
    slug: "wooden-roller-bamboo",
    name: "Wooden Roller Blinds & Bamboo Blinds",
    short_name: "Wooden & Bamboo",
    catalogue_page: 1,
    description:
      "Natural bamboo and woven wood roller blinds prepared from superior raw materials, creating a warm aesthetic look alongside practical sun control.",
    specifications: [
      { label: "Widths available", value: "4', 5' & 6' in multiple shades." },
      { label: "Operation", value: "Manual and motorised." },
    ],
    cover_image_url: "/images/big/w3.jpg",
    cover_image_alt: "Wooden roller and bamboo blinds by Anusham Decors",
    related_service_slug: "bamboo-blinds",
    is_featured: false,
    sort_order: 3,
    items: [1, 2, 3, 4, 5].map((n, i) => ({
      slug: `wooden-roller-bamboo-design-${n}`,
      title: `Wooden Roller & Bamboo Blinds — Design ${n}`,
      caption: `Wooden Roller Blinds & Bamboo Blinds — Design ${n}`,
      image_url: `/images/big/w${n}.jpg`,
      thumbnail_url: `/images/small/w${n}.jpg`,
      image_alt: `Wooden Roller Blinds & Bamboo Blinds — Design ${n} by Anusham Decors`,
      sort_order: i + 1,
    })),
  },
  {
    slug: "wooden-venetian-blinds",
    name: "Wooden Venetian Blinds",
    short_name: "Wooden Venetian",
    catalogue_page: 1,
    description:
      "Nekha Blinds offers Wooden Venetian Blinds with 35 & 50 mm wide slats, available with standard cord and motorised systems.",
    specifications: [
      { label: "Slat widths", value: "35 mm & 50 mm wide slats." },
      { label: "Operation", value: "Standard cord operation as well as motorised system." },
    ],
    cover_image_url: "/images/big/wv2.jpg",
    cover_image_alt: "Wooden venetian blinds on corner windows",
    related_service_slug: "wooden-venetian-blinds",
    is_featured: true,
    sort_order: 4,
    items: [1, 2, 3, 4, 5].map((n, i) => ({
      slug: `wooden-venetian-blinds-design-${n}`,
      title: `Wooden Venetian Blinds — Design ${n}`,
      caption: `Wooden Venetian Blinds — Design ${n}`,
      image_url: `/images/big/wv${n}.jpg`,
      thumbnail_url: `/images/small/wv${n}.jpg`,
      image_alt: `Wooden Venetian Blinds — Design ${n} by Anusham Decors`,
      sort_order: i + 1,
    })),
  },
  {
    slug: "zebra-blinds",
    name: "Zebra Blinds",
    short_name: "Zebra",
    catalogue_page: 1,
    description:
      "Tilt the blinds for warmly diffused light throughout the room; tilt again for privacy without total darkness.",
    specifications: [
      { label: "Light control", value: "Dual-layer sheer and solid vanes for diffused daylight or privacy." },
      { label: "Head rail", value: "Compact designer head rail for clean retraction." },
    ],
    cover_image_url: "/images/big/zb3.jpg",
    cover_image_alt: "Zebra blinds",
    related_service_slug: "zebra-blinds",
    is_featured: true,
    sort_order: 5,
    items: [1, 2, 3, 4].map((n, i) => ({
      slug: `zebra-blinds-design-${n}`,
      title: `Zebra Blinds — Design ${n}`,
      caption: n === 4 ? "Zebra Blinds — Design 4 (Archive preview)" : `Zebra Blinds — Design ${n}`,
      image_url: n === 4 ? "/images/small/zb4.jpg" : `/images/big/zb${n}.jpg`,
      thumbnail_url: `/images/small/zb${n}.jpg`,
      image_alt: `Zebra Blinds — Design ${n} by Anusham Decors`,
      is_partial_asset: n === 4,
      sort_order: i + 1,
    })),
  },
  {
    slug: "cellular-blinds",
    name: "Cellular Blinds",
    short_name: "Cellular",
    catalogue_page: 1,
    description:
      "Honeycomb cellular blinds offering structured insulation, soft light diffusion and refined architectural lines.",
    specifications: [
      { label: "Style", value: "Honeycomb cellular construction." },
    ],
    cover_image_url: "/images/big/cb3.jpg",
    cover_image_alt: "Cellular blinds by Anusham Decors",
    related_service_slug: "triple-shade-blinds",
    is_featured: false,
    sort_order: 6,
    items: [1, 2, 3, 4, 5].map((n, i) => ({
      slug: `cellular-blinds-design-${n}`,
      title: `Cellular Blinds — Design ${n}`,
      caption: `Cellular Blinds — Design ${n}`,
      image_url: `/images/big/cb${n}.jpg`,
      thumbnail_url: `/images/small/cb${n}.jpg`,
      image_alt: `Cellular Blinds — Design ${n} by Anusham Decors`,
      sort_order: i + 1,
    })),
  },
  {
    slug: "triple-shade-blinds",
    name: "Triple Shade Blinds",
    short_name: "Triple Shade",
    catalogue_page: 1,
    description:
      "Nekha Triple Shade Blinds are as light as silk, as decorative as a curtain and as practical as a venetian blind.",
    specifications: [
      { label: "Operation", value: "Manual and motorised." },
      { label: "Applications", value: "Suitable for both residential and commercial spaces." },
    ],
    cover_image_url: "/images/big/ts2.jpg",
    cover_image_alt: "Triple shade blinds by Anusham Decors",
    related_service_slug: "triple-shade-blinds",
    is_featured: false,
    sort_order: 7,
    items: [1, 2, 3, 4, 5].map((n, i) => ({
      slug: `triple-shade-blinds-design-${n}`,
      title: `Triple Shade Blinds — Design ${n}`,
      caption: `Triple Shade Blinds — Design ${n}`,
      image_url: `/images/big/ts${n}.jpg`,
      thumbnail_url: `/images/small/ts${n}.jpg`,
      image_alt: `Triple Shade Blinds — Design ${n} by Anusham Decors`,
      sort_order: i + 1,
    })),
  },

  // ---- PAGE 2: Curtains, Decor & Exterior (9 Categories, 40 Valid Photos) ----
  {
    slug: "curtains",
    name: "Curtains",
    short_name: "Curtains",
    catalogue_page: 2,
    description:
      "Anusham Decors offers a wide range of Curtain fabrics in classic and modern styles to order.",
    specifications: [
      { label: "Styles", value: "Classic and modern curtain fabrics made to order." },
    ],
    cover_image_url: "/images/big/c4.jpg",
    cover_image_alt: "Curtains by Anusham Decors",
    related_service_slug: "curtains",
    is_featured: true,
    sort_order: 8,
    items: [
      {
        slug: "curtains-design-1",
        title: "Curtains — Design 1",
        caption: "Curtains — Design 1",
        image_url: "/images/big/c3.JPG",
        thumbnail_url: "/images/small/c3.jpg",
        image_alt: "Curtains — Design 1 by Anusham Decors",
        sort_order: 1,
      },
      {
        slug: "curtains-design-4",
        title: "Curtains — Design 4",
        caption: "Curtains — Design 4",
        image_url: "/images/big/c4.jpg",
        thumbnail_url: "/images/small/c4.jpg",
        image_alt: "Curtains — Design 4 by Anusham Decors",
        sort_order: 2,
      },
    ],
  },
  {
    slug: "wallpaper",
    name: "Wallpaper",
    short_name: "Wallpaper",
    catalogue_page: 2,
    description:
      "Vinyl wallpaper — 100% washable, colourfast, dust repellent and weather resistant, with 10,000 designs.",
    specifications: [
      { label: "Material", value: "Vinyl wallpaper — 100% washable, colourfast, dust repellent and weather resistant." },
      { label: "Product life", value: "7–8 years." },
      { label: "Designs", value: "10,000 designs spanning 3D, floral, plain and kids collections (including Disney characters)." },
    ],
    cover_image_url: "/images/big/wp5.jpg",
    cover_image_alt: "Wallpaper by Anusham Decors",
    related_service_slug: "wallpaper",
    is_featured: true,
    sort_order: 9,
    items: [1, 2, 3, 4, 5].map((n, i) => ({
      slug: `wallpaper-design-${n}`,
      title: `Wallpaper — Design ${n}`,
      caption: n === 1 ? "Wallpaper — Design 1 (Archive preview)" : `Wallpaper — Design ${n}`,
      image_url: n === 1 ? "/images/small/wp1.jpg" : `/images/big/wp${n}.jpg`,
      thumbnail_url: `/images/small/wp${n}.jpg`,
      image_alt: `Wallpaper — Design ${n} by Anusham Decors`,
      is_partial_asset: n === 1,
      sort_order: i + 1,
    })),
  },
  {
    slug: "roman-blinds",
    name: "Roman Blinds",
    short_name: "Roman Blinds",
    catalogue_page: 2,
    description:
      "Simple and functional window dressings available in woven and natural fabrics, crafted from high quality components and hand-finished.",
    specifications: [
      { label: "Fabrics", value: "Woven and natural fabrics in clean, modern styles." },
    ],
    cover_image_url: "/images/big/rnb4.jpg",
    cover_image_alt: "Roman blinds by Anusham Decors",
    related_service_slug: "roman-blinds",
    is_featured: false,
    sort_order: 10,
    items: [1, 2, 4].map((n, i) => ({
      slug: `roman-blinds-design-${n}`,
      title: `Roman Blinds — Design ${n}`,
      caption: `Roman Blinds — Design ${n}`,
      image_url: `/images/big/rnb${n}.jpg`,
      thumbnail_url: `/images/small/rnb${n}.jpg`,
      image_alt: `Roman Blinds — Design ${n} by Anusham Decors`,
      sort_order: i + 1,
    })),
  },
  {
    slug: "mosquito-net",
    name: "Mosquito Net (Rollup System and Frame Type)",
    short_name: "Mosquito Net",
    catalogue_page: 2,
    description:
      "Innovative multi-touch insect screen systems built for wider openings, safety and everyday convenience.",
    specifications: [
      { label: "Formats", value: "Roll-up system and frame type insect screens." },
    ],
    cover_image_url: "/images/big/mn2.jpg",
    cover_image_alt: "Mosquito net rollup system and frame type",
    related_service_slug: "mosquito-net",
    is_featured: false,
    sort_order: 11,
    items: [1, 2, 3, 4, 5].map((n, i) => ({
      slug: `mosquito-net-design-${n}`,
      title: `Mosquito Net — Design ${n}`,
      caption: `Mosquito Net (Rollup System and Frame Type) — Design ${n}`,
      image_url: `/images/big/mn${n}.jpg`,
      thumbnail_url: `/images/small/mn${n}.jpg`,
      image_alt: `Mosquito Net (Rollup System and Frame Type) — Design ${n} by Anusham Decors`,
      sort_order: i + 1,
    })),
  },
  {
    slug: "pvc-monsoon-blinds",
    name: "PVC Exterior Blinds & Monsoon Blinds",
    short_name: "PVC & Monsoon",
    catalogue_page: 2,
    description:
      "Exterior transparent PVC blinds designed to shield your inner porch, balcony or sit-out from rain and wind without losing the natural view.",
    specifications: [
      { label: "Sheet thickness", value: "5 mm thick transparent PVC sheet." },
      { label: "Hardware", value: "Stainless steel and nylon components; anodized aluminium head rail and ribs." },
    ],
    cover_image_url: "/images/big/pvc1.jpg",
    cover_image_alt: "PVC exterior and monsoon blinds",
    related_service_slug: "monsoon-blinds",
    is_featured: false,
    sort_order: 12,
    items: [1, 2, 3, 4, 5].map((n, i) => ({
      slug: `pvc-monsoon-blinds-design-${n}`,
      title: `PVC Exterior & Monsoon Blinds — Design ${n}`,
      caption: `PVC Exterior Blinds & Monsoon Blinds — Design ${n}`,
      image_url: `/images/big/pvc${n}.jpg`,
      thumbnail_url: `/images/small/pvc${n}.jpg`,
      image_alt: `PVC Exterior Blinds & Monsoon Blinds — Design ${n} by Anusham Decors`,
      sort_order: i + 1,
    })),
  },
  {
    slug: "flooring",
    name: "Wooden Flooring & Vinyl Flooring",
    short_name: "Flooring",
    catalogue_page: 2,
    description:
      "Laminate wooden flooring and decorative vinyl flooring solutions for residences, offices, shops and hotels.",
    specifications: [
      { label: "Laminate layers", value: "4 primary layers bonded under pressure over HDF core." },
      { label: "Applications", value: "Housing, stores, shops, offices and hotels." },
    ],
    cover_image_url: "/images/big/wf1.jpg",
    cover_image_alt: "Wooden and vinyl flooring by Anusham Decors",
    related_service_slug: "wooden-flooring",
    is_featured: false,
    sort_order: 13,
    items: [
      ...[1, 2, 3].map((n, i) => ({
        slug: `wooden-flooring-design-${n}`,
        title: `Wooden Flooring — Design ${n}`,
        caption: `Wooden Flooring & Vinyl Flooring — Design ${n}`,
        image_url: `/images/big/wf${n}.jpg`,
        thumbnail_url: `/images/small/wf${n}.jpg`,
        image_alt: `Wooden Flooring & Vinyl Flooring — Design ${n} by Anusham Decors`,
        sort_order: i + 1,
      })),
      ...[1, 2].map((n, i) => ({
        slug: `vinyl-flooring-design-${n}`,
        title: `Vinyl Flooring — Design ${n}`,
        caption: `Wooden Flooring & Vinyl Flooring — Design ${i + 4}`,
        image_url: `/images/big/vf${n}.jpg`,
        thumbnail_url: `/images/small/vf${n}.jpg`,
        image_alt: `Wooden Flooring & Vinyl Flooring — Design ${i + 4} by Anusham Decors`,
        sort_order: i + 4,
      })),
    ],
  },
  {
    slug: "awnings",
    name: "Custom Made Awnings (Polycarbonate & Acrylic Fabric)",
    short_name: "Awnings",
    catalogue_page: 2,
    description:
      "Custom fixed polycarbonate awnings and retractable acrylic fabric awnings engineered for exterior durability.",
    specifications: [
      { label: "Arm sizes", value: "5 feet to 12 feet (1.5m – 3.5m)." },
      { label: "Retractable frame", value: "5' – 7' (1.5m – 3.5m)." },
      { label: "Warranty", value: "3 years* warranty on aluminium components." },
    ],
    cover_image_url: "/images/big/aw1.jpg",
    cover_image_alt: "Custom made polycarbonate and acrylic fabric awnings",
    related_service_slug: "retractable-awnings",
    is_featured: false,
    sort_order: 14,
    items: [
      ...[1, 2].map((n, i) => ({
        slug: `polycarbonate-awning-design-${n}`,
        title: `Polycarbonate Awning — Design ${n}`,
        caption: `Custom Made Awnings (Polycarbonate & Acrylic Fabric) — Design ${n}`,
        image_url: `/images/big/pc${n}.jpg`,
        thumbnail_url: `/images/small/pc${n}.jpg`,
        image_alt: `Custom Made Awnings (Polycarbonate & Acrylic Fabric) — Design ${n} by Anusham Decors`,
        sort_order: i + 1,
      })),
      ...[1, 2, 3].map((n, i) => ({
        slug: `acrylic-awning-design-${n}`,
        title: `Retractable Fabric Awning — Design ${n}`,
        caption: `Custom Made Awnings (Polycarbonate & Acrylic Fabric) — Design ${i + 3}`,
        image_url: `/images/big/aw${n}.jpg`,
        thumbnail_url: `/images/small/aw${n}.jpg`,
        image_alt: `Custom Made Awnings (Polycarbonate & Acrylic Fabric) — Design ${i + 3} by Anusham Decors`,
        sort_order: i + 3,
      })),
    ],
  },
  {
    slug: "sun-control-film",
    name: "Sun Control Film and Frosted Sticker",
    short_name: "Sun Film",
    catalogue_page: 2,
    description:
      "Sun control window films and decorative frosted glass stickers for offices, storefronts and homes.",
    specifications: [],
    cover_image_url: "/images/big/sf1.jpg",
    cover_image_alt: "Sun control film and frosted sticker applications",
    related_service_slug: "monsoon-blinds",
    is_featured: false,
    sort_order: 15,
    items: [1, 2, 3, 4, 5].map((n, i) => ({
      slug: `sun-control-film-design-${n}`,
      title: `Sun Control Film & Frosted Sticker — Design ${n}`,
      caption: `Sun Control Film and Frosted Sticker — Design ${n}`,
      image_url: `/images/big/sf${n}.jpg`,
      thumbnail_url: `/images/small/sf${n}.jpg`,
      image_alt: `Sun Control Film and Frosted Sticker — Design ${n} by Anusham Decors`,
      sort_order: i + 1,
    })),
  },
  {
    slug: "sofa-upholstery",
    name: "Sofa Upholstery",
    short_name: "Upholstery",
    catalogue_page: 2,
    description:
      "Plush upholstery fabrics designed to pair harmoniously with draperies — spanning cotton, silk and blended woven jacquards.",
    specifications: [
      { label: "Materials", value: "Cotton, silk, blended fabrics, woven jacquards and pre-fused tussah silks." },
    ],
    cover_image_url: "/images/big/so2.jpg",
    cover_image_alt: "Sofa upholstery fabrics by Anusham Decors",
    related_service_slug: "upholstery",
    is_featured: false,
    sort_order: 16,
    items: [1, 2, 3, 4, 5].map((n, i) => ({
      slug: `sofa-upholstery-design-${n}`,
      title: `Sofa Upholstery — Design ${n}`,
      caption: `Sofa Upholstery — Design ${n}`,
      image_url: `/images/big/so${n}.jpg`,
      thumbnail_url: `/images/small/so${n}.jpg`,
      image_alt: `Sofa Upholstery — Design ${n} by Anusham Decors`,
      sort_order: i + 1,
    })),
  },
];

export const SERVICES_SEED: SeedService[] = [
  {
    slug: "vertical-blinds",
    number_label: "01",
    title: "Vertical Blinds",
    short_title: "Vertical Blinds",
    description:
      "Anusham Decors Vertical Blinds offer design freedom and play a vital role in defining the overall look of your office and home. Practical and stylish, they offer great control over how much light is filtered into a room.",
    additional_note: null,
    specifications: [
      { label: "Head rail", value: "42mm x 35mm box section of aluminium alloy to ensure strength, rigidity and smooth operation." },
      { label: "Spacer", value: "80 mm spacers for perfect closure with fabric overlap of 20 mm." },
      { label: "Components", value: "Superior mechanism and components from Taiwan." },
      { label: "Fabric", value: "Extensive range in Translucent, Blackout, Dim-out and fire-retardant fabrics (fabric width 100 mm)." },
    ],
    image_url: "/images/service/s1.jpg",
    image_alt: "Vertical blinds installed across wide office windows",
    related_category_slug: "vertical-blinds",
    related_catalogue_page: 1,
    enquiry_product_name: "Vertical Blinds",
    sort_order: 1,
  },
  {
    slug: "roller-blinds",
    number_label: "02",
    title: "Roller Blinds (Plain & Printed)",
    short_title: "Roller Blinds (Plain & Printed)",
    description:
      "A wide range of roller blinds with a choice of Translucent, Blackout, Sunscreen, Dim-out, Glass fiber and PVC screen fabrics to suit any interior.",
    additional_note:
      "Printed roller collections from Nekha Blinds are available in floral, abstract, Blackout, Translucent and sheer fabrics.",
    specifications: [
      { label: "Operation", value: "Available in both Manual and Motorised (Somfy from France)." },
      { label: "Fabric choices", value: "Translucent, Blackout, Sunscreen, Dim-out, Glass fiber and PVC screen." },
    ],
    image_url: "/images/service/s2.jpg",
    image_alt: "Plain and printed roller blinds in a modern interior",
    related_category_slug: "roller-blinds",
    related_catalogue_page: 1,
    enquiry_product_name: "Roller Blinds (Plain & Printed)",
    sort_order: 2,
  },
  {
    slug: "bamboo-blinds",
    number_label: "03",
    title: "Bamboo Blinds",
    short_title: "Bamboo Blinds",
    description:
      "Natural bamboo blinds prepared from superior bamboo raw material, neatly knitted with cord. Designed to create a warm aesthetic look alongside practical sun control that blends smoothly with interior finishes.",
    additional_note: null,
    specifications: [
      { label: "Widths available", value: "4', 5' & 6' in multiple shades." },
      { label: "Operation", value: "Manual and motorised." },
    ],
    image_url: "/images/service/bamboo.jpg",
    image_alt: "Natural knitted bamboo blinds",
    related_category_slug: "wooden-roller-bamboo",
    related_catalogue_page: 1,
    enquiry_product_name: "Bamboo Blinds",
    sort_order: 3,
  },
  {
    slug: "wooden-venetian-blinds",
    number_label: "04",
    title: "Wooden Venetian Blinds",
    short_title: "Wooden Venetian Blinds",
    description:
      "Nekha Blinds offers Wooden Venetian Blinds in inspiring colours suited to different interior styles and trends.",
    additional_note: null,
    specifications: [
      { label: "Slat widths", value: "35 mm & 50 mm wide slats." },
      { label: "Operation", value: "Standard cord operation as well as a motorised system for added comfort and control." },
    ],
    image_url: "/images/service/s3.jpg",
    image_alt: "Wooden venetian blinds with wide timber slats",
    related_category_slug: "wooden-venetian-blinds",
    related_catalogue_page: 1,
    enquiry_product_name: "Wooden Venetian Blinds",
    sort_order: 4,
  },
  {
    slug: "triple-shade-blinds",
    number_label: "05",
    title: "Triple Shade Blinds",
    short_title: "Triple Shade Blinds",
    description:
      "Nekha Triple Shade Blinds are as light as silk, as decorative as a curtain and as practical as a venetian blind. Open blinds give a softly filtered, unobstructed view through the window; closed they offer total privacy and protection while gently filtering light into the room.",
    additional_note:
      "Combining the soft sheerness of a shade and the functional control of horizontal blinds, a centre vane adjusts to deliver the right balance of light or privacy.",
    specifications: [
      { label: "Operation", value: "Manual and motorised." },
      { label: "Applications", value: "Suitable for both residential and commercial spaces." },
    ],
    image_url: "/images/service/triple.jpg",
    image_alt: "Triple shade blinds combining sheer softness and vane control",
    related_category_slug: "triple-shade-blinds",
    related_catalogue_page: 1,
    enquiry_product_name: "Triple Shade Blinds",
    sort_order: 5,
  },
  {
    slug: "zebra-blinds",
    number_label: "06",
    title: "Zebra Blinds",
    short_title: "Zebra Blinds",
    description:
      "A unique design combining the soft flowing feel of custom sheers in a horizontal format with vanes that open and close for privacy and light control. When pulled all the way up, they disappear into a compact designer head rail for a full outdoor view.",
    additional_note:
      "Popular with interior designers and homeowners alike, Zebra Blinds offer a wide selection of colours, tones, neutrals and vane sizes at an accessible price point.",
    specifications: [
      { label: "Light control", value: "Tilt for warmly diffused daylight, or tilt again for privacy without total darkness." },
    ],
    image_url: "/images/service/s5.jpg",
    image_alt: "Zebra dual-layer sheer blinds",
    related_category_slug: "zebra-blinds",
    related_catalogue_page: 1,
    enquiry_product_name: "Zebra Blinds",
    sort_order: 6,
  },
  {
    slug: "roman-blinds",
    number_label: "07",
    title: "Roman Blinds",
    short_title: "Roman Blinds",
    description:
      "Simple and functional window dressings that have stood the test of style. Roman blinds represent strong value for money and are available in a wide range of woven and natural fabrics with clean, modern simplicity.",
    additional_note:
      "Anusham Decors Roman blinds are crafted from high quality components and hand-finished to produce a clean, professional look.",
    specifications: [],
    image_url: "/images/service/s6.jpg",
    image_alt: "Tailored Roman blinds in natural fabric",
    related_category_slug: "roman-blinds",
    related_catalogue_page: 2,
    enquiry_product_name: "Roman Blinds",
    sort_order: 7,
  },
  {
    slug: "curtains",
    number_label: "08",
    title: "Curtains",
    short_title: "Curtains",
    description:
      "Anusham Decors offers a wide range of curtain fabrics in classic and modern styles to order in the comfort of your home.",
    additional_note:
      "Your interior reflects your mood and character — tailored curtains add comfort, beauty and calm to bedrooms, living rooms and hospitality suites.",
    specifications: [],
    image_url: "/images/service/s8.jpg",
    image_alt: "Classic and contemporary curtain drapery",
    related_category_slug: "curtains",
    related_catalogue_page: 2,
    enquiry_product_name: "Curtains",
    sort_order: 8,
  },
  {
    slug: "wallpaper",
    number_label: "09",
    title: "Wallpaper",
    short_title: "Wallpaper",
    description:
      "An innovative wallpaper collection sourced from around the world to transform interiors creatively in just a few hours. We serve interior designers and architects working on villas, apartments, office spaces, malls, hospitals, educational institutions and residences.",
    additional_note: null,
    specifications: [
      { label: "Material", value: "Vinyl wallpaper — 100% washable, colourfast, dust repellent and weather resistant." },
      { label: "Product life", value: "7–8 years." },
      { label: "Designs", value: "10,000 designs spanning 3D, floral, plain and kids collections (including Disney characters)." },
    ],
    image_url: "/images/service/s7.jpg",
    image_alt: "Designer vinyl wallpaper wall finish",
    related_category_slug: "wallpaper",
    related_catalogue_page: 2,
    enquiry_product_name: "Wallpaper",
    sort_order: 9,
  },
  {
    slug: "monsoon-blinds",
    number_label: "10",
    title: "Monsoon Blinds",
    short_title: "Monsoon Blinds",
    description:
      "Exterior transparent PVC blinds designed to shield your inner porch, balcony or sit-out from rain and wind without losing the natural beauty and view of your outdoors.",
    additional_note: null,
    specifications: [
      { label: "Sheet thickness", value: "5 mm thick transparent PVC sheet." },
      { label: "Hardware", value: "Stainless steel and nylon components; anodized aluminium head rail and ribs for anti-rusting and durability." },
    ],
    image_url: "/images/service/s10.jpg",
    image_alt: "Transparent PVC exterior monsoon blinds",
    related_category_slug: "pvc-monsoon-blinds",
    related_catalogue_page: 2,
    enquiry_product_name: "Monsoon Blinds",
    sort_order: 10,
  },
  {
    slug: "mosquito-net",
    number_label: "11",
    title: "Mosquito Net (Roll On Insect Screen)",
    short_title: "Mosquito Net",
    description:
      "Innovative multi-touch insect screen systems built for wider openings, safety and everyday convenience. To close, pull down the bottom bar and the screen locks neatly in place; to open, release the handle and it rolls up smoothly.",
    additional_note: null,
    specifications: [
      { label: "Formats", value: "Roll-up system and frame type insect screens." },
    ],
    image_url: "/images/service/s9.jpg",
    image_alt: "Roll-on insect screen mosquito net",
    related_category_slug: "mosquito-net",
    related_catalogue_page: 2,
    enquiry_product_name: "Mosquito Net (Roll On Insect Screen)",
    sort_order: 11,
  },
  {
    slug: "polycarbonate-sheet",
    number_label: "12",
    title: "Polycarbonate Sheet",
    short_title: "Polycarbonate Sheet",
    description:
      "Specialised polycarbonate roofing and fixed awning solutions supplied for construction, industrial and residential settings with a strong focus on customer satisfaction.",
    additional_note: null,
    specifications: [
      { label: "Structure", value: "Polycarbonate fixed awning truss work constructed using MS square tube and modern painting finishes." },
    ],
    image_url: "/images/service/Polycarbonate.jpg",
    image_alt: "Polycarbonate fixed awning roofing",
    related_category_slug: "awnings",
    related_catalogue_page: 2,
    enquiry_product_name: "Polycarbonate Sheet",
    sort_order: 12,
  },
  {
    slug: "retractable-awnings",
    number_label: "13",
    title: "Retractable Awnings",
    short_title: "Retractable Awnings",
    description:
      "Engineered using high-strength extrusions and die-cast components for the arm shoulder, side plates, wall clamps and front bar. Components are phosphate-treated and powder coated white, with moulded ABS caps covering side plates, tube endings and bolts for a clean finish.",
    additional_note: null,
    specifications: [
      { label: "Arm sizes", value: "5 feet to 12 feet (1.5m – 3.5m)." },
      { label: "Retractable awning frame", value: "5' – 7' (1.5m – 3.5m)." },
      { label: "Warranty", value: "3 years* warranty on aluminium components." },
    ],
    image_url: "/images/service/Rectractable-Awnings.jpg",
    image_alt: "Custom retractable arm awning",
    related_category_slug: "awnings",
    related_catalogue_page: 2,
    enquiry_product_name: "Retractable Awnings",
    sort_order: 13,
  },
  {
    slug: "wooden-flooring",
    number_label: "14",
    title: "Wooden Flooring (Laminate Floors)",
    short_title: "Wooden Flooring (Laminate)",
    description:
      "Laminate flooring delivers a natural wood-like appearance without the use of solid wood in its construction, making it a practical, environment-friendly choice that is easy to maintain without waxes, polishes, detergents or abrasive cleaners.",
    additional_note: null,
    specifications: [
      {
        label: "Construction",
        value:
          "4 primary layers bonded under pressure — moisture-resistant layer under HDF (High Density Fiberboard), high-resolution natural wood photographic layer, and a hard, clear protective resin-coated cellulose top layer.",
      },
    ],
    image_url: "/images/service/s11.jpg",
    image_alt: "Laminate wooden flooring interior",
    related_category_slug: "flooring",
    related_catalogue_page: 2,
    enquiry_product_name: "Wooden Flooring (Laminate Floors)",
    sort_order: 14,
  },
  {
    slug: "wooden-roller-blinds",
    number_label: "15",
    title: "Wooden Roller Blinds",
    short_title: "Wooden Roller Blinds",
    description:
      "Made from natural wood and woven sticks, available in various shades to complement warm, organic interiors.",
    additional_note: null,
    specifications: [],
    image_url: "/images/service/s4.jpg",
    image_alt: "Natural wood stick roller blinds",
    related_category_slug: "wooden-roller-bamboo",
    related_catalogue_page: 1,
    enquiry_product_name: "Wooden Roller Blinds",
    sort_order: 15,
  },
  {
    slug: "vinyl-flooring",
    number_label: "16",
    title: "Vinyl Flooring",
    short_title: "Vinyl Flooring",
    description:
      "Decorative flooring solutions suitable for varying applications and industries including housing, stores, shops and hotels.",
    additional_note: null,
    specifications: [],
    image_url: "/images/service/Vinly-Flooring.jpg",
    image_alt: "Decorative vinyl flooring",
    related_category_slug: "flooring",
    related_catalogue_page: 2,
    enquiry_product_name: "Vinyl Flooring",
    sort_order: 16,
  },
  {
    slug: "carpet",
    number_label: "17",
    title: "Carpet (Wall to Wall)",
    short_title: "Carpet (Wall to Wall)",
    description:
      "Wall-to-wall carpets enhance room decor and bring valuable acoustic warmth. Widely chosen in hospitality — ideal for guest rooms, public areas such as corridors and banquets, and plush bedrooms.",
    additional_note: null,
    specifications: [],
    image_url: "/images/service/carpet.jpg",
    image_alt: "Wall to wall hospitality carpet",
    related_category_slug: null,
    related_catalogue_page: null,
    enquiry_product_name: "Carpet (Wall to Wall)",
    sort_order: 17,
  },
  {
    slug: "upholstery",
    number_label: "18",
    title: "Upholstery",
    short_title: "Upholstery",
    description:
      "Plush upholstery fabrics designed to pair harmoniously with draperies — spanning cotton, silk and blended fabrics ranging from woven jacquards to pre-fused tussah silks in rich shades.",
    additional_note:
      "Cotton provides good resistance to wear and fading; blending with other fibres or surface treatments helps improve resistance to wrinkling, with durability determined by fabric weave and finish.",
    specifications: [],
    image_url: "/images/service/upholestry.jpg",
    image_alt: "Plush sofa upholstery fabrics",
    related_category_slug: "sofa-upholstery",
    related_catalogue_page: 2,
    enquiry_product_name: "Upholstery",
    sort_order: 18,
  },
];

const GALLERY_NUMBERS = [
  10, 12, 14, 15, 16, 17, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32,
  33, 34, 35, 36, 37, 38, 39, 42, 43, 44, 46, 47, 48, 49, 50,
];

export const GALLERY_ITEMS_SEED = [
  ...GALLERY_NUMBERS.map((num, idx) => ({
    title: `Project Installation — Photo ${num}`,
    caption: `Project Installation — Archive Photo ${num}`,
    description:
      num === 10
        ? "Custom window awning installation by Anusham Decors."
        : num === 20
          ? "Residential dining room curtains installed by Anusham Decors."
          : "Project installation from the Anusham Decors portfolio archive.",
    category: num === 10 ? "Exterior & Awnings" : num === 20 ? "Curtains & Interiors" : "Project Installation",
    collection: "project_gallery" as const,
    image_url: `/images/gallery/g${num}.jpg`,
    image_alt:
      num === 10
        ? "Custom window awning installation by Anusham Decors"
        : num === 20
          ? "Residential dining room curtains installed by Anusham Decors"
          : `Anusham Decors project installation photo ${num}`,
    sort_order: idx + 1,
    is_published: true,
  })),
  ...[
    { file: "img5.jpg", title: "Archive Photo 1", caption: "Anusham Decors — About Archive Photo 1", alt: "Window covering installation archive photo 1" },
    { file: "img6.jpg", title: "Archive Photo 2", caption: "Anusham Decors — About Archive Photo 2", alt: "Window covering installation archive photo 2" },
    { file: "img7.jpg", title: "Archive Photo 3", caption: "Anusham Decors — About Archive Photo 3", alt: "Window covering installation archive photo 3" },
    { file: "img8.jpg", title: "Archive Photo 4", caption: "Anusham Decors — About Archive Photo 4", alt: "Window covering installation archive photo 4" },
    { file: "g46.jpg", title: "Project Snapshot 46", caption: "Anusham Decors — Project Snapshot 46", alt: "Project installation snapshot 46" },
    { file: "g48.jpg", title: "Project Snapshot 48", caption: "Anusham Decors — Project Snapshot 48", alt: "Project installation snapshot 48" },
    { file: "g49.jpg", title: "Project Snapshot 49", caption: "Anusham Decors — Project Snapshot 49", alt: "Project installation snapshot 49" },
    { file: "g50.jpg", title: "Project Snapshot 50", caption: "Anusham Decors — Project Snapshot 50", alt: "Project installation snapshot 50" },
  ].map((item, idx) => ({
    title: item.title,
    caption: item.caption,
    description: "Archived installation snapshot displayed on the About Us page.",
    category: "About Archive",
    collection: "about_archive" as const,
    image_url: `/images/service/${item.file}`,
    image_alt: item.alt,
    sort_order: idx + 1,
    is_published: true,
  })),
];

export const SEO_METADATA_SEED = [
  {
    page_path: "/",
    title: "Anusham Decors — Window Coverings & Interior Decor Solutions",
    description:
      "Anusham Decors — manufacturer and supplier of window covering products including Vertical Blinds, Roller Blinds, Wooden Venetian Blinds, Bamboo Blinds, Roman Blinds, Zebra & Triple Shade Blinds, Curtains, Wallpaper, PVC Exterior Blinds, Monsoon Blinds, Cellular Blinds, Upholstery, Awnings, Flooring and Carpets. Established in 2012.",
    og_title: "Anusham Decors — Window Coverings & Interior Decor",
    og_description:
      "Anusham Decors offers a full range of innovative window covering products for homes, offices, hotels, commercial entities, hospitals and shops. Established 2012.",
    og_image_url: "/images/big/ts2.jpg",
    canonical_path: "/",
    robots_index: true,
  },
  {
    page_path: "/about",
    title: "About Us — Anusham Decors",
    description:
      "Learn about Anusham Decors, established in 2012 under the leadership of C. Mohan. Discover our philosophy, five guiding principles and service regions.",
    og_title: "About Us — Anusham Decors",
    og_description:
      "Established in 2012 under C. Mohan, Anusham Decors manufactures and supplies window coverings and interior decor solutions across South India and Goa.",
    og_image_url: "/images/big/w3.jpg",
    canonical_path: "/about",
    robots_index: true,
  },
  {
    page_path: "/products",
    title: "Products — Window Blinds Catalogue | Anusham Decors",
    description:
      "Explore Anusham Decors' window blinds catalogue: Vertical Blinds, Roller Blinds, Wooden Roller & Bamboo Blinds, Wooden Venetian, Zebra, Cellular and Triple Shade Blinds.",
    og_title: "Products — Window Blinds | Anusham Decors",
    og_description:
      "Seven architectural window blind collections with original installation photography and lightbox preview.",
    og_image_url: "/images/big/v1.jpg",
    canonical_path: "/products",
    robots_index: true,
  },
  {
    page_path: "/products/decor-exterior",
    title: "Products — Curtains, Decor & Exterior | Anusham Decors",
    description:
      "Browse Curtains, Wallpaper, Roman Blinds, Mosquito Nets, PVC & Monsoon Blinds, Wooden & Vinyl Flooring, Custom Awnings, Sun Control Film and Sofa Upholstery by Anusham Decors.",
    og_title: "Products — Curtains, Decor & Exterior | Anusham Decors",
    og_description:
      "Nine interior and exterior decor collections with original photography and lightbox zoom.",
    og_image_url: "/images/big/rnb4.jpg",
    canonical_path: "/products/decor-exterior",
    robots_index: true,
  },
  {
    page_path: "/services",
    title: "Services & Specifications — Anusham Decors",
    description:
      "Detailed specifications and descriptions for all 18 Anusham Decors offerings including Vertical, Roller, Bamboo, Wooden Venetian, Triple Shade, Zebra, Roman, Monsoon Blinds, Curtains, Wallpaper, Mosquito Nets, Awnings, Flooring, Carpet and Upholstery.",
    og_title: "Services & Specifications — Anusham Decors",
    og_description:
      "Technical details, fabric options and operating systems across 18 interior and exterior window covering solutions.",
    og_image_url: "/images/big/ts3.jpg",
    canonical_path: "/services",
    robots_index: true,
  },
  {
    page_path: "/gallery",
    title: "Project Gallery — Anusham Decors",
    description:
      "Browse project installation photographs from Anusham Decors across residential, commercial and hospitality spaces.",
    og_title: "Project Gallery — Anusham Decors",
    og_description:
      "Original installation photographs by Anusham Decors with category filtering and full-screen lightbox view.",
    og_image_url: "/images/gallery/g10.jpg",
    canonical_path: "/gallery",
    robots_index: true,
  },
  {
    page_path: "/contact",
    title: "Contact Us — Anusham Decors",
    description:
      "Contact Anusham Decors and C. Mohan at +91-96294 44441 or send an enquiry for window blinds, curtains, wallpaper, awnings, flooring and upholstery.",
    og_title: "Contact Us — Anusham Decors",
    og_description:
      "Get in touch with Anusham Decors via direct phone, enquiry form or WhatsApp across South India and Goa.",
    og_image_url: "/images/big/ts2.jpg",
    canonical_path: "/contact",
    robots_index: true,
  },
];
