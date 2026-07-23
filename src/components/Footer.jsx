import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-10 mt-20">

      <div className="max-w-6xl mx-auto text-center">

        <h2 className="text-3xl font-bold">
          AI Resume Analyzer
        </h2>

        <p className="mt-3 text-gray-400">
          Built with React, Express.js and Google Gemini AI
        </p>


        <div className="flex justify-center gap-8 mt-8">

          <a
            href="https://github.com/Suhasiniphatak"
            target="_blank"
            rel="noreferrer"
            className="hover:text-blue-400"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/suhasini-phatak-80b75125b/"
            target="_blank"
            rel="noreferrer"
            className="hover:text-blue-400"
          >
            LinkedIn
          </a>

          <a
            href="mailto:phataksuhasini16@gmail.com"
            className="hover:text-blue-400"
          >
            Email
          </a>

        </div>

        <p className="mt-8 text-gray-500">
          © 2026 Suhasini Phatak. All Rights Reserved.
        </p>

      </div>

    </footer>
  );
};

export default Footer;