# Quick Start Guide

## 🚀 Get Running in 3 Steps

### Step 1: Install Dependencies

```bash
cd form-builder-poc
npm install
```

This will install:
- Next.js 15
- React 19
- @dnd-kit (drag-and-drop)
- TailwindCSS 4
- TypeScript 5
- Lucide React (icons)

### Step 2: Start Development Server

```bash
npm run dev
```

The app will start on **http://localhost:3001** (port 3001 to avoid conflicts with frontend-alpha on 3000)

### Step 3: Try It Out!

1. **Drag a pattern** from the left panel (e.g., "Text Input")
2. **Drop it** on the center panel (the dashed box)
3. **Watch it appear** in the live preview on the right
4. **Add more fields** by dragging more patterns
5. **Remove fields** by hovering over them and clicking the trash icon
6. **Export JSON** by clicking the blue "Export JSON" button

## 🎯 What This POC Demonstrates

### ✅ Working Features

- **Drag-and-drop** from pattern library to form builder
- **Real-time preview** with responsive modes (Desktop/Tablet/Mobile)
- **JSON schema generation** and export
- **Field management** (add/remove)
- **Search patterns** in the library
- **Usage statistics** display (simulated)

### 📋 Pattern Library (8 Patterns)

- 📝 Text Input
- 📧 Email Input
- 🔢 Number Input
- 📅 Date Input
- 📄 Text Area
- 📋 Select Dropdown
- 🔘 Radio Group
- ☑️ Checkbox

## 🔍 Testing the POC

### Test Scenario 1: Build a Simple Contact Form

1. Drag "Text Input" → Drop → It becomes "First Name"
2. Drag "Email Input" → Drop → It becomes "Email"
3. Drag "Text Area" → Drop → It becomes "Message"
4. Click "Export JSON" → Download the schema
5. Open the JSON file → See the generated schema

### Test Scenario 2: Responsive Preview

1. Add a few fields to the form
2. Click "Desktop" → See full-width preview
3. Click "Tablet" → See medium-width preview
4. Click "Mobile" → See narrow preview

### Test Scenario 3: Search Patterns

1. Type "email" in the search box
2. See only "Email Input" pattern
3. Clear search → See all patterns again

## 📊 Expected JSON Output

When you export, you'll get a JSON schema like this:

```json
{
  "id": "new-form",
  "name": "Untitled Form",
  "version": "1.0.0",
  "pages": [
    {
      "id": "page-1",
      "title": "Page 1",
      "fields": [
        {
          "id": "field-1707123456789",
          "patternId": "text-input-standard",
          "label": "Text Input",
          "type": "text-input",
          "required": false
        },
        {
          "id": "field-1707123456790",
          "patternId": "email-input-standard",
          "label": "Email Input",
          "type": "email-input",
          "required": false
        }
      ]
    }
  ]
}
```

## 🐛 Troubleshooting

### Port 3001 already in use?

Change the port in `package.json`:
```json
"dev": "next dev -p 3002"
```

### Dependencies not installing?

Make sure you have Node.js 20+ installed:
```bash
node --version  # Should be v20.x.x or higher
```

### Build errors?

Try clearing Next.js cache:
```bash
rm -rf .next
npm run dev
```

## 🎨 Customization

### Add More Patterns

Edit `src/data/patterns.ts`:

```typescript
{
  id: "my-custom-pattern",
  type: "text-input",
  label: "My Custom Field",
  icon: "🎯",
  category: "Custom",
  description: "My custom field description",
  usageCount: 0,
  reuseRate: 0,
}
```

### Change Form Name

Edit the initial state in `src/components/FormBuilder.tsx`:

```typescript
const [formSchema, setFormSchema] = useState<FormSchema>({
  id: "my-form",
  name: "My Custom Form",
  version: "1.0.0",
  // ...
});
```

## 📝 Next Steps

After validating this POC works, the next phase would add:

1. **Field Editor Panel** - Edit field properties (label, required, validations)
2. **Multiple Pages** - Add/remove/reorder pages
3. **Conditional Logic** - Show/hide fields based on other fields
4. **Draft Save** - Save work in progress
5. **Validation Rules** - Add min/max length, regex patterns, etc.

## 🤝 Feedback

This POC validates:
- ✅ @dnd-kit works well for drag-and-drop
- ✅ Three-panel layout is intuitive
- ✅ Real-time preview is valuable
- ✅ JSON export is straightforward

Questions to answer:
- ❓ Is the drag-and-drop interaction smooth enough?
- ❓ Is the pattern library easy to navigate?
- ❓ Is the preview helpful?
- ❓ What features are most critical for Phase 1?
