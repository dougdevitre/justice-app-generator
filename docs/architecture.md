# Architecture — Justice App Generator

## System Overview

```mermaid
graph TB
    subgraph UI["Builder Interface"]
        A[BuilderCanvas] --> B[ComponentPalette]
        A --> C[PropertyEditor]
        A --> D[PreviewPane]
    end

    subgraph Core["Core Engine"]
        E[AppBuilder]
        F[ComponentRegistry]
        G[CodeGenerator]
    end

    subgraph CodeGen["Code Generation"]
        G --> H[ReactGenerator]
        G --> I[ApiGenerator]
        G --> J[SchemaGenerator]
    end

    subgraph Deploy["Deployment"]
        K[Deployer]
        L[ConfigGenerator]
    end

    A --> E
    B --> F
    E --> G
    G --> K
    K --> L
```

## App Builder Flow

```mermaid
sequenceDiagram
    participant User
    participant Builder as AppBuilder
    participant Registry as ComponentRegistry
    participant Canvas as Canvas
    participant Generator as CodeGenerator

    User->>Builder: createApp(name, template)
    Builder->>Registry: getTemplate(templateId)
    Registry-->>Builder: Template definition
    Builder->>Canvas: initializeCanvas(template)
    Canvas-->>User: Visual builder ready

    User->>Canvas: drag component to canvas
    Canvas->>Registry: getComponent(componentId)
    Registry-->>Canvas: Component definition
    Canvas->>Canvas: place + configure

    User->>Builder: save()
    Builder-->>User: AppDefinition (JSON)

    User->>Generator: generate(appDef)
    Generator->>Generator: generateReact()
    Generator->>Generator: generateAPI()
    Generator->>Generator: generateSchema()
    Generator-->>User: GeneratedOutput
```

## Code Generation Pipeline

```mermaid
flowchart TD
    A[App Definition JSON] --> B{Validate Schema}
    B -->|Invalid| C[Return Errors]
    B -->|Valid| D[Parse Components]
    D --> E[Generate React Components]
    D --> F[Generate API Routes]
    D --> G[Generate Database Schema]
    E --> H[Apply Styling - Tailwind/CSS]
    F --> I[Add Middleware + Auth]
    G --> J[Add Migrations]
    H & I & J --> K[Bundle Files]
    K --> L[Format with Prettier]
    L --> M[Generate Config Files]
    M --> N[Output: Deployable App]
```

## Component Registry Architecture

```mermaid
graph TB
    subgraph Registry["Component Registry"]
        A[Built-in Components]
        B[Justice OS Components]
        C[Custom Components]
    end

    subgraph Categories
        D[Form Fields]
        E[Layout]
        F[Display]
        G[Navigation]
        H[Data]
    end

    subgraph Validation
        I[Schema Validator]
        J[Props Validator]
        K[Accessibility Checker]
    end

    A & B & C --> D & E & F & G & H
    D & E & F & G & H --> I & J & K
```

## Deployment Architecture

```mermaid
graph LR
    subgraph Source["Generated App"]
        A[React App]
        B[API Routes]
        C[Database Schema]
        D[Config Files]
    end

    subgraph Targets["Deploy Targets"]
        E[Vercel]
        F[Docker]
        G[Static Export]
    end

    A & B & C & D --> H[ConfigGenerator]
    H --> I{Target?}
    I -->|Vercel| J[vercel.json + deploy]
    I -->|Docker| K[Dockerfile + compose]
    I -->|Static| L[Export HTML/CSS/JS]
    J --> E
    K --> F
    L --> G
```
