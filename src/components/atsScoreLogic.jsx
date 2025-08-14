export const calculateATSScore = (resumeText) => {
  let points = 0;

  // ✅ Important fields scoring (1 point each if present in text)
  const importantFields = [
    "name", "email", "phone", "linkedin", "github", "summary",
    "education", "technicalSkills", "projects", "experience",
    "softSkills", "certificates", "achievements", "languages", "declaration"
  ];

  importantFields.forEach((field) => {
    if (resumeText.toLowerCase().includes(field.toLowerCase())) {
      points += 1;
    }
  });

  // ✅ Extra scoring for keyword richness
  const keywords = [
    "Java", "Python", "React", "Node.js", "Leadership", "C", "C++", "AWS", "Git",
    "JavaScript", "Django", "Logical Reasoning", "Communication", "Designed",
    "Managed", "Improved", "Teamwork", "Problem-solving", "HTML", "CSS", "SQL",
    "MongoDB", "Developed", "Implemented", "Software Engineer", "Backend developer",
    "Project Manager", "Data Analyst"
  ];

  const lowerText = resumeText.toLowerCase();
  let keywordHits = keywords.filter(k => lowerText.includes(k.toLowerCase())).length;
  points += keywordHits * 3.03; // keyword bonus

  // ✅ Bonus for resume length (to avoid 1-liner resumes)
//   if (resumeText.length > 1500) points += 10;

//   // ✅ Bonus for having contact details
//   if (/\b\d{10}\b/.test(resumeText)) points += 5; // phone number
//   if (lowerText.includes("@")) points += 5; // email

  // ✅ Cap score at 100
  return Math.min(Math.round(points), 100);
};
