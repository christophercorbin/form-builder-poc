# Implementation Plan: Page Management & Conditional Logic

This document outlines the detailed implementation plan for adding Page/Section Management and Conditional Logic to the Form Builder POC.

---

## Part 1: Page/Section Management

### Status: 🟡 In Progress

### What's Been Done:
- ✅ Updated types to support sections (`FormSection` interface)
- ✅ Created `PageManager` component (page tabs, add/remove/reorder)
- ✅ Created `SectionManager` component (section management within pages)
- ✅ Added conditional logic types (`Condition`, `ConditionalLogic`)

### What's Remaining:

#### 1. Update FormBuilder Component
**File**: `src/components/FormBuilder.tsx`

**Changes Needed**:
```typescript
// Add state for current page
const [currentPageIndex, setCurrentPageIndex] = useState(0);

// Add page management functions
const addPage = () => {
  const newPage: FormPage = {
    id: `page-${Date.now()}`,
    title: `Page ${formSchema.pages.length + 1}`,
    sections: [
      {
        id: `section-${Date.now()}`,
        title: "Section 1",
        fields: [],
      },
    ],
  };
  setFormSchema((prev) => ({
    ...prev,
    pages: [...prev.pages, newPage],
  }));
  setCurrentPageIndex(formSchema.pages.length);
};

const removePage = (index: number) => {
  setFormSchema((prev) => ({
    ...prev,
    pages: prev.pages.filter((_, i) => i !== index),
  }));
  if (currentPageIndex >= formSchema.pages.length - 1) {
    setCurrentPageIndex(Math.max(0, formSchema.pages.length - 2));
  }
};

const reorderPage = (fromIndex: number, toIndex: number) => {
  setFormSchema((prev) => ({
    ...prev,
    pages: arrayMove(prev.pages, fromIndex, toIndex),
  }));
  setCurrentPageIndex(toIndex);
};

// Add section management functions
const addSection = () => {
  const newSection: FormSection = {
    id: `section-${Date.now()}`,
    title: `Section ${formSchema.pages[currentPageIndex].sections.length + 1}`,
    fields: [],
  };
  setFormSchema((prev) => ({
    ...prev,
    pages: prev.pages.map((page, idx) =>
      idx === currentPageIndex
        ? { ...page, sections: [...page.sections, newSection] }
        : page
    ),
  }));
};

const removeSection = (sectionId: string) => {
  setFormSchema((prev) => ({
    ...prev,
    pages: prev.pages.map((page, idx) =>
      idx === currentPageIndex
        ? {
            ...page,
            sections: page.sections.filter((s) => s.id !== sectionId),
          }
        : page
    ),
  }));
};

const updateSection = (sectionId: string, updates: Partial<FormSection>) => {
  setFormSchema((prev) => ({
    ...prev,
    pages: prev.pages.map((page, idx) =>
      idx === currentPageIndex
        ? {
            ...page,
            sections: page.sections.map((s) =>
              s.id === sectionId ? { ...s, ...updates } : s
            ),
          }
        : page
    ),
  }));
};
```

**Layout Changes**:
```tsx
return (
  <DndContext ...>
    {/* Add PageManager at top */}
    <PageManager
      pages={formSchema.pages}
      currentPageIndex={currentPageIndex}
      onPageChange={setCurrentPageIndex}
      onAddPage={addPage}
      onRemovePage={removePage}
      onReorderPage={reorderPage}
    />
    
    <div className="grid grid-cols-12 gap-4 h-[calc(100vh-180px)]">
      {/* Rest of layout */}
    </div>
  </DndContext>
);
```

#### 2. Update BuilderCanvas Component
**File**: `src/components/BuilderCanvas.tsx`

**Changes Needed**:
- Accept `currentPageIndex` and `currentSectionIndex` props
- Display section management UI
- Update field operations to work with sections
- Update drag-and-drop to add fields to current section

```typescript
interface BuilderCanvasProps {
  formSchema: FormSchema;
  currentPageIndex: number;
  currentSectionIndex: number;
  onRemoveField: (sectionId: string, fieldId: string) => void;
  onExport: () => void;
  onClearForm: () => void;
  onFieldClick: (field: FormField) => void;
  onAddSection: () => void;
  onRemoveSection: (sectionId: string) => void;
  onUpdateSection: (sectionId: string, updates: Partial<FormSection>) => void;
}

export function BuilderCanvas({ ... }: BuilderCanvasProps) {
  const currentPage = formSchema.pages[currentPageIndex];
  
  return (
    <div className="bg-white rounded-lg shadow-lg p-4 h-full flex flex-col">
      {/* Header */}
      {/* ... */}
      
      {/* Section Manager */}
      <SectionManager
        sections={currentPage.sections}
        onAddSection={onAddSection}
        onRemoveSection={onRemoveSection}
        onUpdateSection={onUpdateSection}
      />
      
      {/* Canvas - now shows sections */}
      <div ref={setNodeRef} className="...">
        {currentPage.sections.map((section) => (
          <div key={section.id} className="mb-6">
            <h3 className="font-semibold text-gray-700 mb-2">
              {section.title}
            </h3>
            {section.description && (
              <p className="text-sm text-gray-500 mb-3">
                {section.description}
              </p>
            )}
            
            <SortableContext
              items={section.fields.map((f) => f.id)}
              strategy={verticalListSortingStrategy}
            >
              {section.fields.map((field) => (
                <SortableField
                  key={field.id}
                  field={field}
                  onRemove={() => onRemoveField(section.id, field.id)}
                  onClick={onFieldClick}
                />
              ))}
            </SortableContext>
            
            {section.fields.length === 0 && (
              <div className="text-center py-8 text-gray-400 text-sm">
                Drop fields here
              </div>
            )}
          </div>
        ))}
      </div>
      
      {/* JSON Viewer */}
      {/* ... */}
    </div>
  );
}
```

#### 3. Update LivePreview Component
**File**: `src/components/LivePreview.tsx`

**Changes Needed**:
- Show page navigation (Previous/Next buttons)
- Display sections within pages
- Add progress indicator

```typescript
export function LivePreview({ formSchema }: LivePreviewProps) {
  const [currentPageIndex, setCurrentPageIndex] = useState(0);
  const currentPage = formSchema.pages[currentPageIndex];
  
  const goToNextPage = () => {
    if (currentPageIndex < formSchema.pages.length - 1) {
      setCurrentPageIndex(currentPageIndex + 1);
    }
  };
  
  const goToPreviousPage = () => {
    if (currentPageIndex > 0) {
      setCurrentPageIndex(currentPageIndex - 1);
    }
  };
  
  return (
    <div className="...">
      {/* Progress Indicator */}
      <div className="mb-4">
        <div className="flex justify-between text-xs text-gray-500 mb-1">
          <span>Page {currentPageIndex + 1} of {formSchema.pages.length}</span>
          <span>{Math.round(((currentPageIndex + 1) / formSchema.pages.length) * 100)}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-blue-600 h-2 rounded-full transition-all"
            style={{
              width: `${((currentPageIndex + 1) / formSchema.pages.length) * 100}%`,
            }}
          />
        </div>
      </div>
      
      {/* Page Content */}
      <div className="...">
        <h1>{currentPage.title}</h1>
        {currentPage.description && <p>{currentPage.description}</p>}
        
        {/* Sections */}
        {currentPage.sections.map((section) => (
          <div key={section.id} className="mb-6">
            <h2 className="text-lg font-semibold mb-3">{section.title}</h2>
            {section.description && (
              <p className="text-sm text-gray-600 mb-4">{section.description}</p>
            )}
            
            <div className="space-y-4">
              {section.fields.map((field) => (
                <div key={field.id}>
                  {/* Field rendering */}
                </div>
              ))}
            </div>
          </div>
        ))}
        
        {/* Navigation Buttons */}
        <div className="flex justify-between mt-6">
          {currentPageIndex > 0 && (
            <button onClick={goToPreviousPage} className="...">
              Previous
            </button>
          )}
          {currentPageIndex < formSchema.pages.length - 1 ? (
            <button onClick={goToNextPage} className="...">
              Next
            </button>
          ) : (
            <button className="...">Submit</button>
          )}
        </div>
      </div>
    </div>
  );
}
```

#### 4. Update Initial Form Schema
**File**: `src/components/FormBuilder.tsx`

```typescript
const [formSchema, setFormSchema] = useState<FormSchema>({
  id: "new-form",
  name: "Untitled Form",
  version: "1.0.0",
  pages: [
    {
      id: "page-1",
      title: "Page 1",
      sections: [
        {
          id: "section-1",
          title: "Section 1",
          fields: [],
        },
      ],
    },
  ],
});
```

---

## Part 2: Conditional Logic UI

### Status: 🔴 Not Started

### Implementation Steps:

#### 1. Create ConditionalLogicEditor Component
**File**: `src/components/ConditionalLogicEditor.tsx` (new)

```typescript
interface ConditionalLogicEditorProps {
  logic: ConditionalLogic | undefined;
  availableFields: FormField[]; // All fields that can be referenced
  onUpdate: (logic: ConditionalLogic | undefined) => void;
}

export function ConditionalLogicEditor({
  logic,
  availableFields,
  onUpdate,
}: ConditionalLogicEditorProps) {
  const [conditions, setConditions] = useState<Condition[]>(
    logic?.conditions || []
  );
  const [logicOperator, setLogicOperator] = useState<"AND" | "OR">(
    logic?.logic || "AND"
  );
  
  const addCondition = () => {
    setConditions([
      ...conditions,
      {
        fieldId: "",
        operator: "equals",
        value: "",
      },
    ]);
  };
  
  const removeCondition = (index: number) => {
    setConditions(conditions.filter((_, i) => i !== index));
  };
  
  const updateCondition = (index: number, updates: Partial<Condition>) => {
    setConditions(
      conditions.map((c, i) => (i === index ? { ...c, ...updates } : c))
    );
  };
  
  const save = () => {
    if (conditions.length === 0) {
      onUpdate(undefined);
    } else {
      onUpdate({
        conditions,
        logic: logicOperator,
      });
    }
  };
  
  return (
    <div className="border border-gray-200 rounded-lg p-4">
      <h4 className="font-medium text-sm mb-3">Conditional Logic</h4>
      <p className="text-xs text-gray-500 mb-3">
        Show this field only when:
      </p>
      
      {conditions.map((condition, index) => (
        <div key={index} className="flex gap-2 mb-2">
          {/* Field Selector */}
          <select
            value={condition.fieldId}
            onChange={(e) =>
              updateCondition(index, { fieldId: e.target.value })
            }
            className="flex-1 px-2 py-1 text-sm border rounded"
          >
            <option value="">Select field...</option>
            {availableFields.map((field) => (
              <option key={field.id} value={field.id}>
                {field.label}
              </option>
            ))}
          </select>
          
          {/* Operator Selector */}
          <select
            value={condition.operator}
            onChange={(e) =>
              updateCondition(index, {
                operator: e.target.value as Condition["operator"],
              })
            }
            className="px-2 py-1 text-sm border rounded"
          >
            <option value="equals">equals</option>
            <option value="notEquals">not equals</option>
            <option value="contains">contains</option>
            <option value="notContains">not contains</option>
            <option value="greaterThan">greater than</option>
            <option value="lessThan">less than</option>
            <option value="isEmpty">is empty</option>
            <option value="isNotEmpty">is not empty</option>
          </select>
          
          {/* Value Input */}
          {!["isEmpty", "isNotEmpty"].includes(condition.operator) && (
            <input
              type="text"
              value={condition.value}
              onChange={(e) =>
                updateCondition(index, { value: e.target.value })
              }
              className="flex-1 px-2 py-1 text-sm border rounded"
              placeholder="Value"
            />
          )}
          
          {/* Remove Button */}
          <button
            onClick={() => removeCondition(index)}
            className="p-1 text-red-500 hover:bg-red-50 rounded"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      ))}
      
      {/* Logic Operator (if multiple conditions) */}
      {conditions.length > 1 && (
        <div className="flex items-center gap-2 mb-2">
          <span className="text-xs text-gray-500">Combine with:</span>
          <select
            value={logicOperator}
            onChange={(e) => setLogicOperator(e.target.value as "AND" | "OR")}
            className="px-2 py-1 text-sm border rounded"
          >
            <option value="AND">AND (all must be true)</option>
            <option value="OR">OR (any can be true)</option>
          </select>
        </div>
      )}
      
      {/* Add Condition Button */}
      <button
        onClick={addCondition}
        className="w-full flex items-center justify-center gap-1 px-3 py-2 text-sm bg-gray-100 rounded hover:bg-gray-200"
      >
        <Plus className="w-4 h-4" />
        Add Condition
      </button>
      
      {/* Save/Clear Buttons */}
      <div className="flex gap-2 mt-3">
        <button
          onClick={save}
          className="flex-1 px-3 py-2 text-sm bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Save Logic
        </button>
        {logic && (
          <button
            onClick={() => onUpdate(undefined)}
            className="px-3 py-2 text-sm bg-gray-200 rounded hover:bg-gray-300"
          >
            Clear
          </button>
        )}
      </div>
    </div>
  );
}
```

#### 2. Add to FieldEditor Component
**File**: `src/components/FieldEditor.tsx`

```typescript
// Add prop for available fields
interface FieldEditorProps {
  field: FormField;
  availableFields: FormField[]; // NEW: for conditional logic
  onUpdate: (updates: Partial<FormField>) => void;
  onClose: () => void;
}

export function FieldEditor({
  field,
  availableFields, // NEW
  onUpdate,
  onClose,
}: FieldEditorProps) {
  return (
    <div className="...">
      {/* Existing property editors */}
      
      {/* NEW: Conditional Logic Section */}
      <div className="pt-3 border-t">
        <ConditionalLogicEditor
          logic={field.conditionalLogic}
          availableFields={availableFields.filter((f) => f.id !== field.id)}
          onUpdate={(logic) => onUpdate({ conditionalLogic: logic })}
        />
      </div>
    </div>
  );
}
```

#### 3. Implement Logic Evaluation
**File**: `src/lib/conditionalLogic.ts` (new)

```typescript
import { Condition, ConditionalLogic, FormField } from "@/types";

export function evaluateCondition(
  condition: Condition,
  fieldValues: Record<string, any>
): boolean {
  const fieldValue = fieldValues[condition.fieldId];
  
  switch (condition.operator) {
    case "equals":
      return fieldValue === condition.value;
    case "notEquals":
      return fieldValue !== condition.value;
    case "contains":
      return String(fieldValue).includes(String(condition.value));
    case "notContains":
      return !String(fieldValue).includes(String(condition.value));
    case "greaterThan":
      return Number(fieldValue) > Number(condition.value);
    case "lessThan":
      return Number(fieldValue) < Number(condition.value);
    case "isEmpty":
      return !fieldValue || fieldValue === "";
    case "isNotEmpty":
      return !!fieldValue && fieldValue !== "";
    default:
      return true;
  }
}

export function evaluateConditionalLogic(
  logic: ConditionalLogic | undefined,
  fieldValues: Record<string, any>
): boolean {
  if (!logic || logic.conditions.length === 0) {
    return true; // No conditions = always show
  }
  
  const results = logic.conditions.map((condition) =>
    evaluateCondition(condition, fieldValues)
  );
  
  if (logic.logic === "AND") {
    return results.every((r) => r === true);
  } else {
    return results.some((r) => r === true);
  }
}

export function shouldShowField(
  field: FormField,
  fieldValues: Record<string, any>
): boolean {
  return evaluateConditionalLogic(field.conditionalLogic, fieldValues);
}
```

#### 4. Update LivePreview to Evaluate Logic
**File**: `src/components/LivePreview.tsx`

```typescript
import { shouldShowField } from "@/lib/conditionalLogic";

export function LivePreview({ formSchema }: LivePreviewProps) {
  const [fieldValues, setFieldValues] = useState<Record<string, any>>({});
  
  const handleFieldChange = (fieldId: string, value: any) => {
    setFieldValues((prev) => ({ ...prev, [fieldId]: value }));
  };
  
  return (
    <div className="...">
      {currentPage.sections.map((section) => (
        <div key={section.id}>
          {section.fields.map((field) => {
            // Evaluate conditional logic
            if (!shouldShowField(field, fieldValues)) {
              return null; // Hide field
            }
            
            return (
              <div key={field.id}>
                {/* Render field with onChange handler */}
                {renderPreviewField(
                  field.type,
                  field.placeholder,
                  fieldValues[field.id],
                  (value) => handleFieldChange(field.id, value)
                )}
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}
```

---

## Testing Checklist

### Page Management:
- [ ] Can add new pages
- [ ] Can remove pages (with confirmation)
- [ ] Can reorder pages (left/right arrows)
- [ ] Can switch between pages (tabs)
- [ ] Page count updates correctly
- [ ] Can't remove last page
- [ ] Fields stay with correct page when reordering

### Section Management:
- [ ] Can add new sections
- [ ] Can remove sections (with confirmation)
- [ ] Can edit section title and description
- [ ] Can't remove last section
- [ ] Fields stay with correct section

### Conditional Logic:
- [ ] Can add conditions to fields
- [ ] Can remove conditions
- [ ] Can select field, operator, and value
- [ ] Can combine conditions with AND/OR
- [ ] Fields show/hide correctly in preview
- [ ] Logic persists in JSON export
- [ ] Can clear all conditions

---

## Estimated Timeline

- **Page Management**: 2-3 days
- **Section Management**: 1-2 days
- **Conditional Logic UI**: 2-3 days
- **Logic Evaluation**: 1-2 days
- **Testing & Bug Fixes**: 2-3 days

**Total**: 8-13 days (1.5-2.5 weeks)

---

## Next Steps

1. **Review this plan** - Make sure the approach makes sense
2. **Start with Page Management** - Get multi-page working first
3. **Add Section Management** - Organize fields within pages
4. **Implement Conditional Logic** - Add show/hide functionality
5. **Test thoroughly** - Ensure everything works together
6. **Update documentation** - README, CHANGELOG, etc.

---

## Questions to Answer

1. **Should sections be collapsible in the builder?**
2. **Should we support page-level conditional logic?** (show/hide entire pages)
3. **Should we support section-level conditional logic?** (show/hide entire sections)
4. **What's the maximum number of conditions per field?**
5. **Should we support nested conditions?** (conditions within conditions)
6. **Should conditional logic be testable in the builder?** (test mode with sample data)

---

This plan provides a complete roadmap for implementing both features. Would you like me to start implementing any specific part?
