import React from 'react'

const WeaknessesCard = ({ weaknesses }) => {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 mt-6">
      <h2 className="text-2xl font-bold mb-4">
        ⚠ Weaknesses
      </h2>

      <div className="space-y-3">
        {weaknesses.map((item, index) => (
          <div
            key={index}
            className="bg-red-100 text-red-700 p-3 rounded-lg"
          >
            ❌ {item}
          </div>
        ))}
      </div>
    </div>
  );
};

export default WeaknessesCard