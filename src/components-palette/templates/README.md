# Component Templates

This directory contains Handlebars templates used by the code generator
to produce React components from component definitions.

Each template file corresponds to a component type and defines how
that component renders in the generated application.

## Template Variables

- `{{label}}` — The component's configured label
- `{{props.*}}` — Any configured prop values
- `{{children}}` — Rendered child components (for containers)
- `{{id}}` — The component instance ID

## Adding Custom Templates

1. Create a `.hbs` file in this directory
2. Register it in the ComponentRegistry with a `renderTemplate` path
3. The CodeGenerator will use it during code generation
