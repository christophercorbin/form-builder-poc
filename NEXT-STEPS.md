# Next Steps - Incremental Approach

After encountering a breaking change with the type system, I recommend a more incremental approach to implementing Page Management and Conditional Logic.

## 🎯 Recommended Approach: Incremental Implementation

### Phase 1: Page Management (Simple) - 3-5 days
**Goal**: Add multi-page support without breaking existing functionality

**What to implement**:
1. ✅ Add `PageManager` component (already created)
2. Add page state management to FormBuilder
3. Update UI to show current page
4. Keep existing field structure (no sections yet)
5. Test thoroughly before moving forward

**Benefits**:
- Non-breaking change
- Users can create multi-page forms
- Foundation for sections later

### Phase 2: Conditional Logic (Basic) - 3-5 days
**Goal**: Add simple show/hide logic for fields

**What to implement**:
1. Add conditional logic UI to FieldEditor
2. Implement basic evaluation (equals, notEquals, isEmpty)
3. Update LivePreview to hide/show fields
4. Test with simple conditions

**Benefits**:
- Immediate value (dynamic forms)
- Can expand operators later
- Works with current structure

### Phase 3: Sections (Optional) - 2-3 days
**Goal**: Add section grouping within pages

**What to implement**:
1. Migrate to section-based structure
2. Add SectionManager component
3. Update all components
4. Migration path for existing forms

**Benefits**:
- Better organization
- Section-level conditional logic
- Cleaner JSON structure

---

## 🚀 Quick Start: Page Management Only

Here's a minimal implementation to get multi-page working TODAY:

### Step 1: Add Page State to FormBuilder

```typescript
// In FormBuilder.tsx
const [currentPageIndex, setCurrentPageIndex] = useState(0);

const addPage = () => {
  const newPage: FormPage = {
    id: `page-${Date.now()}`,
    title: `Page ${formSchema.pages.length + 1}`,
    fields: [],
  };
  setFormSchema((prev) => ({
    ...prev,
    pages: [...prev.pages, newPage],
  }));
  setCurrentPageIndex(formSchema.pages.length);
};

const removePage = (index: number) => {
  if (formSchema.pages.length === 1) return; // Can't remove last page
  setFormSchema((prev) => ({
    ...prev,
    pages: prev.pages.filter((_, i) => i !== index),
  }));
  if (currentPageIndex >= index) {
    setCurrentPageIndex(Math.max(0, currentPageIndex - 1));
  }
};

const reorderPage = (fromIndex: number, toIndex: number) => {
  setFormSchema((prev) => ({
    ...prev,
    pages: arrayMove(prev.pages, fromIndex, toIndex),
  }));
  setCurrentPageIndex(toIndex);
};
```

### Step 2: Update FormBuilder to use current page

```typescript
// Change all references from pages[0] to pages[currentPageIndex]

const addFieldToForm = (pattern: Pattern) => {
  // ... existing code ...
  setFormSchema((prev) => ({
    ...prev,
    pages: prev.pages.map((page, idx) =>
      idx === currentPageIndex  // Changed from 0
        ? { ...page, fields: [...page.fields, ...expandedFields] }
        : page
    ),
  }));
};

// Update all other functions similarly
```

### Step 3: Add PageManager to Layout

```typescript
return (
  <DndContext ...>
    {/* Add this at the top */}
    <PageManager
      pages={formSchema.pages}
      currentPageIndex={currentPageIndex}
      onPageChange={setCurrentPageIndex}
      onAddPage={addPage}
      onRemovePage={removePage}
      onReorderPage={reorderPage}
    />
    
    {/* Adjust height to account for PageManager */}
    <div className="grid grid-cols-12 gap-4 h-[calc(100vh-180px)]">
      {/* Rest of layout */}
    </div>
  </DndContext>
);
```

### Step 4: Update BuilderCanvas

```typescript
// Pass currentPageIndex prop
interface BuilderCanvasProps {
  formSchema: FormSchema;
  currentPageIndex: number;  // NEW
  // ... rest of props
}

export function BuilderCanvas({ formSchema, currentPageIndex, ... }) {
  const currentPage = formSchema.pages[currentPageIndex];  // Changed from pages[0]
  
  // Rest of component uses currentPage
}
```

### Step 5: Update LivePreview

```typescript
export function LivePreview({ formSchema }: LivePreviewProps) {
  const [currentPageIndex, setCurrentPageIndex] = useState(0);
  const currentPage = formSchema.pages[currentPageIndex];
  
  return (
    <div className="...">
      {/* Progress bar */}
      <div className="mb-4">
        <div className="text-xs text-gray-500 mb-1">
          Page {currentPageIndex + 1} of {formSchema.pages.length}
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
      
      {/* Page content */}
      <div className="...">
        <h1>{currentPage.title}</h1>
        {/* ... fields ... */}
        
        {/* Navigation */}
        <div className="flex justify-between mt-6">
          {currentPageIndex > 0 && (
            <button
              onClick={() => setCurrentPageIndex(currentPageIndex - 1)}
              className="px-4 py-2 bg-gray-200 rounded"
            >
              Previous
            </button>
          )}
          {currentPageIndex < formSchema.pages.length - 1 ? (
            <button
              onClick={() => setCurrentPageIndex(currentPageIndex + 1)}
              className="px-4 py-2 bg-blue-600 text-white rounded ml-auto"
            >
              Next
            </button>
          ) : (
            <button className="px-4 py-2 bg-green-600 text-white rounded ml-auto">
              Submit
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
```

---

## ✅ Testing Checklist (Page Management)

- [ ] Can add new pages
- [ ] Can switch between pages using tabs
- [ ] Can remove pages (except last one)
- [ ] Can reorder pages using arrows
- [ ] Fields stay with correct page
- [ ] Current page indicator works
- [ ] Progress bar shows in preview
- [ ] Previous/Next buttons work in preview
- [ ] JSON export includes all pages
- [ ] Copy JSON works with multiple pages
- [ ] Clear form clears all pages

---

## 📝 Estimated Time

**Page Management (Simple)**:
- Step 1-2: State management (2-3 hours)
- Step 3-4: UI integration (2-3 hours)
- Step 5: Preview updates (1-2 hours)
- Testing: (2-3 hours)

**Total**: 1 day (7-11 hours)

---

## 🤔 Decision: What to Implement First?

**Option A: Page Management Only** (Recommended)
- ✅ Quick win (1 day)
- ✅ Non-breaking
- ✅ Immediate value
- ✅ Foundation for conditional logic

**Option B: Conditional Logic Only**
- Takes 3-5 days
- More complex
- Requires careful testing
- Can work with single page

**Option C: Both Together**
- Takes 1-2 weeks
- Higher risk of bugs
- More testing needed
- Bigger PR to review

---

## 💡 My Recommendation

**Start with Page Management (Option A)**

Reasons:
1. Quick win - can be done in 1 day
2. Non-breaking - won't affect existing functionality
3. Provides immediate value - multi-page forms
4. Foundation for conditional logic (can reference fields across pages)
5. Easy to test and verify

**Then add Conditional Logic** (next sprint)

Once page management is stable:
1. Add conditional logic types (already done)
2. Create ConditionalLogicEditor component
3. Add to FieldEditor
4. Implement evaluation in LivePreview
5. Test thoroughly

---

## 🎯 Action Items

**For you to decide**:
1. Do you want me to implement Page Management now?
2. Should I create a new branch for this work?
3. Any specific requirements for page management?

**For me to do** (if approved):
1. Implement page state management
2. Update all components to use currentPageIndex
3. Add PageManager to layout
4. Update LivePreview with navigation
5. Test thoroughly
6. Commit and push to GitHub

---

**Ready to proceed?** Let me know and I'll start implementing Page Management!
