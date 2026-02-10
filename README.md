# Form Builder POC

Proof of concept for a drag-and-drop form builder with pattern library, universal blocks, and live JSON preview.

## Features

✅ **Pattern Library** (Left Panel)
- **13 Universal Pattern Blocks** (composite multi-field patterns)
  - 👤 Personal Details (title, first/middle/last name) - 85% code reduction
  - 🏠 Barbados Address (address lines, parish, postal code) - 80% code reduction
  - 📞 Contact Details (email, phone) - 75% code reduction
  - 🎂 Date of Birth (with age validation) - 70% code reduction
  - 🆔 National Identification (ID number) - 72% code reduction
  - 🚨 Emergency Contact (name, phone, relationship) - 78% code reduction
  - 💼 Employment Details (employer, position, contact) - 76% code reduction
  - 🏦 Bank Details (bank name, account, routing) - 74% code reduction
  - 📚 Education Details (school, grade, student ID) - 77% code reduction
  - 🏥 Medical Information (conditions, medications, allergies) - 73% code reduction
  - 🚗 Vehicle Details (make, model, year, license plate) - 71% code reduction
  - 👨‍👩‍👧‍👦 Family Member (name, relationship, DOB) - 75% code reduction
- **8 Individual Field Patterns**
  - Text Input, Email Input, Number Input, Date Input
  - Text Area, Select Dropdown, Radio Group, Checkbox
- Search and category filtering
- Visual distinction for blocks (purple styling, code reduction %)
- Usage metrics (reuse rate, usage count)

✅ **Form Builder** (Center Panel)
- Drag-and-drop interface using @dnd-kit
- Blocks automatically expand into multiple pre-configured fields
- **Field reordering**: Drag fields to reorder them
- Field management (add, remove)
- **Live JSON viewer** at bottom showing real-time schema
- **Copy JSON button**: One-click copy to clipboard
- **Clear form button**: Reset form with confirmation
- Export JSON schema to file

✅ **Field Editor** (Conditional Right Panel)
- Click any field to open editor
- Edit field properties:
  - Label text
  - Required toggle
  - Placeholder text
  - Hint text
  - Validation rules (min/max length, pattern, min/max values)
- Real-time updates in preview
- Close button to dismiss

✅ **Live Preview** (Right Panel)
- Real-time form rendering
- Responsive preview modes (desktop, tablet, mobile)
- Shows actual form as users would see it
- Displays validation rules below fields
- Shows placeholder text
- Better date input rendering (DD/MM/YYYY)

## Tech Stack

- **Next.js 15** - React framework (App Router)
- **React 19** - UI library
- **TypeScript 5** - Type safety
- **Tailwind CSS 4** - Styling
- **@dnd-kit/core** - Drag-and-drop library
- **Zod 4** - Validation
- **Lucide React** - Icons

## Getting Started

### Prerequisites

- Node.js 20+
- npm or pnpm

### Installation

```bash
cd form-builder-poc
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3002](http://localhost:3002) in your browser.

### Build

```bash
npm run build
npm start
```

### Type Check

```bash
npm run type-check
```

## Usage

1. **Browse Patterns**: Search or filter patterns by category (Universal Patterns vs Individual Fields)
2. **Drag & Drop**: Drag patterns (blocks or individual fields) to the form builder
3. **Build Form**: Blocks automatically expand into multiple pre-configured fields
4. **Reorder Fields**: Drag the grip handle to reorder fields
5. **Edit Fields**: Click any field to open the editor panel and customize properties
6. **Preview**: See live preview on the right panel with responsive modes
7. **View JSON**: Check the live JSON schema at the bottom of the builder
8. **Copy JSON**: Click "Copy" button to copy schema to clipboard
9. **Export**: Click "Export" button to download the schema as a file
10. **Clear**: Click "Clear" button to reset the form

## Pattern Blocks

Universal pattern blocks save 71-85% of code by providing pre-configured, validated field groups that are commonly used across government forms:

**Core Identity & Contact** (4 blocks):
- **Personal Details** (85% reduction): Title + First/Middle/Last name with validation
- **Barbados Address** (80% reduction): Address lines + Parish + Postal code
- **Contact Details** (75% reduction): Email + Barbados phone number
- **Date of Birth** (70% reduction): Date input with age validation

**Identification & Emergency** (2 blocks):
- **National ID** (72% reduction): ID number with format validation
- **Emergency Contact** (78% reduction): Name + Phone + Relationship

**Work & Finance** (2 blocks):
- **Employment** (76% reduction): Employer + Position + Contact
- **Bank Details** (74% reduction): Bank + Account + Routing numbers

**Family & Education** (3 blocks):
- **Education Details** (77% reduction): School + Grade + Student ID
- **Medical Information** (73% reduction): Conditions + Medications + Allergies
- **Family Member** (75% reduction): Name + Relationship + DOB

**Transportation** (1 block):
- **Vehicle Details** (71% reduction): Make + Model + Year + License Plate

## Project Structure

```
form-builder-poc/
├── src/
│   ├── app/
│   │   ├── page.tsx              # Main page
│   │   ├── layout.tsx            # Root layout
│   │   └── globals.css           # Global styles
│   ├── components/
│   │   ├── FormBuilder.tsx       # Main builder component with DnD
│   │   ├── PatternLibrary.tsx    # Pattern catalog with search/filter
│   │   ├── BuilderCanvas.tsx     # Drop zone + sortable fields + JSON viewer
│   │   ├── LivePreview.tsx       # Form preview with responsive modes
│   │   └── FieldEditor.tsx       # Field properties editor panel
│   ├── data/
│   │   └── patterns.ts           # Pattern definitions (blocks + fields)
│   └── types/
│       └── index.ts              # TypeScript types
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── README.md
└── QUICKSTART.md
```

## Next Steps (Phase 1 Full MVP)

- [x] Field editor panel (edit properties, validations)
- [x] Field reordering (drag-to-reorder)
- [x] Copy JSON button
- [x] Clear form button
- [x] More universal blocks (13 total)
- [x] Validation display in preview
- [ ] Page/section management (add, remove, reorder pages)
- [ ] Conditional logic UI (show/hide fields based on conditions)
- [ ] Draft save/load (localStorage or database)
- [ ] Schema validation against meta-schema
- [ ] More field types (file upload, show/hide sections, field arrays)
- [ ] Undo/redo functionality
- [ ] Keyboard shortcuts
- [ ] Form name/description editor

## Next Steps (Phase 2)

- [ ] Authentication (Cognito or SAML)
- [ ] RBAC (roles: admin, editor, viewer)
- [ ] Publishing workflow (draft → review → publish)
- [ ] Version control (database-based)
- [ ] Server-side validation
- [ ] Audit trail
- [ ] Form templates marketplace

## Related Documentation

- [QUICKSTART.md](./QUICKSTART.md) - Quick start guide
- [Steering Document](../.kiro/steering/back-office-form-builder-analysis.md) - Full analysis and architecture

## License

MIT
