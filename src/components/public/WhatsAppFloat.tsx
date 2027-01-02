import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function WhatsAppFloat({
  businessName,
  whatsappNumber,
}: {
  businessName: string;
  whatsappNumber: string | null;
}) {
  const href = buildWhatsAppUrl(
    whatsappNumber,
    `Hello ${businessName}, I would like to enquire about your window coverings.`
  );

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with ${businessName} on WhatsApp`}
      className="no-print fixed bottom-5 right-5 z-30 flex h-13 w-13 items-center justify-center rounded-full border border-[#f6f2ea]/25 bg-[#3f443a] text-[#f6f2ea] shadow-[0_14px_34px_rgba(33,35,30,0.28)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#262922] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9d8e78]"
    >
      <MessageCircle className="h-5 w-5" />
    </a>
  );
}
