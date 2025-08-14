import React, { useState, useRef } from "react";
import * as pdfjsLib from "pdfjs-dist/build/pdf";

// ✅ Set workerSrc to correct URL for CRA
pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.js",
  import.meta.url
);

const ResumeUpload = ({ onExtractedText }) => {
  const [fileName, setFileName] = useState("");
  const fileInputRef = useRef(null);

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setFileName(file.name);

    const reader = new FileReader();
    reader.onload = async function () {
      try {
        const typedArray = new Uint8Array(this.result);
        const pdf = await pdfjsLib.getDocument({ data: typedArray }).promise;

        let textContent = "";
        for (let i = 1; i <= pdf.numPages; i++) {
          const page = await pdf.getPage(i);
          const text = await page.getTextContent();
          textContent += text.items.map((item) => item.str).join(" ") + " ";
        }

        onExtractedText(textContent);
      } catch (err) {
        console.error("Error reading PDF:", err);
      }
    };
    reader.readAsArrayBuffer(file);
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow-md text-center">
      <h2 className="font-semibold mb-4">Upload Resume to Check ATS Score</h2>

      <input
        type="file"
        accept=".pdf"
        ref={fileInputRef}
        onChange={handleFileUpload}
        className="hidden"
      />

      <button
        onClick={() => fileInputRef.current.click()}
        className="bg-blue-600 text-white px-6 py-3 rounded-full font-semibold shadow hover:bg-blue-700 transition-all"
      >
        📤 Upload Resume
      </button>

      {fileName && (
        <p className="mt-3 text-sm text-gray-600">Uploaded: {fileName}</p>
      )}
    </div>
  );
};

export default ResumeUpload;
