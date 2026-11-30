import {
  DOCUMENT_CATEGORIES,
  OFFICIAL_BIS_URL,
  categoryName,
  type Lab,
  type Product,
} from "@/data/bis";

const DISCLAIMER =
  "This platform is an informational assistance tool and is not an official BIS portal. Users must verify the latest standards, compulsory certification requirements, testing procedures and recognized laboratory details through official BIS sources before making compliance decisions.";

/** Builds and downloads a compliance summary PDF. Call from a click handler only (browser). */
export async function downloadComplianceSummary(product: Product, labs: Lab[]) {
  const { jsPDF } = await import("jspdf");
  const doc = new jsPDF({ unit: "pt", format: "a4" });
  const width = doc.internal.pageSize.getWidth();
  const height = doc.internal.pageSize.getHeight();
  const margin = 48;
  let y = margin;

  const write = (text: string, size = 10, bold = false, gap = 6) => {
    doc.setFont("helvetica", bold ? "bold" : "normal");
    doc.setFontSize(size);
    const lines = doc.splitTextToSize(text, width - margin * 2) as string[];
    for (const line of lines) {
      if (y > height - margin) {
        doc.addPage();
        y = margin;
      }
      doc.text(line, margin, y);
      y += size * 1.35;
    }
    y += gap;
  };
  const heading = (text: string) => {
    y += 6;
    write(text, 13, true, 4);
  };

  write("BISConnect - Compliance Summary", 18, true, 2);
  write("Indian Standards & Compliance Assistant (prototype, demo data)", 10, false, 4);
  write(`Generated on ${new Date().toLocaleDateString("en-IN")}`, 9, false, 8);

  heading("Product");
  write(`Name: ${product.name}`);
  write(`Category: ${categoryName(product.categoryId)}`);
  write(product.summary);

  heading("Applicable Indian Standard (demo record)");
  write(`Standard: ${product.standard.number}`, 10, true);
  write(`Title: ${product.standard.title}`);
  write(product.standard.description);
  write(`Status: ${product.standard.status}`);
  write(`Last updated: ${product.standard.lastUpdated}`);
  write(`Source / reference: ${product.standard.referenceUrl}`);

  heading("Certification applicability (indicative)");
  write(`${product.certification.indicative} - ${product.certification.scheme}`);
  write(product.certification.note);

  heading("Testing requirements (demo)");
  if (product.tests.length === 0) write("No tests available for this product.");
  product.tests.forEach((t, i) => {
    write(`${i + 1}. ${t.type} (${t.reference})`, 10, true, 2);
    write(`Purpose: ${t.purpose}`, 10, false, 2);
    write(`Parameters: ${t.parameters.join(", ")}`, 10, false, 2);
    write(`Procedure: ${t.procedure}`);
  });

  heading("Document checklist (general guidance)");
  DOCUMENT_CATEGORIES.forEach((c) => {
    write(c.name, 10, true, 2);
    c.items.forEach((item) => write(`[ ] ${item.label}`, 10, false, 2));
    y += 4;
  });
  write("Exact document requirements depend on the applicable certification scheme.", 9);

  heading("Laboratories (demo records, not verified)");
  if (labs.length === 0) write("No demo laboratory records for this category.");
  labs.forEach((l) => write(`${l.name} - ${l.city}, ${l.state}. ${l.recognition}`));
  write(`Check recognised laboratories at: ${OFFICIAL_BIS_URL}`);

  heading("Disclaimer");
  write(DISCLAIMER, 9);

  doc.save(`bisconnect-${product.id}-compliance-summary.pdf`);
}
