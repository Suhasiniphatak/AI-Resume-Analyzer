import React from "react";
import { jsPDF } from "jspdf";

const DownloadReport = ({ result }) => {
  const downloadPDF = () => {
    const doc = new jsPDF();

    let y = 20;
    const pageHeight = doc.internal.pageSize.height;

    const checkPage = () => {
      if (y > pageHeight - 20) {
        doc.addPage();
        y = 20;
      }
    };

    // Title
    doc.setFontSize(20);
    doc.text("AI Resume Analysis Report", 20, y);

    y += 15;

    doc.setFontSize(14);
    doc.text(`ATS Score: ${result.score}%`, 20, y);

    y += 15;

    // Summary
    doc.setFontSize(16);
    doc.text("Summary", 20, y);

    y += 8;

    doc.setFontSize(11);
    const summary = doc.splitTextToSize(result.summary, 170);
    doc.text(summary, 20, y);

    y += summary.length * 7 + 10;

    checkPage();

    // Skills
    doc.setFontSize(16);
    doc.text("Skills", 20, y);

    y += 8;

    doc.setFontSize(11);

    result.skills.forEach((skill) => {
      checkPage();
      doc.text("• " + skill, 25, y);
      y += 7;
    });

    y += 10;

    checkPage();

    // Strengths
    doc.setFontSize(16);
    doc.text("Strengths", 20, y);

    y += 8;

    doc.setFontSize(11);

    result.strengths.forEach((item) => {
      checkPage();
      const lines = doc.splitTextToSize("• " + item, 165);
      doc.text(lines, 25, y);
      y += lines.length * 7;
    });

    y += 10;

    checkPage();

    // Weaknesses
    doc.setFontSize(16);
    doc.text("Weaknesses", 20, y);

    y += 8;

    doc.setFontSize(11);

    result.weaknesses.forEach((item) => {
      checkPage();
      const lines = doc.splitTextToSize("• " + item, 165);
      doc.text(lines, 25, y);
      y += lines.length * 7;
    });

    y += 10;

    checkPage();

    // Suggestions
    doc.setFontSize(16);
    doc.text("Suggestions", 20, y);

    y += 8;

    doc.setFontSize(11);

    result.suggestions.forEach((item) => {
      checkPage();
      const lines = doc.splitTextToSize("• " + item, 165);
      doc.text(lines, 25, y);
      y += lines.length * 7;
    });

    doc.save("Resume_Analysis_Report.pdf");
  };

  return (
    <button
      onClick={downloadPDF}
      className="mt-8 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl"
    >
      📄 Download Report
    </button>
  );
};

export default DownloadReport;