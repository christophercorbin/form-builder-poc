"use client";

import { FormPage } from "@/types";
import { Plus, Trash2, ChevronLeft, ChevronRight } from "lucide-react";

interface PageManagerProps {
  pages: FormPage[];
  currentPageIndex: number;
  onPageChange: (index: number) => void;
  onAddPage: () => void;
  onRemovePage: (index: number) => void;
  onReorderPage: (fromIndex: number, toIndex: number) => void;
}

export function PageManager({
  pages,
  currentPageIndex,
  onPageChange,
  onAddPage,
  onRemovePage,
  onReorderPage,
}: PageManagerProps) {
  const canMoveLeft = currentPageIndex > 0;
  const canMoveRight = currentPageIndex < pages.length - 1;

  return (
    <div className="bg-white border-b border-gray-200 px-4 py-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 flex-1 overflow-x-auto">
          {pages.map((page, index) => (
            <div key={page.id} className="flex items-center gap-1">
              <button
                onClick={() => onPageChange(index)}
                className={`
                  px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap
                  ${
                    index === currentPageIndex
                      ? "bg-blue-600 text-white"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }
                `}
              >
                {page.title}
              </button>
              {pages.length > 1 && (
                <button
                  onClick={() => {
                    if (confirm(`Remove page "${page.title}"?`)) {
                      onRemovePage(index);
                    }
                  }}
                  className="p-1 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded transition-colors"
                  title="Remove page"
                >
                  <Trash2 className="w-3 h-3" />
                </button>
              )}
            </div>
          ))}
          <button
            onClick={onAddPage}
            className="flex items-center gap-1 px-3 py-2 text-sm bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors whitespace-nowrap"
            title="Add page"
          >
            <Plus className="w-4 h-4" />
            Add Page
          </button>
        </div>

        {/* Page Reordering */}
        <div className="flex items-center gap-1 ml-4">
          <button
            onClick={() => onReorderPage(currentPageIndex, currentPageIndex - 1)}
            disabled={!canMoveLeft}
            className={`
              p-2 rounded transition-colors
              ${
                canMoveLeft
                  ? "text-gray-700 hover:bg-gray-100"
                  : "text-gray-300 cursor-not-allowed"
              }
            `}
            title="Move page left"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={() => onReorderPage(currentPageIndex, currentPageIndex + 1)}
            disabled={!canMoveRight}
            className={`
              p-2 rounded transition-colors
              ${
                canMoveRight
                  ? "text-gray-700 hover:bg-gray-100"
                  : "text-gray-300 cursor-not-allowed"
              }
            `}
            title="Move page right"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Page Info */}
      <div className="mt-2 text-xs text-gray-500">
        Page {currentPageIndex + 1} of {pages.length}
        {pages[currentPageIndex].description && (
          <span className="ml-2">• {pages[currentPageIndex].description}</span>
        )}
      </div>
    </div>
  );
}
