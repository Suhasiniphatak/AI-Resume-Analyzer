import React from "react";

const Hero = () => {
  return (
    <section className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-700 text-white py-16">

      <div className="max-w-6xl mx-auto px-6 text-center">

        <h1 className="text-6xl font-bold">
          AI Resume Analyzer
        </h1>

        <p className="mt-6 text-xl text-blue-100 max-w-3xl mx-auto">
          Upload your resume and get an instant ATS score,
          strengths, weaknesses, skills, and AI-powered suggestions
          using Google Gemini.
        </p>

        {/* <a href="#upload">

          <button className="mt-10 bg-white text-blue-700 font-bold px-8 py-4 rounded-xl hover:scale-105 transition">

            Analyze Resume

          </button>

        </a> */}

      </div>

    </section>
  );
};

export default Hero;