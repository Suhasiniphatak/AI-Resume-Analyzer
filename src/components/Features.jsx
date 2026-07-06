import React from "react";

const features = [
  {
    icon: "🤖",
    title: "AI Analysis",
    desc: "Google Gemini analyzes your resume like a recruiter.",
  },
  {
    icon: "📊",
    title: "ATS Score",
    desc: "Get an estimated ATS compatibility score instantly.",
  },
  {
    icon: "🚀",
    title: "Skills Detection",
    desc: "Automatically identifies technical and soft skills.",
  },
  {
    icon: "💡",
    title: "Smart Suggestions",
    desc: "Receive AI-powered improvements to strengthen your resume.",
  },
];

const Features = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center mb-14">
          Why Use Our AI Resume Analyzer?
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {features.map((item, index) => (
            <div
              key={index}
              className="bg-gray-50 rounded-2xl p-8 shadow hover:shadow-xl transition duration-300 text-center"
            >

              <div className="text-5xl mb-5">
                {item.icon}
              </div>

              <h3 className="text-xl font-bold mb-3">
                {item.title}
              </h3>

              <p className="text-gray-600">
                {item.desc}
              </p>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Features;