import React, { useState } from "react";
import ScoreCard from "./ScoreCard";
import SummaryCard from "./SummaryCard";
import SkillsCard from "./SkillsCard";
import StrengthsCard from "./StrengthsCard";
import WeaknessesCard from "./WeaknessesCard";
import SuggestionsCard from "./SuggestionsCard";
import ATSBreakdown from "./ATSBreakdown";
import DownloadReport from "./DownloadReport";

const UploadBox = () => {
  const [file, setFile] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState(null);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
    setResult(null);
  };

  const handleAnalyze = async () => {
    if (!file) {
      alert("Please select a resume first!");
      return;
    }

    try {
      setAnalyzing(true);

      const formData = new FormData();
      formData.append("resume", file);

      // ✅ Correct Render Backend URL
      const response = await fetch(
        "https://ai-resume-analyzer-hqhh.onrender.com/upload",
        {
          method: "POST",
          body: formData,
        }
      );

      const text = await response.text();

console.log("RAW RESPONSE:");
console.log(text);

let data;

try {
  data = JSON.parse(text);
} catch (e) {
  console.error("Not JSON:", text);
  alert(text);
  return;
}

      console.log("SERVER RESPONSE:", data);

      if (!response.ok) {
        throw new Error(data.message || "Upload failed");
      }

      setResult(data);
    } catch (error) {
      console.error(error);
      alert(error.message || "Something went wrong!");
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <div className="flex flex-col items-center min-h-screen bg-gray-100 p-6 gap-5">

      <h1 className="text-4xl font-bold">
        🤖 AI Resume Analyzer
      </h1>

      <label
        className="
          w-full
          max-w-3xl
          border-2
          border-dashed
          border-blue-300
          rounded-3xl
          bg-white
          p-16
          cursor-pointer
          shadow-lg
          hover:shadow-2xl
          hover:border-blue-500
          transition-all
          duration-300
          text-center
        "
      >
        <input
          type="file"
          className="hidden"
          onChange={handleFileChange}
        />

        <div className="text-6xl mb-4">📄</div>

        <h2 className="text-3xl font-bold">
          Click to Upload Resume
        </h2>

        <p className="text-gray-500 mt-3">
          Drag & Drop or Browse
        </p>

        <p className="text-gray-400 mt-2">
          PDF • DOC • DOCX
        </p>
      </label>

      {file && (
        <p className="text-blue-600 font-medium">
          📄 {file.name}
        </p>
      )}

      <button
        onClick={handleAnalyze}
        disabled={analyzing}
        className="
          bg-gradient-to-r
          from-blue-600
          to-indigo-600
          text-white
          font-semibold
          px-10
          py-4
          rounded-xl
          hover:scale-105
          transition
          duration-300
          shadow-lg
          disabled:opacity-60
        "
      >
        {analyzing ? "Analyzing..." : "Analyze Resume"}
      </button>

      {result && (
        <div className="w-full max-w-4xl space-y-6">

          <ScoreCard score={result.score} />

          <ATSBreakdown score={result.score} />

          <SummaryCard summary={result.summary} />

          <SkillsCard skills={result.skills} />

          <StrengthsCard strengths={result.strengths} />

          <WeaknessesCard weaknesses={result.weaknesses} />

          <SuggestionsCard suggestions={result.suggestions} />

          <div className="flex justify-center mt-10">
            <DownloadReport result={result} />
          </div>

        </div>
      )}
    </div>
  );
};

export default UploadBox;