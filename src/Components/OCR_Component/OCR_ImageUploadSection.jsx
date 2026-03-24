import React from "react";
import { Upload, X, Image as ImageIcon, Loader2, FileText } from "lucide-react";

const OCR_ImageUploadSection = ({
  file,
  preview,
  dragActive,
  loading,
  handleFileChange,
  handleDragOver,
  handleDragLeave,
  handleDrop,
  handleRemove,
  handleConvert,
  fileInputRef,
}) => {
  return (
    <div className="space-y-4">
      <div
        className="relative"
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}>
        <label
          htmlFor="dropzone-file"
          className={`w-full h-64 border-2 border-dashed rounded-2xl cursor-pointer transition-all duration-300 flex flex-col items-center justify-center
            ${dragActive ? "border-primary bg-primary/10" : "border-neutral"}
            ${
              file
                ? "bg-success/10 border-success"
                : "bg-base-100 hover:bg-base-300"
            }
          `}>
          {preview ? (
            <div className="relative w-full h-full rounded-2xl overflow-hidden">
              {file?.type.startsWith("image/") ? (
                <img
                  src={preview}
                  alt="Preview"
                  className="w-full h-full object-contain"
                />
              ) : (
                <div className="flex flex-col items-center justify-center h-full text-base-content/70">
                  <FileText className="w-16 h-16 mb-2" />
                  <p className="text-sm font-medium">{file.name}</p>
                </div>
              )}
              <button
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  handleRemove();
                }}
                className="absolute top-2 right-2 bg-error text-error-content p-1.5 rounded-full shadow-md hover:bg-error/80">
                <X className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="text-center p-6">
              <Upload className="w-12 h-12 mx-auto mb-3 text-base-content/50" />
              <p className="text-base-content font-medium">
                <span className="text-primary">Click to upload</span> or drag &
                drop
              </p>
              <p className="text-xs text-base-content/60 mt-1">
                JPG, PNG, PDF (Max 5MB)
              </p>
            </div>
          )}
          <input
            ref={fileInputRef}
            id="dropzone-file"
            type="file"
            accept="image/*,application/pdf"
            onChange={handleFileChange}
            className="hidden"
          />
        </label>
      </div>

      {file && (
        <button
          onClick={handleConvert}
          disabled={loading}
          className="w-full btn btn-primary flex items-center justify-center gap-2">
          {loading ? (
            <>
              <Loader2 className="animate-spin w-5 h-5" />
              Processing...
            </>
          ) : (
            <>
              <ImageIcon className="w-5 h-5" />
              Convert to Text
            </>
          )}
        </button>
      )}
    </div>
  );
};

export default OCR_ImageUploadSection;
