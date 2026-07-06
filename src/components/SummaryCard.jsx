import React from 'react'

const SummaryCard = ({ summary }) => {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 mt-6">
      <h2 className="text-2xl font-bold mb-4">
        📝 Professional Summary
      </h2>

      <p className="text-gray-700 leading-8">
        {summary}
      </p>
    </div>
  );
};

export default SummaryCard