# Changelog

## v0.2.0 - Enhanced POC (2026-02-10)

### ✨ New Features

#### 1. Copy JSON Button
- Added "Copy" button next to JSON viewer
- One-click copy to clipboard
- Visual feedback ("Copied!" message for 2 seconds)

#### 2. Clear Form Button
- Added "Clear" button in header
- Confirmation dialog before clearing
- Resets form to empty state

#### 3. Field Reordering
- Drag-to-reorder fields within the canvas
- Visual grip handle on each field
- Smooth animations during reordering
- Uses @dnd-kit/sortable

#### 4. Field Editor Panel
- Click any field to open editor sidebar
- Edit field properties:
  - Label
  - Required toggle
  - Placeholder text
  - Hint text
  - Validation rules (min/max length, pattern, min/max values)
- Real-time updates in preview
- Close button to dismiss editor
- Layout adjusts when editor is open (4-2-3 grid)

#### 5. Enhanced Live Preview
- Shows placeholder text in fields
- Displays validation rules below each field
- Better date input rendering (DD/MM/YYYY)
- Improved checkbox/radio rendering

#### 6. More Universal Blocks (5 new blocks)
- 📚 Education Details (school, grade, student ID) - 77% code reduction
- 🏥 Medical Information (conditions, medications, allergies) - 73% code reduction
- 🚗 Vehicle Details (make, model, year, license plate) - 71% code reduction
- 👨‍👩‍👧‍👦 Family Member (name, relationship, DOB) - 75% code reduction
- Total: 13 universal blocks

### 🎨 UI Improvements

- Added grip handle icon for drag-to-reorder
- Improved field cards with better hover states
- Added hint text display in field cards
- Better button grouping in header
- Responsive grid layout that adapts to editor panel

### 🔧 Technical Improvements

- Integrated @dnd-kit/sortable for field reordering
- Added collision detection (closestCenter)
- Improved drag-and-drop logic to handle both patterns and field reordering
- Better state management for selected field
- Type-safe field updates

### 📊 Statistics

- **Total Patterns**: 21 (13 blocks + 8 fields)
- **Universal Blocks**: 13
- **Individual Fields**: 8
- **Code Reduction**: 71-85% for blocks
- **Components**: 5 (FormBuilder, PatternLibrary, BuilderCanvas, LivePreview, FieldEditor)

---

## v0.1.0 - Initial POC (2026-02-10)

### ✨ Initial Features

- Drag-and-drop form builder
- Pattern library with search and filtering
- 8 universal pattern blocks
- 8 individual field patterns
- Live JSON viewer
- Live preview with responsive modes
- Export JSON schema
- Category filtering (Universal Patterns vs Individual Fields)

### 🎯 Core Functionality

- Three-panel layout (Pattern Library, Form Builder, Live Preview)
- Block expansion (blocks become multiple fields)
- Field management (add, remove)
- Real-time JSON generation
- Responsive preview modes (Desktop, Tablet, Mobile)
