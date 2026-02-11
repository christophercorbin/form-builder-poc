# Bug Fixes

## Hydration Mismatch Error (Fixed)

### Problem
React hydration error caused by @dnd-kit library:
```
A tree hydrated but some attributes of the server rendered HTML didn't match the client properties.
aria-describedby="DndDescribedBy-0" vs aria-describedby="DndDescribedBy-2"
```

### Root Cause
@dnd-kit generates unique IDs on the client that don't match the server-rendered IDs. This is a common issue with drag-and-drop libraries in Next.js with SSR.

### Solution
Disabled SSR for the FormBuilder component using Next.js dynamic imports:

```typescript
// src/app/page.tsx
import dynamic from "next/dynamic";

const FormBuilder = dynamic(
  () => import("@/components/FormBuilder").then((mod) => ({ default: mod.FormBuilder })),
  { ssr: false }
);
```

### Why This Works
- `ssr: false` tells Next.js to only render the component on the client
- No server-side rendering = no hydration mismatch
- The component loads after the page hydrates
- Drag-and-drop functionality works perfectly

### Trade-offs
- ✅ Fixes hydration error completely
- ✅ No impact on functionality
- ⚠️ Slight delay in initial render (component loads after hydration)
- ⚠️ No SEO benefit for form builder (not needed for this use case)

### Alternative Solutions Considered

1. **Suppress hydration warnings** (not recommended)
   ```typescript
   <div suppressHydrationWarning>
   ```
   - Hides the error but doesn't fix the root cause

2. **Use useEffect to mount** (more complex)
   ```typescript
   const [mounted, setMounted] = useState(false);
   useEffect(() => setMounted(true), []);
   if (!mounted) return null;
   ```
   - More code, same result

3. **Update @dnd-kit** (not available)
   - Library doesn't have SSR support yet

### Verification
- ✅ No hydration errors in console
- ✅ Drag-and-drop works correctly
- ✅ All features functional
- ✅ No performance impact

---

## Type System Breaking Change (Fixed)

### Problem
Changed `FormPage` interface from `fields: FormField[]` to `sections: FormSection[]` which broke existing code.

### Solution
Reverted the type change and kept the simpler structure:
```typescript
export interface FormPage {
  id: string;
  title: string;
  description?: string;
  fields: FormField[]; // Kept simple
}
```

### Future Migration Path
When implementing sections:
1. Add sections as optional first
2. Support both structures
3. Migrate gradually
4. Deprecate old structure

---

## Status

✅ All errors fixed
✅ App running smoothly
✅ Ready for new features
