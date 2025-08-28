document.addEventListener("DOMContentLoaded", () => {
  // Add event listeners for buttons
  document.getElementById("add_item").addEventListener("click", addItemRow);
  document
    .getElementById("previewInvoice")
    .addEventListener("click", previewInvoice);
  document.getElementById("downloadPDF").addEventListener("click", download);
  document.getElementById("sendEmail").addEventListener("click", sendEmail);
  document
    .getElementById("sendWhatsApp")
    .addEventListener("click", sendWhatsApp);

  // Update totals when item inputs or advance change
  document
    .getElementById("itemsContainer")
    .addEventListener("input", updateTotals);
  document.getElementById("advance").addEventListener("input", updateTotals);

  // Initialize totals on page load
  updateTotals();

  // Function to add a new item row
  function addItemRow() {
    const tbody = document.getElementById("itemsContainer");
    const row = document.createElement("tr");
    row.className = "item-row";
    row.innerHTML = `
            <td><input type="text" class="item-desc" placeholder="Item/Service Name"/></td>
            <td><input type="number" min="1" class="item-qty" placeholder="1"/></td>
            <td>
                <select class="item-unit">
                    <option>Unit</option>
                    <option>Hours</option>
                    <option>Kg</option>
                    <option>Litre</option>
                </select>
            </td>
            <td><input type="number" step="0.01" class="item-rate" placeholder="1000.00"/></td>
            <td><input type="number" step="0.01" class="item-disc" placeholder="0"/></td>
            <td>
                <select class="gst-type">
                    <option value="none">None</option>
                    <option value="cgst+sgst">CGST+SGST</option>
                    <option value="igst">IGST</option>
                </select>
                <input type="number" step="0.01" class="gst-rate" placeholder="Rate (%)"/>
            </td>
            <td><input type="number" step="0.01" class="item-charges" placeholder="0.00"/></td>
            <td class="item-total" style="text-align: right"></td>
            <td style="display: flex; gap: 5px">
                <button type="button" class="edit-item action-btn" title="Edit">
                    <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
                    </svg>
                </button>
                <button type="button" class="remove-item action-btn" title="Remove">
                    <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5-4h4m-4 4v12m4-12v12"></path>
                    </svg>
                </button>
            </td>
        `;
    tbody.appendChild(row);
    row.querySelector(".remove-item").addEventListener("click", () => {
      row.remove();
      updateTotals();
    });
    row.querySelector(".edit-item").addEventListener("click", () => {
      row
        .querySelectorAll("input, select")
        .forEach((input) => (input.disabled = !input.disabled));
      updateTotals();
    });
    updateTotals();
  }

  // Function to calculate totals
  function updateTotals() {
    let subtotal = 0;
    let cgst = 0;
    let sgst = 0;
    let igst = 0;
    let totalCharges = 0;

    const rows = document.querySelectorAll(".item-row");
    rows.forEach((row) => {
      const qty = parseFloat(row.querySelector(".item-qty").value) || 0;
      const rate = parseFloat(row.querySelector(".item-rate").value) || 0;
      const discount = parseFloat(row.querySelector(".item-disc").value) || 0;
      const gstRate = parseFloat(row.querySelector(".gst-rate").value) || 0;
      const charges = parseFloat(row.querySelector(".item-charges").value) || 0;
      const gstType = row.querySelector(".gst-type").value;

      let itemTotal = qty * rate * (1 - discount / 100);
      let itemGST = itemTotal * (gstRate / 100);
      itemTotal += charges;

      if (gstType === "cgst+sgst") {
        cgst += itemGST / 2;
        sgst += itemGST / 2;
      } else if (gstType === "igst") {
        igst += itemGST;
      }

      subtotal += qty * rate * (1 - discount / 100);
      totalCharges += charges;

      row.querySelector(".item-total").textContent = `₹${itemTotal.toFixed(2)}`;
    });

    const totalTax = cgst + sgst + igst;
    const grandTotal = subtotal + totalTax + totalCharges;
    const advance = parseFloat(document.getElementById("advance").value) || 0;
    const balanceDue = grandTotal - advance;

    document.getElementById("subtotal").textContent = `₹${subtotal.toFixed(2)}`;
    document.getElementById("cgst").textContent = `₹${cgst.toFixed(2)}`;
    document.getElementById("sgst").textContent = `₹${sgst.toFixed(2)}`;
    document.getElementById("igst").textContent = `₹${igst.toFixed(2)}`;
    document.getElementById("totalTax").textContent = `₹${totalTax.toFixed(2)}`;
    document.getElementById("charges").textContent = `₹${totalCharges.toFixed(
      2
    )}`;
    document.getElementById("advancePaid").textContent = `₹${advance.toFixed(
      2
    )}`;
    document.getElementById("grandTotal").textContent = `₹${grandTotal.toFixed(
      2
    )}`;
    document.getElementById("balanceDue").textContent = `₹${balanceDue.toFixed(
      2
    )}`;
  }

  // Function to collect invoice data
  function collectInvoiceData() {
    const items = [];
    let subtotal = 0;
    let cgst = 0;
    let sgst = 0;
    let igst = 0;
    let totalCharges = 0;

    const rows = document.querySelectorAll(".item-row");
    rows.forEach((row) => {
      const qty = parseFloat(row.querySelector(".item-qty").value) || 0;
      const rate = parseFloat(row.querySelector(".item-rate").value) || 0;
      const discount = parseFloat(row.querySelector(".item-disc").value) || 0;
      const gstRate = parseFloat(row.querySelector(".gst-rate").value) || 0;
      const charges = parseFloat(row.querySelector(".item-charges").value) || 0;
      const gstType = row.querySelector(".gst-type").value;

      let itemTotal = qty * rate * (1 - discount / 100);
      let itemGST = itemTotal * (gstRate / 100);
      itemTotal += charges;

      if (gstType === "cgst+sgst") {
        cgst += itemGST / 2;
        sgst += itemGST / 2;
      } else if (gstType === "igst") {
        igst += itemGST;
      }

      subtotal += qty * rate * (1 - discount / 100);
      totalCharges += charges;

      items.push({
        description: row.querySelector(".item-desc").value,
        quantity: qty,
        unit: row.querySelector(".item-unit").value,
        rate: rate,
        discount: discount,
        gstType: gstType,
        gstRate: gstRate,
        charges: charges,
        total: itemTotal,
      });
    });

    const totalTax = cgst + sgst + igst;
    const grandTotal = subtotal + totalTax + totalCharges;
    const advance = parseFloat(document.getElementById("advance").value) || 0;
    const balanceDue = grandTotal - advance;

    return {
      invoice_no: document.getElementById("invoice_no").value,
      issue_date: document.getElementById("issue_date").value,
      due_date: document.getElementById("due_date").value,
      owner_name: document.getElementById("owner_name").value,
      company_name: document.getElementById("company_name").value,
      owner_email: document.getElementById("owner_email").value,
      owner_phone: document.getElementById("owner_phone").value,
      ownerphone_optional: document.getElementById("ownerphone_optional").value,
      owner_address: document.getElementById("owner_address").value,
      owner_gst: document.getElementById("owner_gst").value,
      company_logo: document.getElementById("company_logo")?.value || "",
      client_name: document.getElementById("client_name").value,
      client_email: document.getElementById("client_email").value,
      client_phone: document.getElementById("client_phone").value,
      clientphone_optional: document.getElementById("clientphone_optional")
        .value,
      client_add: document.getElementById("client_add").value,
      client_gst: document.getElementById("client_gst").value,
      bank_detail: document.getElementById("bank_detail").value,
      payment_link: document.getElementById("payment_link").value,
      advance: advance,
      terms: document.getElementById("terms").value,
      note: document.getElementById("note").value,
      items: items,
      subtotal: subtotal,
      cgst: cgst,
      sgst: sgst,
      igst: igst,
      totalTax: totalTax,
      totalCharges: totalCharges,
      grandTotal: grandTotal,
      balanceDue: balanceDue,
    };
  }

  // Function to generate preview
  function previewInvoice() {
    const previewContent = document.getElementById("previewContent");
    const summaryContent = document.getElementById("summaryContent");
    const invoiceData = collectInvoiceData();
    let itemTable = `
            <table style="width: 100%; border-collapse: collapse; border: 1px solid #000;">
                <thead style="border-bottom: 1px solid #000;">
                    <tr>
                        <th style="text-align: left; padding: 2px;">Desc</th>
                        <th style="text-align: left; padding: 2px;">Qty</th>
                        <th style="text-align: left; padding: 2px;">Unit</th>
                        <th style="text-align: left; padding: 2px;">Rate</th>
                        <th style="text-align: left; padding: 2px;">Disc</th>
                        <th style="text-align: left; padding: 2px;">GST</th>
                        <th style="text-align: left; padding: 2px;">Chg</th>
                        <th style="text-align: left; padding: 2px;">Total</th>
                    </tr>
                </thead>
                <tbody>
        `;
    invoiceData.items.forEach((item) => {
      itemTable += `
                <tr style="border-bottom: 1px solid #000;">
                    <td style="padding: 2px;">${item.description || "N/A"}</td>
                    <td style="padding: 2px;">${item.quantity || "N/A"}</td>
                    <td style="padding: 2px;">${item.unit || "N/A"}</td>
                    <td style="padding: 2px;">${
                      item.rate ? `₹${item.rate.toFixed(2)}` : "N/A"
                    }</td>
                    <td style="padding: 2px;">${item.discount || "0"}%</td>
                    <td style="padding: 2px;">${item.gstType || "None"} (${
        item.gstRate || 0
      }%)</td>
                    <td style="padding: 2px;">${
                      item.charges ? `₹${item.charges.toFixed(2)}` : "N/A"
                    }</td>
                    <td style="padding: 2px;">₹${item.total.toFixed(2)}</td>
                </tr>
            `;
    });
    itemTable += `</tbody></table>`;

    previewContent.innerHTML = `
            <h3 style="margin-bottom: 4px;">Invoice</h3>
            <div style="margin-bottom: 4px;">
                <p>Invoice No: ${invoiceData.invoice_no || "N/A"}</p>
                <p>Issue Date: ${invoiceData.issue_date || "N/A"}</p>
                <p>Due Date: ${invoiceData.due_date || "N/A"}</p>
            </div>
            <h4 style="margin-bottom: 2px;">From:</h4>
            <div style="margin-bottom: 4px;">
                <p>Company: ${invoiceData.company_name || "N/A"}</p>
                <p>Name: ${invoiceData.owner_name || "N/A"}</p>
                <p>Email: ${invoiceData.owner_email || "N/A"}</p>
                <p>Phone: ${invoiceData.owner_phone || "N/A"}</p>
                ${
                  invoiceData.ownerphone_optional
                    ? `<p>Alt Phone: ${invoiceData.ownerphone_optional}</p>`
                    : ""
                }
                <p>Address: ${invoiceData.owner_address || "N/A"}</p>
                <p>GST No: ${invoiceData.owner_gst || "N/A"}</p>
                ${
                  invoiceData.company_logo
                    ? `<p>Logo: ${invoiceData.company_logo}</p>`
                    : ""
                }
            </div>
            <h4 style="margin-bottom: 2px;">To:</h4>
            <div style="margin-bottom: 4px;">
                <p>Name: ${invoiceData.client_name || "N/A"}</p>
                <p>Email: ${invoiceData.client_email || "N/A"}</p>
                <p>Phone: ${invoiceData.client_phone || "N/A"}</p>
                ${
                  invoiceData.clientphone_optional
                    ? `<p>Alt Phone: ${invoiceData.clientphone_optional}</p>`
                    : ""
                }
                <p>Address: ${invoiceData.client_add || "N/A"}</p>
                <p>GST No: ${invoiceData.client_gst || "N/A"}</p>
            </div>
            <h4 style="margin-bottom: 2px;">Items:</h4>
            ${itemTable}
            <h4 style="margin-bottom: 2px; margin-top: 4px;">Payment Details:</h4>
            <div style="margin-bottom: 4px;">
                <p>Bank Details: ${invoiceData.bank_detail || "N/A"}</p>
                <p>Payment Link: ${invoiceData.payment_link || "N/A"}</p>
                <p>Advance Paid: ₹${invoiceData.advance.toFixed(2)}</p>
            </div>
            <h4 style="margin-bottom: 2px;">Totals:</h4>
            <div style="margin-bottom: 4px;">
                <p>Subtotal: ₹${invoiceData.subtotal.toFixed(2)}</p>
                <p>CGST: ₹${invoiceData.cgst.toFixed(2)}</p>
                <p>SGST: ₹${invoiceData.sgst.toFixed(2)}</p>
                <p>IGST: ₹${invoiceData.igst.toFixed(2)}</p>
                <p>Total Tax: ₹${invoiceData.totalTax.toFixed(2)}</p>
                <p>Total Charges: ₹${invoiceData.totalCharges.toFixed(2)}</p>
                <p>Total: ₹${invoiceData.grandTotal.toFixed(2)}</p>
                <p>Balance Due: ₹${invoiceData.balanceDue.toFixed(2)}</p>
            </div>
            <h4 style="margin-bottom: 2px;">Terms & Conditions:</h4>
            <p style="margin-bottom: 4px;">${invoiceData.terms || "N/A"}</p>
            <h4 style="margin-bottom: 2px;">Notes:</h4>
            <p>${invoiceData.note || "N/A"}</p>
        `;

    summaryContent.innerHTML = `
            <div style="padding: 4px; border: 1px solid #000;">
                <p>Total Items: ${invoiceData.items.length}</p>
                <p>Subtotal: ₹${invoiceData.subtotal.toFixed(2)}</p>
                <p>Total Tax: ₹${invoiceData.totalTax.toFixed(2)}</p>
                <p>Total Charges: ₹${invoiceData.totalCharges.toFixed(2)}</p>
                <p>Total: ₹${invoiceData.grandTotal.toFixed(2)}</p>
                <p>Balance Due: ₹${invoiceData.balanceDue.toFixed(2)}</p>
            </div>
        `;
  }

  // Function to download PDF with increased spacing and full-page utilization
  function download() {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({ unit: "mm", format: "a4" });
    const data = collectInvoiceData();
    const pageWidth = doc.internal.pageSize.width;
    const pageHeight = doc.internal.pageSize.height;
    const margin = 15;
    const maxWidth = pageWidth - 2 * margin;
    const lineHeight = 6;
    const sectionGap = 8;
    let y = margin;
    let pageCount = 1;

    // Helper: Add page number
    function addPageNumber() {
      doc.setFontSize(8);
      doc.text(`Page ${pageCount}`, pageWidth - margin, pageHeight - 5, {
        align: "right",
      });
    }

    // Helper: Add section header
    function sectionHeader(text) {
      doc.setFont("helvetica", "bold");
      doc.setFontSize(12);
      doc.text(text, margin, y);
      y += lineHeight;
    }

    // Helper: Draw aligned label:value
    function drawLabelValue(label, value, x = margin, labelWidth = 35) {
      doc.setFont("helvetica", "normal");
      doc.setFontSize(10);
      doc.text(label, x, y);
      doc.text(value, x + labelWidth, y);
      y += lineHeight;
    }

    // Header
    doc.setFont("helvetica", "bold");
    doc.setFontSize(16);
    doc.text("INVOICE", pageWidth / 2, y, { align: "center" });
    y += lineHeight + 2;

    // Invoice Details (aligned in two columns)
    doc.setFontSize(10);
    drawLabelValue("Invoice No:", data.invoice_no || "N/A");
    drawLabelValue("Issue Date:", data.issue_date || "N/A");
    drawLabelValue("Due Date:", data.due_date || "N/A");
    y += sectionGap;

    // From/To (side by side)
    doc.setFont("helvetica", "bold");
    doc.text("From:", margin, y);
    doc.text("To:", pageWidth / 2 + 2, y);
    y += lineHeight;

    doc.setFont("helvetica", "normal");
    let yStart = y;
    let xTo = pageWidth / 2 + 2;
    // From
    [
      ["Company:", data.company_name],
      ["Name:", data.owner_name],
      ["Email:", data.owner_email],
      ["Phone:", data.owner_phone],
      ["Alt Phone:", data.ownerphone_optional],
      ["Address:", data.owner_address],
      ["GST No:", data.owner_gst],
    ].forEach(([label, value]) => {
      if (value) {
        doc.text(label, margin, y);
        doc.text(value, margin + 28, y, {
          maxWidth: pageWidth / 2 - margin - 30,
        });
        y += lineHeight;
      }
    });
    let yFromEnd = y;

    // To
    y = yStart;
    [
      ["Name:", data.client_name],
      ["Email:", data.client_email],
      ["Phone:", data.client_phone],
      ["Alt Phone:", data.clientphone_optional],
      ["Address:", data.client_add],
      ["GST No:", data.client_gst],
    ].forEach(([label, value]) => {
      if (value) {
        doc.text(label, xTo, y);
        doc.text(value, xTo + 28, y, { maxWidth: pageWidth / 2 - margin - 30 });
        y += lineHeight;
      }
    });
    y = Math.max(yFromEnd, y) + sectionGap;

    // Item Table
    sectionHeader("Item Details");
    const colWidths = [50, 15, 15, 20, 15, 25, 15, 25];
    const headers = [
      "Desc",
      "Qty",
      "Unit",
      "Rate",
      "Disc",
      "GST",
      "Chg",
      "Total",
    ];
    let x = margin;
    headers.forEach((h, i) => {
      doc.setFont("helvetica", "bold");
      doc.text(h, x + 1, y);
      x += colWidths[i];
    });
    y += lineHeight;
    doc.setLineWidth(0.2);
    doc.line(
      margin,
      y - lineHeight + 2,
      pageWidth - margin,
      y - lineHeight + 2
    );

    // Table Rows
    data.items.forEach((item) => {
      x = margin;
      const row = [
        item.description || "N/A",
        item.quantity || "N/A",
        item.unit || "N/A",
        item.rate ? `₹${item.rate.toFixed(2)}` : "N/A",
        `${item.discount || "0"}%`,
        `${item.gstType || "None"} (${item.gstRate || 0}%)`,
        item.charges ? `₹${item.charges.toFixed(2)}` : "N/A",
        `₹${item.total.toFixed(2)}`,
      ];
      row.forEach((val, i) => {
        doc.setFont("helvetica", "normal");
        doc.text(val.toString(), x + 1, y);
        x += colWidths[i];
      });
      y += lineHeight;
    });
    y += sectionGap;

    // Totals (right-aligned)
    sectionHeader("Totals");
    let totals = [
      ["Subtotal:", `₹${data.subtotal.toFixed(2)}`],
      ["CGST:", `₹${data.cgst.toFixed(2)}`],
      ["SGST:", `₹${data.sgst.toFixed(2)}`],
      ["IGST:", `₹${data.igst.toFixed(2)}`],
      ["Total Tax:", `₹${data.totalTax.toFixed(2)}`],
      ["Charges:", `₹${data.totalCharges.toFixed(2)}`],
      ["Total:", `₹${data.grandTotal.toFixed(2)}`],
      ["Advance:", `₹${data.advance.toFixed(2)}`],
      ["Balance Due:", `₹${data.balanceDue.toFixed(2)}`],
    ];
    totals.forEach(([label, value]) => {
      doc.setFont("helvetica", label === "Total:" ? "bold" : "normal");
      doc.text(label, pageWidth - margin - 60, y, { align: "right" });
      doc.text(value, pageWidth - margin, y, { align: "right" });
      y += lineHeight;
    });
    y += sectionGap;

    // Payment Details
    sectionHeader("Payment Details");
    drawLabelValue("Bank:", data.bank_detail || "N/A");
    drawLabelValue("Payment Link:", data.payment_link || "N/A");
    y += sectionGap;

    // Terms & Notes
    sectionHeader("Terms & Conditions");
    doc.setFont("helvetica", "italic");
    doc.text(data.terms || "N/A", margin, y, { maxWidth: maxWidth });
    y += lineHeight * 2;
    sectionHeader("Notes");
    doc.text(data.note || "N/A", margin, y, { maxWidth: maxWidth });

    // Page number
    addPageNumber();

    doc.save(`invoice_${data.invoice_no || "INV001"}.pdf`);
  }

  // Placeholder functions for email and WhatsApp
  function sendEmail() {
    alert("Email functionality not implemented.");
  }

  function sendWhatsApp() {
    alert("WhatsApp functionality not implemented.");
  }
});
