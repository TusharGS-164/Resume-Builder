import React, { forwardRef, useRef } from "react";
import { useReactToPrint } from "react-to-print";

const ResumeContent = forwardRef(({ data }, ref) => {
  const renderBulletPoints = (text) => {
    if (!text || text.trim() === "") {
      return (
        <ul className="list-disc pl-5 text-gray-400 space-y-1">
          <li>Sample bullet point</li>
          <li>Another point here</li>
        </ul>
      );
    }
    return (
      <ul className="list-disc pl-5 text-gray-800 space-y-1">
        {text.split("\n").map((line, index) => (
          <li key={index}>{line}</li>
        ))}
      </ul>
    );
  };

  const renderSection = (title, content, isBullet = false) => (
    <section className="mt-6">
      <h3 className="text-lg font-semibold text-purple-700 border-b border-purple-300 mb-2">
        {title}
      </h3>
      {isBullet ? (
        renderBulletPoints(content)
      ) : (
        <p>
          {content || (
            <span className="text-gray-400">
              Enter your {title.toLowerCase()} here...
            </span>
          )}
        </p>
      )}
    </section>
  );

  return (
    <div
      ref={ref}
      style={{ backgroundColor: "white", color: "black" }}
      className="bg-white mt-12 p-6 rounded-3xl shadow-md border border-gray-300 text-sm text-gray-900 font-sans min-h-screen"
    >
      <div className="text-center border-b pb-4">
        <h2 className="text-2xl font-extrabold text-blue-700">
          {data.name || "Your Name"}
        </h2>
        <p className="text-sm text-gray-600 mt-1">
          {data.email || "your.email@example.com"} |{" "}
          {data.phone || "1234567890"}
        </p>
        <div className="mt-2 space-x-4">
          {data.linkedin && (
            <a
              href={data.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline font-medium"
            >
              LinkedIn
            </a>
          )}
          {data.github && (
            <a
              href={data.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline font-medium"
            >
              GitHub
            </a>
          )}
        </div>
      </div>

      {renderSection("Summary", data.summary)}
      {renderSection("Education", data.education)}
      {renderSection("Technical Skills", data.technicalSkills, true)}
      {renderSection("Projects", data.projects, true)}
      {renderSection("Experience", data.experience, true)}
      {renderSection("Soft Skills", data.softSkills, true)}
      {renderSection("Certificates and Trainings", data.certificates, true)}
      {renderSection("Achievements", data.achievements, true)}
      {renderSection("Languages", data.languages, true)}
      {renderSection("Declaration", data.declaration)}
    </div>
  );
});

 function ResumePreview({ data }) {
  const componentRef = useRef();

  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
    documentTitle: "My_Resume",
    pageStyle: `
      @page { size: A4; margin: 20mm; }
      body { -webkit-print-color-adjust: exact; }
    `
  });

  return (
    <div>
      <ResumeContent ref={componentRef} data={data} />
      <div className="flex justify-center mt-6">
        <button
          onClick={handlePrint}
          className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition"
        >
          Download Resume as PDF
        </button>
      </div>
    </div>
  );
}

export default ResumePreview;

