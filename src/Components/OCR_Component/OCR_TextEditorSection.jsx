import React from "react";
import { Download, FileText } from "lucide-react";

const OCR_TextEditorSection = ({
    editableText,
    setEditableText,
    ocrResult,
    handleDownloadPDF,
    handleDownloadTXT,
    loading,
}) => {
    return (
        <div className="flex flex-col space-y-4 bg-base-100">
            <div className=" rounded-xl p-4 shadow-inner flex-1 flex flex-col">
                <div className="flex items-center justify-between mb-2">
                    <h2 className="text-xl font-semibold text-primary">Extracted Text</h2>
                    {ocrResult?.ocr_confidence !== undefined && (
                        <span className="text-sm text-base-content/70">
                            Confidence: {ocrResult.ocr_confidence.toFixed(1)}%
                        </span>
                    )}
                </div>

                <textarea
                    value={editableText}
                    onChange={(e) => setEditableText(e.target.value)}
                    placeholder="OCR result will appear here... Edit freely!"
                    className="flex-1 w-full min-h-[40vh] bg-base-200 border border-neutral rounded-lg p-4 text-base-content resize-none focus:outline-none focus:ring-2 focus:ring-primary"
                    spellCheck={false}
                    disabled={loading}
                />

                {ocrResult?.debug_image_url && (
                    <p className="text-xs text-base-content/60 mt-2">
                        <a
                            href={ocrResult.debug_image_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="underline hover:text-primary"
                        >
                            View debug image
                        </a>
                    </p>
                )}
            </div>

            {editableText && (
                <div className="flex gap-2">
                    <button
                        onClick={handleDownloadPDF}
                        className="flex-1 btn btn-secondary flex items-center justify-center gap-2"
                    >
                        <Download className="w-4 h-4" /> PDF
                    </button>
                    <button
                        onClick={handleDownloadTXT}
                        className="flex-1 btn btn-outline flex items-center justify-center gap-2"
                    >
                        <FileText className="w-4 h-4" /> TXT
                    </button>
                </div>
            )}
        </div>
    );
};

export default OCR_TextEditorSection;
