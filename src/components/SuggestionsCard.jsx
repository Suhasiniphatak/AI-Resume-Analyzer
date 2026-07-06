import React from 'react'

const SuggestionsCard = ({ suggestions }) => {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 mt-6">
      <h2 className="text-2xl font-bold mb-4">
        💡 Suggestions
      </h2>

      <div className="space-y-3">
        {suggestions.map((item, index) => (
          <div
            key={index}
            className="bg-yellow-100 text-yellow-800 p-3 rounded-lg"
          >
            {item}
          </div>
        ))}
      </div>
    </div>
  );
};


export default SuggestionsCard