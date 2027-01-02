import {
  getServiceRegions,
  getSiteSettings,
} from "@/lib/queries";
import type { SiteSettings } from "@/lib/types";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";
import { WhatsAppFloat } from "./WhatsAppFloat";

const FALLBACK_SETTINGS: SiteSettings = {
  id: "fallback",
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
  address: null,
  email: null,
  business_hours: null,
  footer_description:
    "Manufacturer and supplier of designer window coverings, curtains, wallpapers, exterior awnings, flooring and upholstery across South India and Goa.",
  copyright_name: "Anusham Decors",
  brand_logo_url: "/images/brand/anusham-logo-official.png",
  associated_brand_logo_url: "/images/brand/nekha.jpg",
  social_links: {},
  updated_at: "",
};

export async function PublicShell({
  children,
  transparentHeader = false,
}: {
  children: React.ReactNode;
  transparentHeader?: boolean;
}) {
  const [settingsRes, regions] = await Promise.all([
    getSiteSettings(),
    getServiceRegions(),
  ]);
  const settings = settingsRes || FALLBACK_SETTINGS;

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <SiteHeader
        businessName={settings.business_name}
        logoUrl={settings.brand_logo_url}
        establishedYear={settings.established_year}
        associatedBrand={settings.associated_brand}
        contactPerson={settings.contact_person}
        phoneDisplay={settings.phone_display}
        phoneRaw={settings.phone_raw}
        whatsappNumber={settings.whatsapp_number}
        transparentOnTop={transparentHeader}
      />
      <main id="main-content" className="min-h-[60vh] pt-[78px]">
        {children}
      </main>
      <SiteFooter settings={settings} regions={regions} />
      <WhatsAppFloat
        businessName={settings.business_name}
        whatsappNumber={settings.whatsapp_number}
      />
    </>
  );
}
