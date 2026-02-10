"use client";

import { useDraggable } from "@dnd-kit/core";
import { Pattern } from "@/types";
import { Search } from "lucide-react";
import { useState } from "react";

interface PatternCardProps {
  pattern: Pattern;
}

function PatternCard({ pattern }: PatternCardProps) {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: pattern.id,
  });

  const isBlock = pattern.type === "block";

  return (
    <div
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      className={`
        bg-white p-3 rounded-lg border-2 
        hover:shadow-md cursor-grab
        transition-all duration-200
        ${isDragging ? "opacity-50" : "opacity-100"}
        ${isBlock ? "border-purple-300 bg-purple-50 hover:border-purple-500" : "border-gray-200 hover:border-blue-400"}
      `}
    >
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-2 flex-1">
          <span className="text-2xl">{pattern.icon}</span>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <div className="font-medium text-sm truncate">{pattern.label}</div>
              {isBlock && (
                <span className="text-xs bg-purple-200 text-purple-700 px-1.5 py-0.5 rounded">
                  Block
                </span>
              )}
            </div>
            <div className="text-xs text-gray-500 mt-1">
              Used: {pattern.usageCount}x • {Math.round(pattern.reuseRate * 100)}%
            </div>
            {isBlock && pattern.codeReduction && (
              <div className="text-xs text-purple-600 font-medium mt-1">
                ⚡ {pattern.codeReduction}% code reduction
              </div>
            )}
          </div>
        </div>
        <div className="text-xs text-gray-400 ml-2">Drag</div>
      </div>
    </div>
  );
}

interface PatternLibraryProps {
  patterns: Pattern[];
}

export function PatternLibrary({ patterns }: PatternLibraryProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = ["All", ...Array.from(new Set(patterns.map((p) => p.category)))];

  const filteredPatterns = patterns.filter((pattern) => {
    const matchesSearch = pattern.label.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "All" || pattern.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="bg-white rounded-lg shadow-lg p-4 h-full flex flex-col">
      <h2 className="text-lg font-bold mb-4">Pattern Library</h2>

      {/* Search */}
      <div className="relative mb-3">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
        <input
          type="text"
          placeholder="Search patterns..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Category Filter */}
      <div className="mb-4">
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      {/* Pattern List */}
      <div className="flex-1 overflow-y-auto space-y-2">
        {filteredPatterns.map((pattern) => (
          <PatternCard key={pattern.id} pattern={pattern} />
        ))}
      </div>

      <div className="mt-4 pt-4 border-t border-gray-200 text-xs text-gray-500">
        {filteredPatterns.length} patterns available
      </div>
    </div>
  );
}
