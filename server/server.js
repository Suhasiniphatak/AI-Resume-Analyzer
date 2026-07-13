require("dotenv").config();

const express = require("express");
const cors = require("cors");
const multer = require("multer");
const fs = require("fs");
const pdfParse = require("pdf-parse");
const { GoogleGenerativeAI } = require("@google/generative-ai");

const app = express();

app.use(cors());
app.use(express.json());

// ----------------------
// Gemini
// ----------------------

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const model = genAI.getGenerativeModel({
  model: "gemini-2.5-flash",
});

// ----------------------
// Multer
// ----------------------

const upload = multer({
  storage: multer.memoryStorage(),
});

// ----------------------
// Routes
// ----------------------

app.get("/", (req, res) => {
  res.json({
    message: "🚀 AI Resume Analyzer Backend Running",
  });
});

app.post("/upload", upload.single("resume"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        message: "No resume uploaded.",
      });
    }

    const pdfBuffer = req.file.buffer;

    const pdfData = await pdfParse(pdfBuffer);

    const currentDate = new Date().toLocaleDateString("en-US", {
      month: "long",
      year: "numeric",
    });
    const prompt = `
You are a professional ATS Resume Analyzer.

Today's date is ${currentDate}.

When checking work experience and education dates,
use today's date as the reference.
Do NOT assume an earlier year.

Analyze this resume.

Resume:
${pdfData.text}

Return ONLY JSON.

{
  "score": 0,
  "summary": "",
  "skills": [],
  "strengths": [],
  "weaknesses": [],
  "suggestions": []
}
`;



    const result = await model.generateContent(prompt);

    let text = result.response.text();

    text = text
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    const analysis = JSON.parse(text);

    // Delete uploaded file after processing


    res.json(analysis);

  } catch (err) {
    console.error(err);

    res.status(500).json({
      message: err.message,
    });
  }
});

// ----------------------
// Start Server
// ----------------------

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on ${PORT}`);
});