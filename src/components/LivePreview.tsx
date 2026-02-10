"use client";

import { FormSchema } from "@/types";
import { Monitor, Tablet, Smartphone } from "lucide-react";
import { useState } from "react";

type ViewMode = "desktop" | "tablet" | "mobile";

interface LivePreviewProps {
  formSchema: FormSchema;
}

export function LivePreview({ formSchema }: LivePreviewProps) {
  const [viewMode, setViewMode] = useState<ViewMode>("desktop");

  const currentPage = formSchema.pages[0];

  const getPreviewWidth = () => {
    switch (viewMode) {
      case "mobile":
        return "max-w-sm";
      case "tablet":
        return "max-w-md";
      default:
        return "max-w-full";
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-4 h-full flex flex-col">
      {/* Header */}
      <div className="mb-4">
        <h2 className="text-lg font-bold mb-3">Live Preview</h2>

        {/* View Mode Selector */}
        <div className="flex gap-2">
          <button
            onClick={() => setViewMode("desktop")}
            className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors ${
              viewMode === "desktop"
                ? "bg-blue-600 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            <Monitor className="w-4 h-4" />
            <span className="text-sm">Desktop</span>
          </button>
          <button
            onClick={() => setViewMode("tablet")}
            className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors ${
              viewMode === "tablet"
                ? "bg-blue-600 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            <Tablet className="w-4 h-4" />
            <span className="text-sm">Tablet</span>
          </button>
          <button
            onClick={() => setViewMode("mobile")}
            className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors ${
              viewMode === "mobile"
                ? "bg-blue-600 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            <Smartphone className="w-4 h-4" />
            <span className="text-sm">Mobile</span>
          </button>
        </div>
      </div>

      {/* Preview Area */}
      <div className="flex-1 bg-gray-100 rounded-lg p-4 overflow-y-auto">
        <div className={`mx-auto ${getPreviewWidth()}`}>
          <div className="bg-white rounded-lg shadow p-6">
            <h1 className="text-2xl font-bold mb-2">{currentPage.title}</h1>
            {currentPage.description && (
              <p className="text-gray-600 mb-6">{currentPage.description}</p>
            )}

            {currentPage.fields.length === 0 ? (
              <div className="text-center py-8 text-gray-400">
                <p>No fields yet</p>
                <p className="text-sm mt-2">Add fields to see the preview</p>
              </div>
            ) : (
              <div className="space-y-4">
                {currentPage.fields.map((field) => (
                  <div key={field.id}>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      {field.label}
                      {field.required && <span className="text-red-500 ml-1">*</span>}
                    </label>
                    {field.hint && (
                      <p className="text-sm text-gray-500 mb-2">{field.hint}</p>
                    )}
                    {renderPreviewField(field.type, field.placeholder)}
                    {field.validations && (
                      <div className="mt-1 text-xs text-gray-400 space-y-0.5">
                        {field.validations.minLength && (
                          <div>• Min length: {field.validations.minLength}</div>
                        )}
                        {field.validations.maxLength && (
                          <div>• Max length: {field.validations.maxLength}</div>
                        )}
                        {field.validations.min !== undefined && (
                          <div>• Min value: {field.validations.min}</div>
                        )}
                        {field.validations.max !== undefined && (
                          <div>• Max value: {field.validations.max}</div>
                        )}
                        {field.validations.pattern && (
                          <div>• Pattern: {field.validations.pattern}</div>
                        )}
                      </div>
                    )}
                  </div>
                ))}

                <button className="w-full mt-6 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium">
                  Continue
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function renderPreviewField(type: string, placeholder?: string) {
  switch (type) {
    case "textarea":
      return (
        <textarea
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          rows={4}
          placeholder={placeholder}
          disabled
        />
      );
    case "select":
      return (
        <select
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          disabled
        >
          <option>{placeholder || "Select an option"}</option>
        </select>
      );
    case "radio":
      return (
        <div className="space-y-2">
          <label className="flex items-center gap-2">
            <input type="radio" disabled className="w-4 h-4" />
            <span className="text-sm">Option 1</span>
          </label>
          <label className="flex items-center gap-2">
            <input type="radio" disabled className="w-4 h-4" />
            <span className="text-sm">Option 2</span>
          </label>
        </div>
      );
    case "checkbox":
      return (
        <label className="flex items-center gap-2">
          <input type="checkbox" disabled className="w-4 h-4" />
          <span className="text-sm">{placeholder || "I agree"}</span>
        </label>
      );
    case "date-input":
      return (
        <div className="grid grid-cols-3 gap-2">
          <input
            type="number"
            placeholder="DD"
            className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            disabled
          />
          <input
            type="number"
            placeholder="MM"
            className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            disabled
          />
          <input
            type="number"
            placeholder="YYYY"
            className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            disabled
          />
        </div>
      );
    default:
      return (
        <input
          type={type === "email-input" ? "email" : type === "number-input" ? "number" : "text"}
          placeholder={placeholder}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          disabled
        />
      );
  }
}
