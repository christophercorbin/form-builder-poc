"use client";

import { FormField } from "@/types";
import { X } from "lucide-react";

interface FieldEditorProps {
  field: FormField;
  onUpdate: (updates: Partial<FormField>) => void;
  onClose: () => void;
}

export function FieldEditor({ field, onUpdate, onClose }: FieldEditorProps) {
  return (
    <div className="bg-white rounded-lg shadow-lg p-4 h-full flex flex-col overflow-y-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-4 pb-3 border-b">
        <h3 className="font-bold text-sm">Edit Field</h3>
        <button
          onClick={onClose}
          className="p-1 hover:bg-gray-100 rounded transition-colors"
          title="Close editor"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Field Properties */}
      <div className="space-y-4 flex-1">
        {/* Label */}
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">
            Label
          </label>
          <input
            type="text"
            value={field.label}
            onChange={(e) => onUpdate({ label: e.target.value })}
            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Required Toggle */}
        <div className="flex items-center justify-between">
          <label className="text-xs font-medium text-gray-700">
            Required
          </label>
          <button
            onClick={() => onUpdate({ required: !field.required })}
            className={`
              relative inline-flex h-6 w-11 items-center rounded-full transition-colors
              ${field.required ? "bg-blue-600" : "bg-gray-200"}
            `}
          >
            <span
              className={`
                inline-block h-4 w-4 transform rounded-full bg-white transition-transform
                ${field.required ? "translate-x-6" : "translate-x-1"}
              `}
            />
          </button>
        </div>

        {/* Placeholder */}
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">
            Placeholder
          </label>
          <input
            type="text"
            value={field.placeholder || ""}
            onChange={(e) => onUpdate({ placeholder: e.target.value })}
            placeholder="Enter placeholder text"
            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Hint */}
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">
            Hint Text
          </label>
          <textarea
            value={field.hint || ""}
            onChange={(e) => onUpdate({ hint: e.target.value })}
            placeholder="Enter hint text"
            rows={2}
            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
          />
        </div>

        {/* Validations */}
        {field.validations && (
          <div className="pt-3 border-t">
            <h4 className="text-xs font-semibold text-gray-700 mb-3">Validations</h4>
            
            {/* Min Length */}
            {field.validations.minLength !== undefined && (
              <div className="mb-3">
                <label className="block text-xs font-medium text-gray-600 mb-1">
                  Min Length
                </label>
                <input
                  type="number"
                  value={field.validations.minLength}
                  onChange={(e) =>
                    onUpdate({
                      validations: {
                        ...field.validations,
                        minLength: parseInt(e.target.value) || 0,
                      },
                    })
                  }
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            )}

            {/* Max Length */}
            {field.validations.maxLength !== undefined && (
              <div className="mb-3">
                <label className="block text-xs font-medium text-gray-600 mb-1">
                  Max Length
                </label>
                <input
                  type="number"
                  value={field.validations.maxLength}
                  onChange={(e) =>
                    onUpdate({
                      validations: {
                        ...field.validations,
                        maxLength: parseInt(e.target.value) || 0,
                      },
                    })
                  }
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            )}

            {/* Min/Max for numbers */}
            {field.validations.min !== undefined && (
              <div className="mb-3">
                <label className="block text-xs font-medium text-gray-600 mb-1">
                  Minimum Value
                </label>
                <input
                  type="number"
                  value={field.validations.min}
                  onChange={(e) =>
                    onUpdate({
                      validations: {
                        ...field.validations,
                        min: parseInt(e.target.value) || 0,
                      },
                    })
                  }
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            )}

            {field.validations.max !== undefined && (
              <div className="mb-3">
                <label className="block text-xs font-medium text-gray-600 mb-1">
                  Maximum Value
                </label>
                <input
                  type="number"
                  value={field.validations.max}
                  onChange={(e) =>
                    onUpdate({
                      validations: {
                        ...field.validations,
                        max: parseInt(e.target.value) || 0,
                      },
                    })
                  }
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            )}

            {/* Pattern */}
            {field.validations.pattern && (
              <div className="mb-3">
                <label className="block text-xs font-medium text-gray-600 mb-1">
                  Pattern (Regex)
                </label>
                <input
                  type="text"
                  value={field.validations.pattern}
                  onChange={(e) =>
                    onUpdate({
                      validations: {
                        ...field.validations,
                        pattern: e.target.value,
                      },
                    })
                  }
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono"
                />
              </div>
            )}
          </div>
        )}

        {/* Field Info */}
        <div className="pt-3 border-t">
          <div className="text-xs text-gray-500 space-y-1">
            <div><span className="font-medium">Type:</span> {field.type}</div>
            <div><span className="font-medium">ID:</span> {field.id}</div>
            <div><span className="font-medium">Pattern:</span> {field.patternId}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
