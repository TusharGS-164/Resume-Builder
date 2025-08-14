import generateResumePDF from "../utils/downloadPDF"; // make sure path is correct

const ReviewForm = ({ data }) => {
  return (
    <div className="p-8 bg-white rounded-xl shadow-xl mt-10">
      <h2 className="text-3xl font-bold text-center text-indigo-700 mb-6">
        📄 Resume Preview
      </h2>

      <div id="pdf-content" className="text-gray-900">
        <p><strong>👤 Name:</strong> {data.name}</p>
        <p><strong>📧 Email:</strong> {data.email}</p>
        <p><strong>📱 Phone:</strong> {data.phone}</p>
        <p><strong>🔗 LinkedIn:</strong> {data.linkedin}</p>
        <p><strong>💻 GitHub:</strong> {data.github}</p>
        <p><strong>📝 Summary:</strong> {data.summary}</p>
        <p><strong>🎓 Education:</strong> {data.education}</p>
        <p><strong>⚙️ Technical Skills:</strong> {data.technicalSkills}</p>
        <p><strong>💡 Projects:</strong> {data.projects}</p>
        <p><strong>🏢 Experience:</strong> {data.experience}</p>
        <p><strong>✨ Soft Skills:</strong> {data.softSkills}</p>
        <p><strong>📜 Certificates:</strong> {data.certificates}</p>
        <p><strong>🏆 Achievements:</strong> {data.achievements}</p>
        <p><strong>🌍 Languages:</strong> {data.languages}</p>
        <p><strong>✅ Declaration:</strong> {data.declaration}</p>
      </div>

      <div className="text-center mt-8">
        <button
          onClick={() => generateResumePDF("pdf-content")}
          className="bg-green-600 text-white px-6 py-3 rounded-full text-lg font-bold shadow hover:scale-105 transition-all"
        >
          📥 Download PDF
        </button>
      </div>
    </div>
  );
};

export default ReviewForm;
