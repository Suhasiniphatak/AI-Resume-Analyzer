import React from "react";
import {
  CircularProgressbar,
  buildStyles,
} from "react-circular-progressbar";

import "react-circular-progressbar/dist/styles.css";

const ScoreCard = ({ score }) => {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-8 mt-8">

      <h2 className="text-3xl font-bold text-center mb-8">
        ATS Resume Score
      </h2>

      <div className="w-52 h-52 mx-auto">

        <CircularProgressbar
          value={score}
          text={`${score}%`}
          styles={buildStyles({
            textSize: "18px",
            pathColor:
              score >= 80
                ? "#22c55e"
                : score >= 60
                ? "#f59e0b"
                : "#ef4444",
            textColor: "#111827",
            trailColor: "#e5e7eb",
          })}
        />

      </div>

      <p className="text-center text-gray-500 mt-6">
        Overall ATS Compatibility
      </p>

    </div>
  );
};

export default ScoreCard;