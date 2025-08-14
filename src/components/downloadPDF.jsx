// utils/downloadPDF.js
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

/**
 * Replace unsupported 'oklch' colors in styles with safe fallback colors.
 * @param {HTMLElement} element - The root element to sanitize styles on.
 */
const stripUnsupportedColors = (element) => {
  element.querySelectorAll("*").forEach((el) => {
    const computed = window.getComputedStyle(el);

    const colorProps = [
      "backgroundColor",
      "color",
      "borderColor",
      "borderTopColor",
      "borderRightColor",
      "borderBottomColor",
      "borderLeftColor",
    ];

    colorProps.forEach((prop) => {
      const value = computed[prop];
      if (value && value.includes("oklch")) {
        if (prop === "backgroundColor") {
          el.style.backgroundColor = "#ffffff"; // fallback white
        } else {
          el.style[prop] = "#000000"; // fallback black
        }
      }
    });
  });
};

/**
 * Generates a PDF file from a referenced DOM element.
 * @param {React.RefObject} componentRef - React ref pointing to the element to print.
 */
const generateResumePDF = async (componentRef) => {
  if (!componentRef.current) return;

  const element = componentRef.current;

  // 1. Sanitize colors to avoid unsupported 'oklch' color errors
  stripUnsupportedColors(element);

  // 2. Use html2canvas to render the element to a canvas
  const canvas = await html2canvas(element, {
    scale: 2,              // Higher scale for better resolution
    useCORS: true,         // Support cross-origin images
    backgroundColor: "#ffffff", // White background for PDF
  });

  const imgData = canvas.toDataURL("image/png");

  // 3. Create a jsPDF instance with A4 page size (portrait, mm)
  const pdf = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
  });

  // 4. Calculate dimensions to maintain aspect ratio and fit page
  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();

  const imgProps = pdf.getImageProperties(imgData);
  let imgWidth = pageWidth;
  let imgHeight = (imgProps.height * imgWidth) / imgProps.width;

  if (imgHeight > pageHeight) {
    imgHeight = pageHeight;
    imgWidth = (imgProps.width * imgHeight) / imgProps.height;
  }

  // 5. Add image to PDF and save
  pdf.addImage(imgData, "PNG", 0, 0, imgWidth, imgHeight);
  pdf.save("My_Resume.pdf");
};

export default generateResumePDF;