import TextInput from "./TextInput";
import TextArea from "./TextArea";
import { useState } from "react";

const ResumeForm = ({ data, setData, onSubmit }) => {
  const [score, setScore] = useState(null);

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  // Simple Resume Scoring Logic
  const calculateScore = () => {
    let points = 0;
    const importantFields = [
      "name", "email", "phone", "linkedin", "github", "summary",
      "education", "technicalSkills", "projects", "experience",
      "softSkills", "certificates", "achievements", "languages", "declaration"
    ];

    importantFields.forEach((field) => {
      if (data[field] && data[field].trim().length > 0) {
        //points += 100 / importantFields.length;
        points += 1;
      }
    });

    // Extra scoring for keyword richness
    const keywords = [
      "Java", "Python", "React", "Node.js", "Leadership","C","C++","AWS","Git","JavaScript","Django","Logical Reasoning","Communication","Designed","Managed","Improved",
      "Teamwork", "Problem-solving", "HTML", "CSS", "MySQL" , "MongoDB", "Developed", "Implemented", "Software Engineer", "Backend developer", "Project Manager", "Data Analyst", 
    ];
    const allText = Object.values(data).join(" ").toLowerCase();
    let keywordHits = keywords.filter(k => allText.includes(k.toLowerCase())).length;
    points += keywordHits * 3.03; // small bonus

    if (points > 100) points = 100;
    return Math.round(points);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const calculatedScore = calculateScore();
    setScore(calculatedScore);
    onSubmit(e, calculatedScore);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-xxl bg-white mt-12 p-8 rounded-3xl shadow-md border border-gray-300 text-sm text-gray-900 font-sans min-h-screen"
    >
      <h2 className="text-4xl font-bold text-indigo-700 mb-8 text-center">
        🎯 Create Your Stunning Resume
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-2 gap-6">
        <TextInput label="👤 Full Name" name="name" value={data.name} onChange={handleChange} />
        <TextInput label="📧 Email" name="email" value={data.email} onChange={handleChange} />
        <TextInput label="📱 Phone" name="phone" value={data.phone} onChange={handleChange} />
        <TextInput label="🔗 LinkedIn" name="linkedin" value={data.linkedin} onChange={handleChange} />
        <TextInput label="💻 GitHub" name="github" value={data.github} onChange={handleChange} />
      </div>

      <div className="mt-8 space-y-3">
        <TextArea label="📝 Summary" name="summary" value={data.summary} onChange={handleChange} />
        <TextArea label="🎓 Education" name="education" value={data.education} onChange={handleChange} />
        <TextArea label="⚙️ Technical Skills" name="technicalSkills" value={data.technicalSkills} onChange={handleChange} />
        <TextArea label="💡 Projects" name="projects" value={data.projects} onChange={handleChange} />
        <TextArea label="🏢 Experience" name="experience" value={data.experience} onChange={handleChange} />
        <TextArea label="✨ Soft Skills" name="softSkills" value={data.softSkills} onChange={handleChange} />
        <TextArea label="📜 Certificates" name="certificates" value={data.certificates} onChange={handleChange} />
        <TextArea label="🏆 Achievements" name="achievements" value={data.achievements} onChange={handleChange} />
        <TextArea label="🌍 Languages" name="languages" value={data.languages} onChange={handleChange} />
        <TextArea label="✅ Declaration" name="declaration" value={data.declaration} onChange={handleChange} />
      </div>

      {score !== null && (
        <div className="mt-6 text-center">
          <span
            className={`text-xl font-bold px-6 py-2 rounded-full ${
              score >= 75
                ? "bg-green-200 text-green-800"
                : score >= 50
                ? "bg-yellow-200 text-yellow-800"
                : "bg-red-200 text-red-800"
            }`}
          >
            📊 Resume Score: {score} / 100
          </span>
        </div>
      )}

      <div className="mt-10 text-center">
        <button
          type="submit"
          className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white text-lg font-bold px-10 py-3 rounded-full shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300"
        >
          🚀 Generate Resume + Score
        </button>
      </div>
    </form>
  );
};

export default ResumeForm;
