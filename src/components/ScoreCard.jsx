const ScoreCard = ({ score, suggestions }) => (
  <div className="bg-white p-6 rounded-md shadow mt-6">
    <h2 className="text-xl font-semibold mb-2">ATS Scor: {score}/100</h2>
    <ul className="list-disc pl-6 text-sm text-gray-700">
      {suggestions.length > 0 ? (
        suggestions.map((item, idx) => <li key={idx}>{item}</li>)
      ) : (
        <li>Great job! Your resume looks good.</li>
      )}
    </ul>
  </div>
);

export default ScoreCard;
