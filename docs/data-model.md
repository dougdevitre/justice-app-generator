# Data Model — Justice App Generator

## Entity Relationship Diagram

```mermaid
erDiagram
    APP_DEFINITION {
        string id PK
        string name
        string description
        string templateId FK
        string version
        json layout
        json components
        json settings
        string authorId
        datetime createdAt
        datetime updatedAt
    }

    COMPONENT_DEFINITION {
        string id PK
        string name
        string category "form | layout | display | navigation | data"
        string source "builtin | justice-os | custom"
        json propSchema
        json defaultProps
        string renderTemplate
        boolean isContainer
        string[] allowedChildren
    }

    TEMPLATE {
        string id PK
        string name
        string description
        string category "intake | tracker | generator | dashboard | directory"
        json appDefinition
        string[] requiredComponents
        json defaultSettings
        string thumbnail
    }

    GENERATED_OUTPUT {
        string id PK
        string appId FK
        string framework "react | next"
        string styling "tailwind | css"
        string database "sqlite | postgres"
        json files
        json config
        datetime generatedAt
    }

    DEPLOYMENT {
        string id PK
        string outputId FK
        string target "vercel | docker | static"
        string status "pending | deploying | live | failed"
        string url
        json deployConfig
        datetime deployedAt
    }

    PLACED_COMPONENT {
        string id PK
        string appId FK
        string componentId FK
        string parentId FK "null for root"
        number x
        number y
        number width
        number height
        json props
        number order
    }

    APP_DEFINITION ||--o{ PLACED_COMPONENT : "contains"
    PLACED_COMPONENT }o--|| COMPONENT_DEFINITION : "uses"
    APP_DEFINITION }o--o| TEMPLATE : "based on"
    APP_DEFINITION ||--o{ GENERATED_OUTPUT : "generates"
    GENERATED_OUTPUT ||--o{ DEPLOYMENT : "deploys"
```

## Key Entities

### AppDefinition
The complete JSON representation of a justice application. Contains layout, components, settings, and metadata. This is the portable, version-controlled artifact.

### ComponentDefinition
A registered component available in the palette. Includes its prop schema, default values, and render template for code generation.

### Template
A pre-built app definition that serves as a starting point. Includes templates for intake forms, case trackers, document generators, and dashboards.

### GeneratedOutput
The result of running the code generator on an app definition. Contains all generated files, configuration, and metadata.

### Deployment
Tracks the deployment of a generated app to a target platform (Vercel, Docker, or static export).

### PlacedComponent
An instance of a component placed on the builder canvas, with position, size, and configured props.
