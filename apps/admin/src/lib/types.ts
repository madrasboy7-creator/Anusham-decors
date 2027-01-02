export interface SpecItem {
  label: string;
  value: string;
}

export interface SiteSettings {
  id: string;
  singleton_key: string;
  business_name: string;
  associated_brand: string | null;
  associated_brand_note: string | null;
  established_year: number | null;
  tagline: string | null;
  contact_person: string | null;
  leadership_role: string | null;
  phone_display: string | null;
  phone_raw: string | null;
  whatsapp_number: string | null;
  address: string | null;
  email: string | null;
  business_hours: string | null;
  footer_description: string | null;
  copyright_name: string | null;
  brand_logo_url: string | null;
  associated_brand_logo_url: string | null;
  social_links: Record<string, string>;
  updated_at: string;
}

export interface RangeGroupMeta {
  index: string;
  title: string;
  items: string[];
  linkLabel: string;
  linkHref: string;
}

export interface PageSection {
  id: string;
  page_slug: string;
  section_key: string;
  eyebrow: string | null;
  title: string | null;
  subtitle: string | null;
  body: string | null;
  secondary_body: string | null;
  quote: string | null;
  image_url: string | null;
  image_alt: string | null;
  storage_path: string | null;
  cta_label: string | null;
  cta_href: string | null;
  secondary_cta_label: string | null;
  secondary_cta_href: string | null;
  metadata: Record<string, unknown>;
  sort_order: number;
  is_published: boolean;
  updated_at: string;
}

export interface Principle {
  id: string;
  number_label: string;
  title: string;
  description: string;
  sort_order: number;
  is_published: boolean;
  updated_at: string;
}

export interface ServiceRegion {
  id: string;
  name: string;
  state_region: string | null;
  sort_order: number;
  is_published: boolean;
  updated_at: string;
}

export interface ProductItem {
  id: string;
  category_id: string;
  slug: string;
  title: string;
  description: string | null;
  specifications: SpecItem[];
  image_url: string;
  thumbnail_url: string | null;
  image_alt: string;
  storage_path: string | null;
  caption: string | null;
  is_partial_asset: boolean;
  sort_order: number;
  is_published: boolean;
  updated_at: string;
}

export interface ProductCategory {
  id: string;
  slug: string;
  name: string;
  short_name: string | null;
  catalogue_page: 1 | 2;
  description: string | null;
  specifications: SpecItem[];
  cover_image_url: string | null;
  cover_image_alt: string | null;
  storage_path: string | null;
  related_service_slug: string | null;
  is_featured: boolean;
  sort_order: number;
  is_published: boolean;
  updated_at: string;
  products?: ProductItem[];
}

export interface ServiceOffering {
  id: string;
  slug: string;
  number_label: string;
  title: string;
  short_title: string | null;
  description: string;
  additional_note: string | null;
  specifications: SpecItem[];
  image_url: string | null;
  image_alt: string | null;
  storage_path: string | null;
  related_category_slug: string | null;
  related_catalogue_page: 1 | 2 | null;
  enquiry_product_name: string | null;
  sort_order: number;
  is_published: boolean;
  updated_at: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  caption: string | null;
  description: string | null;
  category: string;
  collection: "project_gallery" | "about_archive";
  image_url: string;
  image_alt: string;
  storage_path: string | null;
  sort_order: number;
  is_published: boolean;
  updated_at: string;
}

export interface ClientLogo {
  id: string;
  name: string;
  logo_url: string;
  alt_text: string;
  storage_path: string | null;
  sort_order: number;
  is_published: boolean;
  updated_at: string;
}

export type EnquiryStatus = "new" | "in_progress" | "completed" | "archived";

export interface EnquiryRecord {
  id: string;
  full_name: string;
  phone: string;
  product_service: string;
  message: string;
  source_page: string;
  status: EnquiryStatus;
  admin_notes: string | null;
  archived_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface SeoMetadata {
  id: string;
  page_path: string;
  title: string;
  description: string;
  og_title: string | null;
  og_description: string | null;
  og_image_url: string | null;
  canonical_path: string | null;
  robots_index: boolean;
  updated_at: string;
}

export interface AdminProfile {
  id: string;
  email: string | null;
  full_name: string | null;
  role: "admin" | "viewer";
  is_active: boolean;
}
