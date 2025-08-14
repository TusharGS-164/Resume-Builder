const TextArea = ({ label, name, value, onChange }) => (
  <div className="flex flex-col">
    <label className="mb-1 text-indigo-700 font-semibold">{label}</label>
    <textarea
      name={name}
      rows={4}
      value={value}
      onChange={onChange}
      className="p-3 border border-indigo-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
      placeholder={`Enter ${label.toLowerCase()}`}
    />
  </div>
);

export default TextArea;
