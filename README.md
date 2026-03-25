# 🏗️ Justice Tech App Generator — Let Anyone Build Justice Tools

![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue.svg)
![Contributions Welcome](https://img.shields.io/badge/contributions-welcome-brightgreen.svg)
![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)

## The Problem

Building justice tech requires expensive developers. Legal aid organizations, courts, and nonprofits need tools but can't afford custom development. The same forms, workflows, and documents are rebuilt from scratch every time — wasting resources that could go toward helping people.

## The Solution

A no-code drag-and-drop builder for justice applications — intake forms, workflows, document generators, dashboards. Uses Justice OS components under the hood, so every generated app inherits accessibility, multilingual support, and court integration out of the box.

Think of it as Squarespace meets TurboTax, purpose-built for legal aid.

```mermaid
graph LR
    A[App Builder UI] --> A1[Drag-Drop Canvas]
    A --> A2[Component Palette]
    A --> A3[Property Editor]
    A1 --> B[App Definition - JSON Schema]
    B --> C[Code Generator]
    C --> C1[React Components]
    C --> C2[API Routes]
    C --> C3[Database Schema]
    C --> D[Preview Engine]
    D --> D1[Live Preview]
    D --> D2[Testing]
    D --> E[Deploy]
    E --> E1[One-Click Vercel]
    E --> E2[Docker]
    E --> F[Published App]
```

## Who This Helps

- **Legal aid program managers** — build intake tools without developers
- **Court administrators** — create custom case tracking dashboards
- **Nonprofit tech staff** — generate document automation workflows
- **Community organizers** — deploy resource directories quickly
- **Law students** — prototype justice tech projects

## Features

- **Drag-and-drop app builder** — visual canvas with snap-to-grid layout
- **Pre-built templates** — intake form, case tracker, document generator, resource directory
- **Component palette from justice-components** — accessible, court-ready widgets
- **Real-time preview** — see your app as you build it
- **One-click deployment** — deploy to Vercel or Docker with zero configuration
- **JSON-based app definitions** — version controlled, portable, shareable
- **Role-based access built in** — admin, staff, client roles out of the box

## Quick Start

```bash
npm install @justice-os/app-generator
```

```typescript
import { AppBuilder, CodeGenerator } from '@justice-os/app-generator';

// Create a new justice app from a template
const builder = new AppBuilder();
const app = builder.createFromTemplate('intake-form', {
  name: 'Housing Intake',
  description: 'Housing assistance intake form',
  fields: [
    { type: 'text', label: 'Full Name', required: true },
    { type: 'select', label: 'Issue Type', options: ['Eviction', 'Repair', 'Discrimination'] },
    { type: 'textarea', label: 'Describe Your Situation', required: true },
    { type: 'phone', label: 'Phone Number' },
  ],
});

// Generate deployable code
const generator = new CodeGenerator();
const output = await generator.generate(app, {
  framework: 'react',
  styling: 'tailwind',
  database: 'sqlite',
});

console.log(output.files);
// ['src/App.tsx', 'src/components/IntakeForm.tsx', 'src/api/submissions.ts', ...]

// Deploy with one click
await output.deploy({ target: 'vercel' });
```

## Roadmap

| Phase | Feature | Status |
|-------|---------|--------|
| 1 | App builder core with JSON definitions | 🟡 In Progress |
| 1 | Component registry and palette | 🟡 In Progress |
| 2 | Code generation (React + API) | 📋 Planned |
| 2 | Pre-built templates | 📋 Planned |
| 3 | Live preview engine | 📋 Planned |
| 3 | Database schema generation | 📋 Planned |
| 4 | One-click Vercel deployment | 📋 Planned |
| 4 | Docker deployment | 📋 Planned |

## Architecture

See [docs/architecture.md](docs/architecture.md) for system design and Mermaid diagrams.

## Data Model

See [docs/data-model.md](docs/data-model.md) for entity relationship diagrams.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

---

## Justice OS Ecosystem

This repository is part of the **Justice OS** open-source ecosystem — 32 interconnected projects building the infrastructure for accessible justice technology.

### Core System Layer
| Repository | Description |
|-----------|-------------|
| [justice-os](https://github.com/dougdevitre/justice-os) | Core modular platform — the foundation |
| [justice-api-gateway](https://github.com/dougdevitre/justice-api-gateway) | Interoperability layer for courts |
| [legal-identity-layer](https://github.com/dougdevitre/legal-identity-layer) | Universal legal identity and auth |
| [case-continuity-engine](https://github.com/dougdevitre/case-continuity-engine) | Never lose case history across systems |
| [offline-justice-sync](https://github.com/dougdevitre/offline-justice-sync) | Works without internet — local-first sync |

### User Experience Layer
| Repository | Description |
|-----------|-------------|
| [justice-navigator](https://github.com/dougdevitre/justice-navigator) | Google Maps for legal problems |
| [mobile-court-access](https://github.com/dougdevitre/mobile-court-access) | Mobile-first court access kit |
| [cognitive-load-ui](https://github.com/dougdevitre/cognitive-load-ui) | Design system for stressed users |
| [multilingual-justice](https://github.com/dougdevitre/multilingual-justice) | Real-time legal translation |
| [voice-legal-interface](https://github.com/dougdevitre/voice-legal-interface) | Justice without reading or typing |
| [legal-plain-language](https://github.com/dougdevitre/legal-plain-language) | Turn legalese into human language |

### AI + Intelligence Layer
| Repository | Description |
|-----------|-------------|
| [vetted-legal-ai](https://github.com/dougdevitre/vetted-legal-ai) | RAG engine with citation validation |
| [justice-knowledge-graph](https://github.com/dougdevitre/justice-knowledge-graph) | Open data layer for laws and procedures |
| [legal-ai-guardrails](https://github.com/dougdevitre/legal-ai-guardrails) | AI safety SDK for justice use |
| [emotional-intelligence-ai](https://github.com/dougdevitre/emotional-intelligence-ai) | Reduce conflict, improve outcomes |
| [ai-reasoning-engine](https://github.com/dougdevitre/ai-reasoning-engine) | Show your work for AI decisions |

### Infrastructure + Trust Layer
| Repository | Description |
|-----------|-------------|
| [evidence-vault](https://github.com/dougdevitre/evidence-vault) | Privacy-first secure evidence storage |
| [court-notification-engine](https://github.com/dougdevitre/court-notification-engine) | Smart deadline and hearing alerts |
| [justice-analytics](https://github.com/dougdevitre/justice-analytics) | Bias detection and disparity dashboards |
| [evidence-timeline](https://github.com/dougdevitre/evidence-timeline) | Evidence timeline builder |

### Tools + Automation Layer
| Repository | Description |
|-----------|-------------|
| [court-doc-engine](https://github.com/dougdevitre/court-doc-engine) | TurboTax for legal filings |
| [justice-workflow-engine](https://github.com/dougdevitre/justice-workflow-engine) | Zapier for legal processes |
| [pro-se-toolkit](https://github.com/dougdevitre/pro-se-toolkit) | Self-represented litigant tools |
| [justice-score-engine](https://github.com/dougdevitre/justice-score-engine) | Access-to-justice measurement |
| [justice-app-generator](https://github.com/dougdevitre/justice-app-generator) | No-code builder for justice tools |

### Quality + Testing Layer
| Repository | Description |
|-----------|-------------|
| [justice-persona-simulator](https://github.com/dougdevitre/justice-persona-simulator) | Test products against real human realities |
| [justice-experiment-lab](https://github.com/dougdevitre/justice-experiment-lab) | A/B testing for justice outcomes |

### Adoption Layer
| Repository | Description |
|-----------|-------------|
| [digital-literacy-sim](https://github.com/dougdevitre/digital-literacy-sim) | Digital literacy simulator |
| [legal-resource-discovery](https://github.com/dougdevitre/legal-resource-discovery) | Find the right help instantly |
| [court-simulation-sandbox](https://github.com/dougdevitre/court-simulation-sandbox) | Practice before the real thing |
| [justice-components](https://github.com/dougdevitre/justice-components) | Reusable component library |
| [justice-dev-starter-kit](https://github.com/dougdevitre/justice-dev-starter-kit) | Ultimate boilerplate for justice tech builders |

> Built with purpose. Open by design. Justice for all.


---

### ⚠️ Disclaimer

This project is provided for **informational and educational purposes only** and does **not** constitute legal advice, legal representation, or an attorney-client relationship. No warranty is made regarding accuracy, completeness, or fitness for any particular legal matter. **Always consult a licensed attorney** in your jurisdiction before making legal decisions. Use of this software does not create any professional-client relationship.

---

### Built by Doug Devitre

I build AI-powered platforms that solve real problems. I also speak about it.

**[CoTrackPro](https://cotrackpro.com)** · admin@cotrackpro.com

→ **Hire me:** AI platform development · Strategic consulting · Keynote speaking

> *AWS AI/Cloud/Dev Certified · UX Certified (NNg) · Certified Speaking Professional (NSA)*
> *Author of Screen to Screen Selling (McGraw Hill) · 100,000+ professionals trained*
