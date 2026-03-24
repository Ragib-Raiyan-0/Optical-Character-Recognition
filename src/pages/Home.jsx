// src/Pages/HomePage.jsx
import React from "react";
import { Link } from "react-router-dom";

const HomePage = () => {
  return (
    <div className="min-h-screen bg-base-100 text-base-content transition-all duration-500">

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center py-20 px-6 md:py-32 md:px-12 max-w-6xl mx-auto">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold bg-gradient-to-r from-primary to-secondary text-transparent bg-clip-text drop-shadow-lg">
          Convert Image to Text — Instantly
        </h1>
        <p className="mt-4 text-lg md:text-xl text-base-content max-w-2xl">
          AI-powered OCR system. Upload your image, extract text, edit, and download — all in one place.
        </p>

        <Link
          to="/OCR_Convert"
          className="mt-8 inline-block btn bg-gradient-to-r from-primary to-secondary text-primary-content font-semibold py-3 px-8 rounded-lg shadow-lg hover:shadow-xl transition-all"
        >
          🚀 Start OCR Conversion
        </Link>
      </section>

      {/* Features Section */}
      <section className="py-16 px-6 md:px-12 bg-base-200 transition-all">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              title: "📤 Upload Any Format",
              desc: "Upload PNG, JPG, PDF — up to 5MB. Quick and secure.",
            },
            {
              title: "📝 Edit Extracted Text",
              desc: "Modify extracted text directly from OCR output.",
            },
            {
              title: "📥 Download as PDF/TXT",
              desc: "Export extracted text as .txt or .pdf instantly.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="bg-base-100 p-6 md:p-8 rounded-2xl shadow-md hover:shadow-xl border border-base-300 transition-all"
            >
              <h3 className="text-2xl font-bold text-base-content mb-3">
                {item.title}
              </h3>
              <p className="text-base-content/80">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Last Section */}
      <section className="text-center py-16 px-6 md:px-12">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-base-content">
          Store & Check Previous OCR History 📂
        </h2>
        <p className="text-base-content/80 mb-6 max-w-xl mx-auto">
          Access converted files, download again, and re-edit whenever needed!
        </p>
        <Link
          to="/OCR_History"
          className="btn btn-primary font-semibold py-3 px-8 shadow-md transition-all"
        >
          View OCR History
        </Link>
      </section>

      {/* Footer */}
      <footer className="py-6 text-center bg-base-300 text-base-content border-t border-base-200">
        © {new Date().getFullYear()} I TO T | All Rights Reserved.
      </footer>
    </div>
  );
};

export default HomePage;
