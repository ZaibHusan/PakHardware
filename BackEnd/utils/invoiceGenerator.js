import PDFDocument from "pdfkit";

export const generateInvoicePDF = (order, res) => {
  const doc = new PDFDocument({ size: "A4", margin: 0 });
  doc.pipe(res);

  const startX = 40;
  const pageWidth = 515;

  // =========================
  // HEADER BAR
  // =========================
  doc.rect(0, 0, 595, 90).fill("#111827");

  doc
    .fillColor("#ffffff")
    .fontSize(24)
    .font("Helvetica-Bold")
    .text("PAK HARDWARE", startX, 25);

  doc
    .fontSize(10)
    .font("Helvetica")
    .text("Quality Tools & Hardware Store", startX, 55);

  doc
    .fontSize(18)
    .font("Helvetica-Bold")
    .text("INVOICE", 0, 30, { align: "right", width: 555 });

  doc.fillColor("#000000");

  // =========================
  // INFO BOXES
  // =========================

  const infoTop = 110;

  // ---------- SHIP TO (Receiver Address) ----------
 // ---------- SHIP TO (Receiver Address) ----------
doc.rect(startX, infoTop, 250, 120).stroke();

doc
  .font("Helvetica-Bold")
  .fontSize(11)
  .text("Receiver Address", startX + 10, infoTop + 10);

doc
  .font("Helvetica")
  .fontSize(10)
  .text(
    `${order.shippingAddress.fullName}
${order.shippingAddress.addressLine1}
${order.shippingAddress.addressLine2 || ""}
${order.shippingAddress.city}, ${order.shippingAddress.country}
Phone: ${order.shippingAddress.phone}`,
    startX + 10,
    infoTop + 30,
    {
      width: 230,
      lineGap: 3
    }
  );


  // ---------- INVOICE INFO (Right Box) ----------
  doc.rect(startX + 265, infoTop, 250, 120).stroke();

  doc.font("Helvetica-Bold").fontSize(10).text("Invoice No:", startX + 275, infoTop + 20);
  doc.font("Helvetica").text(order.orderNumber || order._id, startX + 360, infoTop + 20, { width: 140 });

  doc.font("Helvetica-Bold").text("Date:", startX + 275, infoTop + 40);
  doc.font("Helvetica").text(
    new Date(order.createdAt).toLocaleDateString("en-GB"),
    startX + 360,
    infoTop + 40,
    { width: 140 }
  );

  doc.font("Helvetica-Bold").text("Payment:", startX + 275, infoTop + 60);
  doc.font("Helvetica").text(order.paymentMethod || "Cash", startX + 360, infoTop + 60, { width: 140 });

  doc.font("Helvetica-Bold").text("Order Status:", startX + 275, infoTop + 80);
  doc.font("Helvetica").text(order.orderStatus, startX + 360, infoTop + 80, { width: 140 });

  // =========================
  // TABLE HEADER
  // =========================

  const tableTop = infoTop + 150;

  doc.rect(startX, tableTop, pageWidth, 30).fill("#e5e7eb");
  doc.fillColor("#000000");

  doc.font("Helvetica-Bold").fontSize(10);
  doc.text("Item", startX + 10, tableTop + 9, { width: 200 });
  doc.text("Qty", startX + 220, tableTop + 9, { width: 40, align: "center" });
  doc.text("Price", startX + 270, tableTop + 9, { width: 80, align: "right" });
  doc.text("Total", startX + 360, tableTop + 9, { width: 80, align: "right" });

  // =========================
  // TABLE ROWS
  // =========================

  let y = tableTop + 30;
  let subtotal = 0;

  order.items.forEach((item) => {
    const lineTotal = item.price * item.quantity;
    subtotal += lineTotal;

    doc.rect(startX, y, pageWidth, 28).stroke();

    doc.font("Helvetica").fontSize(10);
    doc.text(item.name, startX + 10, y + 8, { width: 200 });
    doc.text(item.quantity.toString(), startX + 220, y + 8, { width: 40, align: "center" });
    doc.text(`Rs ${item.price}`, startX + 270, y + 8, { width: 80, align: "right" });
    doc.text(`Rs ${lineTotal}`, startX + 360, y + 8, { width: 80, align: "right" });

    y += 28;

    if (y > 700) {
      doc.addPage();
      y = 40;
    }
  });

  // =========================
  // TOTALS BOX
  // =========================

  y += 20;

  doc.rect(startX + 265, y, 250, 90).stroke();

  doc.font("Helvetica-Bold").fontSize(10).text("Subtotal:", startX + 275, y + 15);
  doc.font("Helvetica").text(`Rs ${subtotal}`, startX + 430, y + 15, { width: 70, align: "right" });

  doc.font("Helvetica-Bold").text("Delivery Fee:", startX + 275, y + 35);
  doc.font("Helvetica").text(`Rs ${order.deliveryFee || 0}`, startX + 430, y + 35, { width: 70, align: "right" });

  doc.font("Helvetica-Bold").text("Total:", startX + 275, y + 55);
  doc.font("Helvetica-Bold").text(`Rs ${order.totalAmount}`, startX + 430, y + 55, {
    width: 70,
    align: "right",
  });

  // =========================
  // FOOTER
  // =========================

  doc.rect(0, 770, 595, 30).fill("#111827");

  doc
    .fillColor("#ffffff")
    .fontSize(9)
    .font("Helvetica")
    .text("Thank you for your business • support@pakhardware.com", 0, 780, {
      align: "center",
      width: 595,
    });

  doc.end();
};
