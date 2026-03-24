import React from "react";

function About() {
  const features = [
    "Extract text from images and PDFs",
    "Supports multiple languages",
    "Copy, edit, or download extracted text",
    "User-friendly interface",
    "Fast and accurate processing",
  ];

  const technologies = [
    "React (Frontend)",
    "Python (Django/Flask)",
    "Tesseract OCR / EasyOCR",
  ];

  return (
    <div className="max-w-6xl mx-auto p-8 bg-base-100 text-base-content transition-all duration-300">

      {/* Heading */}
      <h1 className="text-4xl font-bold text-primary text-center mb-12">
        About OCR Project
      </h1>

      {/* Project Overview */}
      <section className="mb-12 text-center">
        <h2 className="text-2xl font-semibold mb-4 text-secondary">
          Project Overview
        </h2>
        <p className="text-base-content/80 max-w-2xl mx-auto">
          This OCR (Optical Character Recognition) project extracts text from images and PDFs accurately 
          and quickly. It is designed to simplify document management and make text extraction effortless 
          for everyone.
        </p>
      </section>

      {/* Cards Section */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        
        {/* Features Card */}
        <div className="bg-base-100 shadow-md rounded-xl p-6 hover:shadow-xl border border-base-300 transition-all">
          <h3 className="text-xl font-semibold mb-4 text-primary">Features</h3>
          <ul className="list-disc list-inside text-base-content/80 space-y-2">
            {features.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </div>

        {/* Technology Card */}
        <div className="bg-base-100 shadow-md rounded-xl p-6 hover:shadow-xl border border-base-300 transition-all">
          <h3 className="text-xl font-semibold mb-4 text-primary">Technology</h3>
          <ul className="list-disc list-inside text-base-content/80 space-y-2">
            {technologies.map((tech, idx) => (
              <li key={idx}>{tech}</li>
            ))}
          </ul>
        </div>

        {/* Creator Card */}
        <div className="bg-base-100 shadow-md rounded-xl p-6 hover:shadow-xl border border-base-300 transition-all">
          <h3 className="text-xl font-semibold mb-4 text-primary">About the Creator</h3>
          <p className="text-base-content/80">
            Developed by <span className="font-medium text-secondary">TEAM_NAME</span>, passionate 
            about AI, automation, and simplifying digital workflows.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="text-center">
        <h2 className="text-2xl font-semibold mb-4 text-secondary">Contact</h2>
        <p className="text-base-content/80">
          Have questions or suggestions? Reach out at{" "}
          <span className="text-primary font-medium">ragib@example.com</span>
        </p>
      </section>
    </div>
  );
}

export default About;
