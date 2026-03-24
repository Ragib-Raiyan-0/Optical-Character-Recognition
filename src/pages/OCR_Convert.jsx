import React, { useState, useRef } from "react";
import jsPDF from "jspdf";
import OCR_ImageUploadSection from "../Components/OCR_Component/OCR_ImageUploadSection";
import OCR_TextEditorSection from "../Components/OCR_Component/OCR_TextEditorSection";
const OCR_Convert = () => {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [dragActive, setDragActive] = useState(false);
  const [loading, setLoading] = useState(false);
  const [ocrResult, setOcrResult] = useState(null);
  const [editableText, setEditableText] = useState("");
  const fileInputRef = useRef(null);

  // ---- File Handling ----
  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile && selectedFile.size <= 5 * 1024 * 1024) {
      setFile(selectedFile);
      setPreview(URL.createObjectURL(selectedFile));
      setOcrResult(null);
      setEditableText("");
    } else {
      alert("File must be under 5MB");
    }
  };

  const handleRemove = () => {
    setFile(null);
    setPreview(null);
    setOcrResult(null);
    setEditableText("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleDragOver = (e) => { e.preventDefault(); setDragActive(true); };
  const handleDragLeave = (e) => { e.preventDefault(); setDragActive(false); };
  const handleDrop = (e) => {
    e.preventDefault();
    setDragActive(false);
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile && droppedFile.size <= 5 * 1024 * 1024) {
      setFile(droppedFile);
      setPreview(URL.createObjectURL(droppedFile));
      setOcrResult(null);
      setEditableText("");
    } else {
      alert("File must be under 5MB");
    }
  };

  // ---- OCR Call ----
  const handleConvert = async () => {
    if (!file) return alert("Please select a file first.");

    const formData = new FormData();
    formData.append("file", file);

    setLoading(true);
    setOcrResult(null);
    setEditableText("");

    try {
      const response = await fetch("http://127.0.0.1:8000/api/ocr/upload/?file", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`HTTP ${response.status}: ${errorText}`);
      }

      const data = await response.json();
      setOcrResult(data);
      setEditableText(data.extracted_text || "");
    } catch (error) {
      alert("Failed to connect to OCR server. Ensure Django is running.");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  // ---- Download Handlers ----
  const handleDownloadPDF = () => {
    if (!editableText.trim()) return;
    const doc = new jsPDF();
    const splitText = doc.splitTextToSize(editableText, 180);
    doc.text(splitText, 15, 20);
    doc.save(`${file?.name.replace(/\.[^/.]+$/, "") || "ocr"}_extracted.pdf`);
  };

  const handleDownloadTXT = () => {
    if (!editableText.trim()) return;
    const blob = new Blob([editableText], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${file?.name.replace(/\.[^/.]+$/, "") || "ocr"}_extracted.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="p-6 md:p-8 min-h-screen bg-base-100 text-base-content">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-extrabold text-primary">
            OCR Text Extractor
          </h1>
          <p className="mt-2 text-lg text-secondary">
            Upload → Convert → Edit → Download
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 bg-base-200 rounded-2xl shadow-xl p-6 justify-center items-center">
          <OCR_ImageUploadSection
            file={file}
            preview={preview}
            dragActive={dragActive}
            loading={loading}
            handleFileChange={handleFileChange}
            handleDragOver={handleDragOver}
            handleDragLeave={handleDragLeave}
            handleDrop={handleDrop}
            handleRemove={handleRemove}
            handleConvert={handleConvert}
            fileInputRef={fileInputRef}
          />

          <OCR_TextEditorSection
            editableText={editableText}
            setEditableText={setEditableText}
            ocrResult={ocrResult}
            handleDownloadPDF={handleDownloadPDF}
            handleDownloadTXT={handleDownloadTXT}
            loading={loading}
          />
        </div>
      </div>
    </div>
  );
};

export default OCR_Convert;
