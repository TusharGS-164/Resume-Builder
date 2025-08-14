import { useRef, useState } from "react";
import Header from "./components/Header";
import ResumeForm from "./components/ResumeForm";
import ResumePreview from "./components/ResumePreview";
import generateResumePDF from "./components/downloadPDF";
import ResumeUpload from "./components/ResumeUpload"; 
import { calculateATSScore } from "./components/atsScoreLogic";

const Home = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    summary: "",
    education: "",
    technicalSkills: "",
    experience: "",
    projects: "",
    softSkills: "",
    certificates: "",
    languages: "",
    declaration: "",
    linkedin: "",
    github: "",
  });

  // ✅ Separate score states
  const [formScore, setFormScore] = useState(null);
  const [formSuggestions, setFormSuggestions] = useState([]);

  const [uploadScore, setUploadScore] = useState(null);
  const [uploadSuggestions, setUploadSuggestions] = useState([]);

  const componentRef = useRef();

  // ✅ Generate score for form data
  const handleSubmit = (e) => {
    e.preventDefault();

    // Simple form scoring example:
    const importantFields = [
      "name", "email", "phone", "linkedin", "github", "summary",
      "education", "technicalSkills", "projects", "experience",
      "softSkills", "certificates", "languages", "declaration"
    ];

    let points = 0;
    importantFields.forEach(field => {
      if (formData[field] && formData[field].trim().length > 0) {
        points += 1; 
      }
    });

    // Extra keyword scoring
    const keywords = [
      "Java", "Python", "React", "Node.js", "Leadership", "C", "C++", "AWS", 
      "Git", "JavaScript", "Django", "Logical Reasoning", "Communication",
      "Designed", "Managed", "Improved", "Teamwork", "Problem-solving", 
      "HTML", "CSS", "SQL", "MongoDB", "Developed", "Implemented",
      "Software Engineer", "Backend developer", "Project Manager", "Data Analyst"
    ];
    const allText = Object.values(formData).join(" ").toLowerCase();
    let keywordHits = keywords.filter(k => allText.includes(k.toLowerCase())).length;
    points += keywordHits * 3.03;

    if (points > 100) points = 100;

    setFormScore(Math.round(points));

    const missing = keywords.filter(k => !allText.includes(k.toLowerCase()));
    setFormSuggestions(missing);
  };

  // ✅ Generate score from uploaded PDF
  const handleATSResumeUpload = (resumeText) => {
    const atsScore = calculateATSScore(resumeText);
    setUploadScore(atsScore);

    const importantKeywords = [
      "React", "Node.js", "Java", "Python", "SQL", "AWS", "Docker",
      "API", "REST", "JavaScript", "TypeScript", "MongoDB"
    ];
    const missing = importantKeywords.filter(
      kw => !resumeText.toLowerCase().includes(kw.toLowerCase())
    );
    setUploadSuggestions(missing);
  };

  return (
    <div className="bg-gradient-to-tr from-purple-200 via-indigo-900 to-blue-500 min-h-screen">
      <Header />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6">
        {/* ✅ Left Side - Resume Form */}
        <div>
          <ResumeForm
            data={formData}
            setData={setFormData}
            onSubmit={handleSubmit}
          />

          {/* ✅ Form Score Display */}
          {formScore !== null && (
            <div className="mt-4 p-4 bg-green-100 text-green-800 font-bold rounded-lg">
              Form ATS Score: {formScore} / 100
            </div>
          )}
          {formSuggestions.length > 0 && (
            <div className="mt-4 p-4 bg-yellow-100 rounded-lg">
              <h2 className="font-semibold">Form Suggestions / Missing Keywords:</h2>
              <ul className="list-disc pl-5">
                {formSuggestions.map((kw, i) => (
                  <li key={i}>{kw}</li>
                ))}
              </ul>
            </div>
          )}

          {/* ✅ ATS Resume Upload Section */}
          <div className="mt-6">
            <ResumeUpload onExtractedText={handleATSResumeUpload} />
          </div>

          {/* ✅ Upload Score Display */}
          {uploadScore !== null && (
            <div className="mt-4 p-4 bg-blue-100 text-blue-800 font-bold rounded-lg">
              Uploaded Resume ATS Score: {uploadScore} / 100
            </div>
          )}
          {uploadSuggestions.length > 0 && (
            <div className="mt-4 p-4 bg-yellow-100 rounded-lg">
              <h2 className="font-semibold">Upload Suggestions / Missing Keywords:</h2>
              <ul className="list-disc pl-5">
                {uploadSuggestions.map((kw, i) => (
                  <li key={i}>{kw}</li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* ✅ Right Side - Resume Preview + PDF Download */}
        <div>
          <ResumePreview ref={componentRef} data={formData} />
          <div className="text-center mt-8">
            <button
              onClick={() => generateResumePDF(componentRef)}
              className="bg-green-600 text-white px-6 py-3 rounded-full text-lg font-bold shadow hover:scale-105 transition-all"
            >
              📥 Download PDF
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
