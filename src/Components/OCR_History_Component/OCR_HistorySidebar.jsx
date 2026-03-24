import React from "react";
import HistoryItem from "./HistoryItem";
import { ScrollText } from "lucide-react";

const OCR_HistorySidebar = ({ items, selectedId, onSelect, onFavorite }) => {
    return (
        <div className="w-64 bg-base-100 border-r border-base-300 p-4 flex flex-col">
            <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold flex items-center gap-2">
                    <ScrollText className="w-5 h-5 text-primary" /> OCR History
                </h2>
            </div>
            <div className="flex-1 overflow-y-auto space-y-2">
                {items.map((item) => (
                    <HistoryItem
                        key={item.id}
                        item={item}
                        isActive={item.id === selectedId}
                        onSelect={() => onSelect(item)}
                        onFavorite={() => onFavorite(item.id)}
                    />
                ))}
                {items.length === 0 && (
                    <p className="text-sm text-center text-base-content/60 mt-10">
                        No OCR history yet.
                    </p>
                )}
            </div>
        </div>
    );
};

export default OCR_HistorySidebar;
