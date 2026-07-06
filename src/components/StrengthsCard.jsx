import React from 'react'

const StrengthsCard = ({ strengths }) => {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 mt-6">
      <h2 className="text-2xl font-bold mb-4">
        💪 Strengths
      </h2>

      <div className="space-y-3">
        {strengths.map((item, index) => (
          <div
            key={index}
            className="bg-green-100 text-green-700 p-3 rounded-lg"
          >
            ✅ {item}
          </div>
        ))}
      </div>
    </div>
  );
};

export default StrengthsCard