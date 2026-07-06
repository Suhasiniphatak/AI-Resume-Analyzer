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
// Gemini Setup
// ----------------------

console.log("Loaded API Key:", process.env.GEMINI_API_KEY);

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const model = genAI.getGenerativeModel({
  model: "gemini-2.5-flash",
});

// ----------------------
// Multer Setup
// ----------------------

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },

  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({
  storage,
});

// ----------------------
// Home Route
// ----------------------

app.get("/", (req, res) => {
  res.json({
    message: "🚀 AI Resume Analyzer Backend Running",
  });
});

// ----------------------
// Upload Resume Route
// ----------------------

app.post("/upload", upload.single("resume"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        message: "No resume uploaded.",
      });
    }

    // Read uploaded PDF
    const pdfBuffer = fs.readFileSync(req.file.path);

    // Extract text
    const pdfData = await pdfParse(pdfBuffer);

    // Gemini Prompt
    const prompt = `
You are a professional ATS Resume Analyzer.

Analyze the following resume.

Resume:
${pdfData.text}

Return ONLY valid JSON.

Do NOT use markdown.
Do NOT use triple backticks.
Do NOT explain anything.

Return exactly like this:

{
  "score": 0,
  "summary": "",
  "skills": [],
  "strengths": [],
  "weaknesses": [],
  "suggestions": []
}
`;

    // Ask Gemini
    const result = await model.generateContent(prompt);

    let aiResponse = result.response.text();

    console.log("========== Gemini Response ==========");
    console.log(aiResponse);

    // Remove markdown if Gemini adds it
    aiResponse = aiResponse
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    // Convert string -> JSON
    const analysis = JSON.parse(aiResponse);

    // Send to React
    res.json(analysis);
  } catch (error) {
    console.error("FULL ERROR:");
    console.error(error);

    res.status(500).json({
      message: error.message,
    });
  }
});

// ----------------------
// Server
// ----------------------

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});