export function buildWhatsAppUrl(
  whatsappNumber: string | null | undefined,
  message: string
): string {
  const cleanNumber = (whatsappNumber || "919629444441").replace(/\D/g, "");
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}

export function buildEnquiryWhatsAppMessage(input: {
  businessName?: string | null;
  fullName: string;
  phone: string;
  productService: string;
  message: string;
}): string {
  const name = input.businessName || "Anusham Decors";
  return [
    `Hello ${name},`,
    "",
    "I would like to enquire about your products/services.",
    "",
    `Name: ${input.fullName}`,
    `Phone: ${input.phone}`,
    `Product / Service: ${input.productService}`,
    `Message: ${input.message}`,
  ].join("\n");
}
