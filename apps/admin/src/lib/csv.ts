import type { EnquiryRecord } from "@/lib/types";

/**
 * Neutralize spreadsheet formula injection (=, +, -, @, tab, CR) and escape
 * values per RFC 4180 for safe CSV export.
 */
export function escapeCsvCell(raw: string | null | undefined): string {
  const value = String(raw ?? "");
  const safe = /^[=+\-@\t\r]/.test(value) ? `'${value}` : value;
  const escaped = safe.replace(/"/g, '""');
  return `"${escaped}"`;
}

export function enquiriesToCsv(rows: EnquiryRecord[]): string {
  const headers = [
    "ID",
    "Submitted At",
    "Full Name",
    "Phone",
    "Product / Service",
    "Status",
    "Source Page",
    "Message",
    "Admin Notes",
  ];

  const lines = [headers.map((h) => escapeCsvCell(h)).join(",")];

  for (const row of rows) {
    lines.push(
      [
        row.id,
        row.created_at,
        row.full_name,
        row.phone,
        row.product_service,
        row.status,
        row.source_page,
        row.message,
        row.admin_notes ?? "",
      ]
        .map((cell) => escapeCsvCell(cell))
        .join(",")
    );
  }

  return lines.join("\r\n");
}
