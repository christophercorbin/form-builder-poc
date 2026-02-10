"use client";

import { useState } from "react";
import { DndContext, DragEndEvent, DragOverlay, DragStartEvent, DragOverEvent, closestCenter } from "@dnd-kit/core";
import { arrayMove } from "@dnd-kit/sortable";
import { PatternLibrary } from "./PatternLibrary";
import { BuilderCanvas } from "./BuilderCanvas";
import { LivePreview } from "./LivePreview";
import { FieldEditor } from "./FieldEditor";
import { FormSchema, FormField, Pattern } from "@/types";
import { patterns } from "@/data/patterns";

export function FormBuilder() {
  const [formSchema, setFormSchema] = useState<FormSchema>({
    id: "new-form",
    name: "Untitled Form",
    version: "1.0.0",
    pages: [
      {
        id: "page-1",
        title: "Page 1",
        fields: [],
      },
    ],
  });

  const [activePattern, setActivePattern] = useState<Pattern | null>(null);
  const [selectedField, setSelectedField] = useState<FormField | null>(null);

  const handleDragStart = (event: DragStartEvent) => {
    const pattern = patterns.find((p) => p.id === event.active.id);
    if (pattern) {
      setActivePattern(pattern);
    }
  };

  const handleDragOver = (event: DragOverEvent) => {
    // Handle drag over for sortable fields
  };

  const handleDragEnd = (event: DragEndEvent) => {
    setActivePattern(null);

    const { active, over } = event;

    if (!over) return;

    // Check if reordering fields within canvas
    const activeField = formSchema.pages[0].fields.find((f) => f.id === active.id);
    const overField = formSchema.pages[0].fields.find((f) => f.id === over.id);

    if (activeField && overField) {
      // Reorder fields
      const oldIndex = formSchema.pages[0].fields.findIndex((f) => f.id === active.id);
      const newIndex = formSchema.pages[0].fields.findIndex((f) => f.id === over.id);

      setFormSchema((prev) => ({
        ...prev,
        pages: prev.pages.map((page, idx) =>
          idx === 0
            ? { ...page, fields: arrayMove(page.fields, oldIndex, newIndex) }
            : page
        ),
      }));
      return;
    }

    // Check if dropped on canvas (new field)
    if (over.id === "builder-canvas") {
      const pattern = patterns.find((p) => p.id === active.id);
      if (pattern) {
        addFieldToForm(pattern);
      }
    }
  };


  const addFieldToForm = (pattern: Pattern) => {
    // Handle blocks: expand into multiple fields
    if (pattern.type === "block" && pattern.fields) {
      const timestamp = Date.now();
      const expandedFields: FormField[] = pattern.fields.map((field, idx) => ({
        ...field,
        id: `field-${timestamp}-${idx}`,
      }));

      setFormSchema((prev) => ({
        ...prev,
        pages: prev.pages.map((page, idx) =>
          idx === 0
            ? { ...page, fields: [...page.fields, ...expandedFields] }
            : page
        ),
      }));
    } else {
      // Handle individual fields
      const newField: FormField = {
        id: `field-${Date.now()}`,
        patternId: pattern.id,
        label: pattern.label,
        type: pattern.type,
        required: false,
      };

      setFormSchema((prev) => ({
        ...prev,
        pages: prev.pages.map((page, idx) =>
          idx === 0
            ? { ...page, fields: [...page.fields, newField] }
            : page
        ),
      }));
    }
  };

  const removeField = (fieldId: string) => {
    setFormSchema((prev) => ({
      ...prev,
      pages: prev.pages.map((page) => ({
        ...page,
        fields: page.fields.filter((f) => f.id !== fieldId),
      })),
    }));
  };

  const clearForm = () => {
    if (formSchema.pages[0].fields.length === 0) return;
    if (confirm("Are you sure you want to clear all fields?")) {
      setFormSchema((prev) => ({
        ...prev,
        pages: prev.pages.map((page) => ({
          ...page,
          fields: [],
        })),
      }));
      setSelectedField(null);
    }
  };

  const updateField = (fieldId: string, updates: Partial<FormField>) => {
    setFormSchema((prev) => ({
      ...prev,
      pages: prev.pages.map((page) => ({
        ...page,
        fields: page.fields.map((f) =>
          f.id === fieldId ? { ...f, ...updates } : f
        ),
      })),
    }));
    // Update selected field if it's the one being edited
    if (selectedField?.id === fieldId) {
      setSelectedField((prev) => prev ? { ...prev, ...updates } : null);
    }
  };

  const exportSchema = () => {
    const json = JSON.stringify(formSchema, null, 2);
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${formSchema.id}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <DndContext
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDragEnd={handleDragEnd}
      collisionDetection={closestCenter}
    >
      <div className="grid grid-cols-12 gap-4 h-[calc(100vh-120px)]">
        {/* Pattern Library - Left Panel */}
        <div className="col-span-3">
          <PatternLibrary patterns={patterns} />
        </div>

        {/* Form Builder - Center Panel */}
        <div className={selectedField ? "col-span-4" : "col-span-5"}>
          <BuilderCanvas
            formSchema={formSchema}
            onRemoveField={removeField}
            onExport={exportSchema}
            onClearForm={clearForm}
            onFieldClick={setSelectedField}
          />
        </div>

        {/* Field Editor - Conditional Panel */}
        {selectedField && (
          <div className="col-span-2">
            <FieldEditor
              field={selectedField}
              onUpdate={(updates) => updateField(selectedField.id, updates)}
              onClose={() => setSelectedField(null)}
            />
          </div>
        )}

        {/* Live Preview - Right Panel */}
        <div className={selectedField ? "col-span-3" : "col-span-4"}>
          <LivePreview formSchema={formSchema} />
        </div>
      </div>

      <DragOverlay>
        {activePattern ? (
          <div className="bg-white p-4 rounded-lg shadow-lg border-2 border-blue-500">
            <span className="text-2xl mr-2">{activePattern.icon}</span>
            <span className="font-medium">{activePattern.label}</span>
          </div>
        ) : null}
      </DragOverlay>
    </DndContext>
  );
}
