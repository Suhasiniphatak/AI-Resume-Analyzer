import React from "react";

const ATSBreakdown = ({ score }) => {

  const formatting = Math.min(score + 5, 100);
  const keywords = Math.max(score - 8, 0);
  const skills = Math.min(score + 2, 100);
  const experience = Math.max(score - 5, 0);

  const Card = ({ title, value, color }) => (
    <div className="bg-white rounded-xl shadow-md p-5">

      <h3 className="font-semibold text-gray-600 mb-3">
        {title}
      </h3>

      <div className="w-full bg-gray-200 rounded-full h-3">

        <div
          className={color}
          style={{ width: `${value}%` }}
        ></div>

      </div>

      <p className="mt-3 font-bold text-lg">
        {value}%
      </p>

    </div>
  );

  return (

    <div className="mt-10">

      <h2 className="text-3xl font-bold mb-6">
        ATS Breakdown
      </h2>

      <div className="grid md:grid-cols-2 gap-6">

        <Card
          title="Formatting"
          value={formatting}
          color="bg-green-500 h-3 rounded-full"
        />

        <Card
          title="Keywords"
          value={keywords}
          color="bg-blue-500 h-3 rounded-full"
        />

        <Card
          title="Skills Match"
          value={skills}
          color="bg-purple-500 h-3 rounded-full"
        />

        <Card
          title="Experience"
          value={experience}
          color="bg-yellow-500 h-3 rounded-full"
        />

      </div>

    </div>

  );
};

export default ATSBreakdown;