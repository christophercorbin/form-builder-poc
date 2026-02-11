"use client";

import { useDroppable } from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy, useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { FormSchema, FormField } from "@/types";
import { Download, Trash2, Copy, RotateCcw, GripVertical } from "lucide-react";
import { useState } from "react";

interface BuilderCanvasProps {
  formSchema: FormSchema;
  currentPageIndex: number;
  onRemoveField: (fieldId: string) => void;
  onExport: () => void;
  onClearForm: () => void;
  onFieldClick: (field: FormField) => void;
}

interface SortableFieldProps {
  field: FormField;
  onRemove: (fieldId: string) => void;
  onClick: (field: FormField) => void;
}

function SortableField({ field, onRemove, onClick }: SortableFieldProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: field.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="bg-white p-4 rounded-lg border border-gray-200 hover:border-blue-400 transition-colors group cursor-pointer"
      onClick={() => onClick(field)}
    >
      <div className="flex items-start justify-between">
        <div className="flex items-start gap-2 flex-1">
          <button
            {...attributes}
            {...listeners}
            className="mt-1 text-gray-400 hover:text-gray-600 cursor-grab active:cursor-grabbing"
            onClick={(e) => e.stopPropagation()}
          >
            <GripVertical className="w-4 h-4" />
          </button>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <span className="font-medium">{field.label}</span>
              {field.required && (
                <span className="text-red-500 text-sm">*</span>
              )}
            </div>
            <div className="text-xs text-gray-500 mt-1">
              Type: {field.type}
            </div>
            {field.hint && (
              <div className="text-xs text-gray-400 mt-1 italic">
                {field.hint}
              </div>
            )}
          </div>
        </div>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onRemove(field.id);
          }}
          className="opacity-0 group-hover:opacity-100 p-2 text-red-500 hover:bg-red-50 rounded transition-all"
          title="Remove field"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

export function BuilderCanvas({ formSchema, currentPageIndex, onRemoveField, onExport, onClearForm, onFieldClick }: BuilderCanvasProps) {
  const { setNodeRef, isOver } = useDroppable({
    id: "builder-canvas",
  });

  const [copySuccess, setCopySuccess] = useState(false);

  const currentPage = formSchema.pages[currentPageIndex];

  const handleCopyJSON = async () => {
    const json = JSON.stringify(formSchema, null, 2);
    try {
      await navigator.clipboard.writeText(json);
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-4 h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-lg font-bold">{formSchema.name}</h2>
          <p className="text-sm text-gray-500">Version {formSchema.version}</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={onClearForm}
            className="flex items-center gap-2 px-3 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
            title="Clear all fields"
          >
            <RotateCcw className="w-4 h-4" />
            Clear
          </button>
          <button
            onClick={onExport}
            className="flex items-center gap-2 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Download className="w-4 h-4" />
            Export
          </button>
        </div>
      </div>

      {/* Canvas */}
      <div
        ref={setNodeRef}
        className={`
          flex-1 border-2 border-dashed rounded-lg p-4 overflow-y-auto
          transition-colors duration-200
          ${isOver ? "border-blue-500 bg-blue-50" : "border-gray-300 bg-gray-50"}
        `}
      >
        <div className="space-y-3">
          <div className="mb-4">
            <h3 className="font-semibold text-gray-700 mb-2">{currentPage.title}</h3>
            {currentPage.description && (
              <p className="text-sm text-gray-500">{currentPage.description}</p>
            )}
          </div>

          {currentPage.fields.length === 0 ? (
            <div className="text-center py-12 text-gray-400">
              <p className="text-lg mb-2">Drop fields here</p>
              <p className="text-sm">Drag patterns from the left panel to build your form</p>
            </div>
          ) : (
            <SortableContext
              items={currentPage.fields.map((f) => f.id)}
              strategy={verticalListSortingStrategy}
            >
              {currentPage.fields.map((field) => (
                <SortableField
                  key={field.id}
                  field={field}
                  onRemove={onRemoveField}
                  onClick={onFieldClick}
                />
              ))}
            </SortableContext>
          )}
        </div>
      </div>

      {/* Live JSON Viewer */}
      <div className="mt-4 pt-4 border-t border-gray-200">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-sm font-semibold text-gray-700">Live JSON Schema</h3>
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-500">
              {currentPage.fields.length} field{currentPage.fields.length !== 1 ? "s" : ""}
            </span>
            <button
              onClick={handleCopyJSON}
              className="flex items-center gap-1 px-2 py-1 text-xs bg-gray-100 text-gray-700 rounded hover:bg-gray-200 transition-colors"
              title="Copy JSON to clipboard"
            >
              <Copy className="w-3 h-3" />
              {copySuccess ? "Copied!" : "Copy"}
            </button>
          </div>
        </div>
        <div className="bg-gray-900 text-green-400 p-3 rounded-lg overflow-auto max-h-48 text-xs font-mono">
          <pre>{JSON.stringify(formSchema, null, 2)}</pre>
        </div>
      </div>
    </div>
  );
}
