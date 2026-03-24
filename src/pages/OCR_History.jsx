import React, { useState } from "react";
import { ScrollText, Star, Trash2, Save } from "lucide-react";
import jsPDF from "jspdf";
import OCR_TextEditorSection from "../Components/OCR_Component/OCR_TextEditorSection";

const OCR_History = () => {
  const [history, setHistory] = useState([
    {
      id: 1,
      title: "Invoice #2025",
      ocrDate: "2025-11-10 21:45",
      extracted_text: "This is a sample OCR result for invoice text.",
      ocr_confidence: 95.3,
      favorite: true,
    },
    {
      id: 2,
      title: "Handwritten Note",
      ocrDate: "2025-11-09 18:10",
      extracted_text: "Handwritten text converted to OCR text content.",
      ocr_confidence: 91.8,
      favorite: false,
    },
  ]);

  const [selected, setSelected] = useState(history[0]);
  const [editableText, setEditableText] = useState(selected?.extracted_text || "");
  const [saving, setSaving] = useState(false);

  // Sidebar
  const handleSelect = (item) => {
    setSelected(item);
    setEditableText(item.extracted_text);
  };

  // Favorite button toggle
  const handleFavorite = (id) => {
    setHistory((prev) =>
      prev.map((h) => (h.id === id ? { ...h, favorite: !h.favorite } : h))
    );
  };

  // Delete handle
  const handleDelete = (id) => {
    const filtered = history.filter((h) => h.id !== id);
    setHistory(filtered);
    setSelected(filtered[0] || null);
  };

  // Auto-update edited text in memory
  const handleTextChange = (text) => {
    setEditableText(text);
    setHistory((prev) =>
      prev.map((h) =>
        h.id === selected.id
          ? { ...h, extracted_text: text, ocrDate: new Date().toLocaleString() }
          : h
      )
    );
    setSelected((prev) => ({
      ...prev,
      extracted_text: text,
      ocrDate: new Date().toLocaleString(),
    }));
  };

  // Download handlers
  const handleDownloadPDF = () => {
    if (!editableText.trim()) return;
    const doc = new jsPDF();
    const splitText = doc.splitTextToSize(editableText, 180);
    doc.text(splitText, 15, 20);
    doc.save(`${selected.title}_OCR.pdf`);
  };

  const handleDownloadTXT = () => {
    if (!editableText.trim()) return;
    const blob = new Blob([editableText], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${selected.title}_OCR.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Save handler (simulate backend call)
const handleSave = async () => {
  if (!selected) {
    alert("Select an OCR item first");
    return;
  }

  if (!editableText.trim()) {
    alert("Text is empty, cannot save");
    return;
  }

  setSaving(true);

  try {
    const response = await fetch("http://localhost/ocr_project/saveOCR.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        image_name: selected.title || "No Title",
        extracted_text: editableText || "No Text",
      }),
    });

    const result = await response.json();
    alert(result.message);
  } catch (error) {
    alert("Failed to connect to server");
  } finally {
    setSaving(false);
  }
};



  return (
    <div className="flex min-h-screen bg-base-200 text-base-content">
      {/* Sidebar */}
      <div className="w-64 bg-base-100 border-r border-base-300 p-4 flex flex-col">
        <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
          <ScrollText className="w-5 h-5 text-primary" /> OCR History
        </h2>
        <div className="flex-1 overflow-y-auto space-y-2">
          {history.map((item) => (
            <div
              key={item.id}
              onClick={() => handleSelect(item)}
              className={`p-3 rounded-xl cursor-pointer flex justify-between items-center transition ${selected?.id === item.id
                ? "bg-primary text-primary-content"
                : "hover:bg-base-300"
                }`}
            >
              <div>
                <h3 className="font-semibold truncate max-w-[120px]">
                  {item.title}
                </h3>
                <p className="text-xs opacity-70">{item.ocrDate}</p>
              </div>
              <Star
                onClick={(e) => {
                  e.stopPropagation();
                  handleFavorite(item.id);
                }}
                className={`w-5 h-5 cursor-pointer ${item.favorite
                  ? "fill-yellow-400 text-yellow-400"
                  : "text-base-content/50"
                  }`}
              />
            </div>
          ))}
          {history.length === 0 && (
            <p className="text-sm text-center text-base-content/60 mt-10">
              No OCR history yet.
            </p>
          )}
        </div>
      </div>

      {/* Main Editor Section */}
      <div className="flex-1 flex flex-col p-6 bg-base-100 overflow-hidden">
        {selected ? (
          <>
            {/* Header */}
            <div className="flex justify-between items-center mb-4 flex-wrap">
              <div>
                <h2 className="text-2xl font-bold text-primary">
                  {selected.title}
                </h2>
                <p className="text-xs opacity-60">
                  Last updated: {selected.ocrDate}
                </p>
              </div>

              <div className="flex gap-2 mt-2 sm:mt-0">
                <button
                  onClick={handleSave}
                  disabled={saving}
                  className="btn btn-sm btn-success flex items-center gap-2"
                >
                  <Save className="w-4 h-4" />
                  {saving ? "Saving..." : "Save"}
                </button>
                <button
                  onClick={() => handleDelete(selected.id)}
                  className="btn btn-sm btn-error flex items-center gap-2"
                >
                  <Trash2 className="w-4 h-4" /> Delete
                </button>
              </div>
            </div>

            {/* Reused Text Editor Section */}
            <div className="flex-1 overflow-hidden">
              <OCR_TextEditorSection
                editableText={editableText}
                setEditableText={handleTextChange}
                ocrResult={selected}
                handleDownloadPDF={handleDownloadPDF}
                handleDownloadTXT={handleDownloadTXT}
                loading={saving}
              />
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center text-base-content/60">
            <p>Select an OCR item from the sidebar</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default OCR_History;
