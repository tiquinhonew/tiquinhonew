# Component Structure for Prompt 2

This directory will be populated with individual component showcase pages in Prompt 2.

## Planned Structure

```
src/app/styleguide/components/
├── button/
│   └── page.tsx          # Button component showcase
├── card/
│   └── page.tsx          # Card component showcase
├── badge/
│   └── page.tsx          # Badge component showcase
├── alert/
│   └── page.tsx          # Alert component showcase
└── radio-group/
    └── page.tsx          # Radio Group component showcase
```

## Adding New Component Pages

When creating component pages in Prompt 2:

1. Create a new directory in `src/app/styleguide/components/[component-name]/`
2. Add a `page.tsx` file with the component showcase
3. Update `navigation.ts` to add the new component to the sidebar

### Example navigation.ts update:

```typescript
export const navigation: NavSection[] = [
  {
    title: "Foundation",
    items: [
      { name: "Design Tokens", href: "/styleguide" },
    ]
  },
  {
    title: "Components",
    items: [
      { name: "Button", href: "/styleguide/components/button" },
      { name: "Card", href: "/styleguide/components/card" },
      { name: "Badge", href: "/styleguide/components/badge" },
      { name: "Alert", href: "/styleguide/components/alert" },
      { name: "Radio Group", href: "/styleguide/components/radio-group" },
    ]
  }
]
```

## Component Page Template

Each component page should include:

1. **Overview**: Brief description of the component
2. **Variants**: All available variants with live examples
3. **Sizes**: Different size options
4. **States**: Hover, active, disabled, etc.
5. **Usage**: Code examples
6. **Props**: API documentation
7. **Accessibility**: ARIA attributes and keyboard navigation

This structure will be implemented in Prompt 2.
