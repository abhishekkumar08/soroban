# MoneyWise

A local-first personal finance suite for expense tracking, fuel monitoring, bill splitting, price tracking, income tax prep, and backend/platform simulation.

For the full architecture, route map, startup/shutdown commands, observability guide, debugging playbook, security model, and design decisions, read [OPERATING_MANUAL.md](./OPERATING_MANUAL.md).

For a detailed explanation of every major technology used, what it does, why it was chosen, and the trade-offs, read [docs/TECH_STACK_DECISIONS.md](./docs/TECH_STACK_DECISIONS.md).

For the source-controlled engineering wiki with app-wise docs, HLD, LLD, DevOps, optimization notes, testing strategy, diagrams, and interview explanations, read [docs/wiki/README.md](./docs/wiki/README.md).

GitHub Wiki can be published from the same source docs into the separate `bill-reader-suite.wiki.git` repository when the repository owner/plan allows private Wikis. Until then, `docs/wiki` is the editable source of truth inside this repo.

## Documentation Hub

| Goal                                | Start here                                                                                                                                                                                                                    |
| ----------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Understand the whole system         | [Engineering Wiki](./docs/wiki/README.md), [Architecture](./docs/ARCHITECTURE.md), [MoneyWise HLD](./docs/writeups/moneywise-hld.md)                                                                                          |
| Run and operate it                  | [Operating Manual](./OPERATING_MANUAL.md), [How to Run](./docs/HOW_TO_RUN.md), [Runbooks](./docs/wiki/runbooks/README.md)                                                                                                     |
| Explore apps and APIs               | [Apps Index](./docs/wiki/apps/README.md), [OpenAPI 3.1](./docs/wiki/reference/openapi.md), [API Catalog](./docs/wiki/reference/api-route-catalog.md), [Generated Routes](./docs/wiki/generated/api-routes.md)                 |
| Understand data                     | [Database Schema](./docs/wiki/architecture/database-schema.md), [Data Dictionary](./docs/wiki/reference/data-dictionary.md), [Generated Models](./docs/wiki/generated/database-models.md)                                     |
| Learn system design                 | [Architecture Decisions](./docs/wiki/decisions/README.md), [LLD Index](./docs/wiki/low-level-design/README.md), [Hands-on Labs](./docs/wiki/labs/README.md), [Backend Learning Lab](./docs/wiki/labs/backend-learning-lab.md) |
| Debug and observe                   | [Backend Observatory](./docs/writeups/local-observability-stack.md), [Observability Runbook](./docs/wiki/runbooks/observability.md)                                                                                           |
| Review performance                  | [Load and Capacity Report](./docs/performance/2026-07-12-load-test-report.md), [Runtime Performance](./docs/wiki/optimization/runtime-performance.md)                                                                         |
| Configure safely                    | [Environment Variables](./docs/wiki/reference/environment-variables.md), [Secrets](./docs/devops/SECRETS.md), [Threat Model](./docs/wiki/security/threat-model.md)                                                            |
| Check documentation quality         | [Documentation Scorecard](./docs/wiki/DOCUMENTATION_SCORECARD.md), [UI Evidence](./docs/wiki/architecture/ui-evidence.md), [Contributing to Docs](./docs/wiki/CONTRIBUTING.md)                                                |
| Separate local and production proof | [Production Readiness](./docs/wiki/reference/production-readiness.md)                                                                                                                                                         |
| Review repository hygiene           | [Repository Hygiene and Secret Audit](./docs/repository-hygiene-audit.md)                                                                                                                                                     |
| Review cleanup verification         | [Whole-Repository Cleanup Report](./docs/audits/final-cleanup-report.md), [UI Route Coverage](./docs/audits/ui-route-coverage.md)                                                                                             |

<details>
<summary><strong>Complete engineering documentation catalogue</strong></summary>

### Product and Applications

- [Features](./docs/FEATURES.md)
- [Apps Index](./docs/wiki/apps/README.md)
- [Expense Tracker](./docs/wiki/apps/expense-tracker.md)
- [Fuel Tracker](./docs/wiki/apps/fuel-tracker.md)
- [Host, Admin, and Company OS](./docs/wiki/apps/host-admin.md)
- [Personal Finance Intelligence](./docs/wiki/apps/personal-finance-intelligence.md)
- [Price Hunter / Deals](./docs/wiki/apps/price-hunter.md)
- [Split Pay](./docs/wiki/apps/split-pay.md)
- [Tax Filing](./docs/wiki/apps/tax-filing.md)

### Company OS and Delivery

- [Company OS](./COMPANY_OS.md)
- [Agent Charters](./AGENT_CHARTERS.md)
- [Public Beta Company Plan](./docs/roadmap/public-beta-company-plan.md)

### Architecture and Design

- [Architecture Overview](./docs/ARCHITECTURE.md)
- [Wiki HLD](./docs/wiki/architecture/hld.md)
- [Architecture Data Flow](./docs/wiki/architecture/data-flow.md)
- [Architecture Visual Walkthrough](./docs/wiki/architecture/visual-walkthrough.md)
- [API Contracts](./docs/wiki/architecture/api-contracts.md)
- [Database Schema](./docs/wiki/architecture/database-schema.md)
- [Local Intelligence](./docs/wiki/architecture/local-intelligence.md)
- [MoneyWise HLD Writeup](./docs/writeups/moneywise-hld.md)
- [Statement Parser LLD Writeup](./docs/writeups/statement-parser-lld.md)
- [LLD Index](./docs/wiki/low-level-design/README.md)
- [Company OS Task Board LLD](./docs/wiki/low-level-design/company-os-task-board.md)
- [Rule Engine LLD](./docs/wiki/low-level-design/rule-engine.md)
- [Support Chatbot LLD](./docs/wiki/low-level-design/support-chatbot.md)
- [Transaction Ingestion LLD](./docs/wiki/low-level-design/transaction-ingestion.md)

### Architecture Decision Records

- [ADR Index](./docs/wiki/decisions/README.md)
- [ADR-001: Modular Monolith](./docs/wiki/decisions/ADR-001-modular-monolith.md)
- [ADR-002: Local Deterministic Intelligence](./docs/wiki/decisions/ADR-002-local-deterministic-intelligence.md)
- [ADR-003: Data Service Responsibilities](./docs/wiki/decisions/ADR-003-data-service-responsibilities.md)
- [ADR-004: Local Production Simulation](./docs/wiki/decisions/ADR-004-local-production-simulation.md)

### Running, DevOps, and Operations

- [Setup](./docs/SETUP.md)
- [How to Run](./docs/HOW_TO_RUN.md)
- [Operating Manual](./OPERATING_MANUAL.md)
- [Deployment](./DEPLOYMENT.md)
- [SEO Checklist](./SEO_CHECKLIST.md)
- [Local AWS Simulation](./docs/local-aws-simulation.md)
- [Local Kubernetes](./docs/local-kubernetes.md)
- [DevOps Concepts](./docs/devops/DEVOPS_CONCEPTS.md)
- [Disaster Recovery](./docs/devops/DISASTER_RECOVERY.md)
- [Secrets Management](./docs/devops/SECRETS.md)
- [DevOps Wiki Index](./docs/wiki/devops/README.md)
- [AWS Target Architecture](./docs/wiki/devops/aws-target-architecture.md)
- [Kubernetes](./docs/wiki/devops/kubernetes.md)
- [Wiki Local AWS](./docs/wiki/devops/local-aws.md)
- [Observability](./docs/wiki/devops/observability.md)
- [Security and Secrets](./docs/wiki/devops/security-secrets.md)

### Operational Runbooks

- [Runbook Index](./docs/wiki/runbooks/README.md)
- [Authentication and Shared Sessions](./docs/wiki/runbooks/authentication.md)
- [Statement Ingestion](./docs/wiki/runbooks/statement-ingestion.md)
- [Cross-App Synchronization](./docs/wiki/runbooks/cross-app-sync.md)
- [Deals Search](./docs/wiki/runbooks/deals-search.md)
- [Observability](./docs/wiki/runbooks/observability.md)
- [Local Infrastructure](./docs/wiki/runbooks/local-infrastructure.md)

### API, Data, and Configuration Reference

- [Reference Index](./docs/wiki/reference/README.md)
- [API Route Catalog](./docs/wiki/reference/api-route-catalog.md)
- [Data Dictionary](./docs/wiki/reference/data-dictionary.md)
- [Environment Variables](./docs/wiki/reference/environment-variables.md)
- [Generated Fastify Routes](./docs/wiki/generated/api-routes.md)
- [Generated Prisma Models](./docs/wiki/generated/database-models.md)

### Performance, Quality, and Testing

- [Load and Capacity Report](./docs/performance/2026-07-12-load-test-report.md)
- [Build Optimization](./docs/build-optimization.md)
- [Optimization Index](./docs/wiki/optimization/README.md)
- [Wiki Build Optimization](./docs/wiki/optimization/build-optimization.md)
- [Runtime Performance](./docs/wiki/optimization/runtime-performance.md)
- [Code Quality](./docs/CODE_QUALITY.md)
- [E2E Strategy](./docs/wiki/testing/e2e-strategy.md)
- [Local Observability Stack](./docs/writeups/local-observability-stack.md)

### Security

- [Security Index](./docs/wiki/security/README.md)
- [Threat Model](./docs/wiki/security/threat-model.md)
- [Secrets Reference](./docs/devops/SECRETS.md)

### Hands-on Learning

- [Labs Index](./docs/wiki/labs/README.md)
- [Backend Learning Lab](./docs/wiki/labs/backend-learning-lab.md)
- [Trace a Transaction](./docs/wiki/labs/trace-a-transaction.md)
- [Debug Statement Ingestion](./docs/wiki/labs/debug-statement-ingestion.md)
- [Investigate API Latency](./docs/wiki/labs/investigate-api-latency.md)
- [Follow a Domain Event](./docs/wiki/labs/follow-a-domain-event.md)
- [Technical Writeups Index](./docs/writeups/README.md)
- [Interview Guide](./docs/wiki/interview-guide.md)

### Documentation Governance

- [Documentation Standards](./docs/wiki/CONTRIBUTING.md)
- [Documentation Scorecard](./docs/wiki/DOCUMENTATION_SCORECARD.md)
- [Repository Hygiene and Secret Audit](./docs/repository-hygiene-audit.md)
- [Technology Decisions](./docs/TECH_STACK_DECISIONS.md)

</details>

## Apps

| App                          | Description                                               | Port  |
| ---------------------------- | --------------------------------------------------------- | ----- |
| **Host**                     | Landing page and app switcher                             | 3000  |
| **Fuel Tracker**             | Track motorcycle fuel consumption via bill scanning (OCR) | 3001  |
| **Expense Tracker**          | Manage expenses with PDF parsing and analytics            | 3002  |
| **Split Pay**                | Bill splitting and expense sharing with friends           | 3003  |
| **Price Hunter**             | Price comparison for Indian e-commerce (Vite)             | 3004  |
| **Tax Filing**               | Income tax filing preparation and regime comparison       | 3006  |
| **API**                      | Fastify backend API                                       | 3005  |
| **Local ALB**                | Caddy local production entrypoint                         | 8080  |
| **Local Kubernetes Gateway** | Kind + Caddy Kubernetes entrypoint                        | 18080 |
| **Prometheus**               | Metrics collection                                        | 59090 |
| **Grafana**                  | Dashboards                                                | 53000 |

## Packages

| Package      | Description                                      |
| ------------ | ------------------------------------------------ |
| **@mw/auth** | Shared authentication context and API client     |
| **@mw/ui**   | Shared application shell and maintained UI layer |

## Project Structure

```
moneywise/
├── apps/
│   ├── host/              # Shell application
│   ├── fuel-tracker/      # Fuel tracking with OCR
│   ├── expense-tracker/   # Expense management
│   ├── split-pay/         # Bill splitting
│   ├── price-hunter/      # Price comparison (Vite)
│   └── tax-filing/        # Tax preparation and Form 16 parsing
├── packages/
│   ├── auth/              # @mw/auth - Authentication and API client
│   ├── ui/                # @mw/ui - Application shell and UI
│   └── utils/             # Legacy E2E fixture data; not app runtime
├── infra/                 # Local AWS, Kubernetes, observability config
├── scripts/               # Dev, security, backup, local AWS scripts
├── docs/                  # Architecture and operating docs
├── .github/workflows/     # CI/CD pipelines
├── docker-compose.aws-local.yml # Full local AWS-style stack
├── turbo.json             # Turborepo config
└── package.json           # Workspace root
```

## Quick Start

### Prerequisites

- Node.js 20+
- npm 10+
- Docker or Colima for the full local stack

### Installation

```bash
# Clone the repository
git clone git@github.com:abhishekkumar08/bill-reader-suite.git
cd bill-reader-suite

# Install dependencies
npm install

# Copy environment template
cp .env.example .env
# Local AWS env is generated automatically by the aws-local scripts
```

### Full Local Stack

```bash
# Start API, apps, Postgres, Redis, Kafka, LocalStack, Prometheus, Grafana, Caddy
npm run aws-local:up

# Smoke-test the full stack
npm run aws-local:smoke

# Seed local users, transactions, payments, and agent events
npm run aws-local:simulate

# Stop the stack
npm run aws-local:down
```

Open the main app at:

```text
http://localhost:8080
```

### Local Kubernetes Runtime

```bash
# Requires Docker, kubectl, and kind
npm run k8s:up
npm run k8s:smoke
npm run k8s:down
```

Open the Kubernetes gateway at:

```text
http://localhost:18080
```

Detailed Kubernetes commands and inspection examples are in [docs/local-kubernetes.md](./docs/local-kubernetes.md).

Operational views:

- Host app: `http://localhost:8080/apps`
- Admin dashboard: `http://localhost:8080/admin`
- Backend observatory: `http://localhost:8080/observability`
- Prometheus: `http://localhost:59090`
- Grafana: `http://localhost:53000` (`admin` / `local-admin-only`)

### Development

```bash
# Run all apps in development mode without the Docker platform stack
npm run dev:all

# Run specific apps
npm run dev:host        # Host app (port 3000)
npm run dev:fuel        # Fuel Tracker (port 3001)
npm run dev:expense     # Expense Tracker (port 3002)
npm run dev:split       # Split Pay (port 3003)
npm run dev:price       # Price Hunter (port 3004)
npm run dev:tax         # Tax Filing (port 3006)
npm run dev:api         # API (port 3005)
```

### Building

```bash
# Build all apps
npm run build

# Build specific app
npm run build --workspace=@mw/fuel-tracker

# Build only packages
npm run build:packages
```

### Validation

```bash
npm run aws-local:smoke
npm run platform:secret-scan
npm run docs:check
npm run build
```

## Tech Stack

- **Frontend**: React 18, Vite
- **Styling**: Tailwind CSS
- **Backend**: Fastify API, Prisma, PostgreSQL, Redis
- **Events**: Kafka and local system events
- **Local Cloud**: Docker Compose, Caddy, LocalStack
- **Observability**: Structured logs, Prometheus, Grafana, `/observability`
- **Build**: Turborepo, npm workspaces
- **CI/Security**: GitHub Actions, secret scanning

## Scripts

| Command          | Description                   |
| ---------------- | ----------------------------- |
| `npm run dev`    | Start all apps in development |
| `npm run build`  | Build all apps                |
| `npm run lint`   | Lint all packages             |
| `npm run format` | Format code with Prettier     |
| `npm run clean`  | Clean build artifacts         |

## Contributing

1. Create a feature branch
2. Make your changes
3. Run `npm run lint` and `npm run build`
4. Submit a pull request

## License

MIT

<!-- BEGIN GENERATED DOCUMENTATION INDEX -->

## Complete Documentation Index

This generated index links every maintained documentation artifact. Run `npm run docs:generate` after adding, moving, or deleting a document.

### Audits and verification

- [Backend Learning Lab Verification](./docs/audits/2026-07-14-backend-learning-lab-verification.md)
- [API and Prisma Audit](./docs/audits/api.md)
- [Repository cleanup baseline](./docs/audits/baseline.md)
- [Expense Tracker Cleanup Audit](./docs/audits/expense-tracker.md)
- [Whole-Repository Cleanup And UI Verification Report](./docs/audits/final-cleanup-report.md)
- [Fuel Tracker Cleanup Audit](./docs/audits/fuel-tracker.md)
- [Host Cleanup and UI Verification Audit](./docs/audits/host.md)
- [Infrastructure, Scripts, Tests, and Documentation Audit](./docs/audits/infrastructure-scripts-tests-docs.md)
- [Price Hunter Cleanup Receipt](./docs/audits/price-hunter.md)
- [Shared Packages Audit](./docs/audits/shared-packages.md)
- [Split Pay cleanup receipt](./docs/audits/split-pay.md)
- [Tax Filing Cleanup Receipt](./docs/audits/tax-filing.md)
- [UI Route And Theme Coverage](./docs/audits/ui-route-coverage.md)

### Company OS and agents

- [Agent Handoff Template](./docs/agents/AGENT_HANDOFF_TEMPLATE.md)
- [MoneyWise Agent Registry](./docs/agents/AGENT_REGISTRY.md)
- [Agent Workflow](./docs/agents/agent-workflow.md)
- [CEO Board](./docs/agents/CEO_BOARD.md)
- [MW-CEO-001: Public Beta Operating Model Approval](./docs/agents/tasks/MW-CEO-001.md)
- [MW-ENG-021: API Catalog And DB Schema In Observability](./docs/agents/tasks/MW-ENG-021.md)
- [MW-INFRA-017: Prometheus And Grafana Defaults](./docs/agents/tasks/MW-INFRA-017.md)
- [MW-PM-014: Public Beta Onboarding And Support Acceptance Criteria](./docs/agents/tasks/MW-PM-014.md)
- [MW-QA-011: Full App QA Gate](./docs/agents/tasks/MW-QA-011.md)
- [MW-QA-012: Login Contrast Verification](./docs/agents/tasks/MW-QA-012.md)
- [MW-SUP-004: Beta Issue Intake And Triage](./docs/agents/tasks/MW-SUP-004.md)
- [MW-TPM-008: Auth, Support, QA, Observability Rollout](./docs/agents/tasks/MW-TPM-008.md)
- [QA Ticket: Login Page Contrast](./docs/agents/tickets/QA-2026-07-10-login-contrast.md)
- [MoneyWise Agent Worklog](./docs/agents/WORKLOG.md)

### Core documentation

- [MoneyWise Architecture](./docs/ARCHITECTURE.md)
- [MoneyWise Build Optimization](./docs/build-optimization.md)
- [✨ Code Quality & Standards](./docs/CODE_QUALITY.md)
- [MoneyWise Features](./docs/FEATURES.md)
- [How to Run MoneyWise (Bill Reader Suite)](./docs/HOW_TO_RUN.md)
- [MoneyWise AWS-Local Simulation](./docs/local-aws-simulation.md)
- [MoneyWise Local Kubernetes Runtime](./docs/local-kubernetes.md)
- [MoneyWise Repository Hygiene and Secret Audit](./docs/repository-hygiene-audit.md)
- [MoneyWise Setup](./docs/SETUP.md)
- [MoneyWise Tech Stack and Decisions](./docs/TECH_STACK_DECISIONS.md)

### DevOps and operations

- [MoneyWise DevOps Concept Map](./docs/devops/DEVOPS_CONCEPTS.md)
- [MoneyWise Disaster Recovery](./docs/devops/DISASTER_RECOVERY.md)
- [MoneyWise Secrets Management](./docs/devops/SECRETS.md)

### Engineering wiki

- [Expense Tracker App](./docs/wiki/apps/expense-tracker.md)
- [Fuel Tracker App](./docs/wiki/apps/fuel-tracker.md)
- [Host, Admin, CEO Portal, and Observatory](./docs/wiki/apps/host-admin.md)
- [Personal Finance Intelligence](./docs/wiki/apps/personal-finance-intelligence.md)
- [Price Hunter / Deals App](./docs/wiki/apps/price-hunter.md)
- [App-Wise Wiki](./docs/wiki/apps/README.md)
- [Split Pay App](./docs/wiki/apps/split-pay.md)
- [Tax Filing App](./docs/wiki/apps/tax-filing.md)
- [Architecture: API Contracts](./docs/wiki/architecture/api-contracts.md)
- [Architecture: Data Flow](./docs/wiki/architecture/data-flow.md)
- [Architecture: Database Schema](./docs/wiki/architecture/database-schema.md)
- [HLD: MoneyWise System Architecture](./docs/wiki/architecture/hld.md)
- [Local Intelligence Architecture](./docs/wiki/architecture/local-intelligence.md)
- [UI Evidence And Freshness](./docs/wiki/architecture/ui-evidence.md)
- [Visual System Walkthrough](./docs/wiki/architecture/visual-walkthrough.md)
- [Contributing to the MoneyWise Engineering Wiki](./docs/wiki/CONTRIBUTING.md)
- [ADR-001: Modular API with Independent Frontend Applications](./docs/wiki/decisions/ADR-001-modular-monolith.md)
- [ADR-002: Deterministic and Local Intelligence Before Cloud AI](./docs/wiki/decisions/ADR-002-local-deterministic-intelligence.md)
- [ADR-003: Distinct PostgreSQL, Redis, and Kafka Responsibilities](./docs/wiki/decisions/ADR-003-data-service-responsibilities.md)
- [ADR-004: Local Production Simulation with Docker Compose and Kind](./docs/wiki/decisions/ADR-004-local-production-simulation.md)
- [MoneyWise Architecture Decision Records](./docs/wiki/decisions/README.md)
- [AWS Target Architecture](./docs/wiki/devops/aws-target-architecture.md)
- [DevOps: Kubernetes Runtime](./docs/wiki/devops/kubernetes.md)
- [DevOps: Local AWS Simulation](./docs/wiki/devops/local-aws.md)
- [DevOps: Observability](./docs/wiki/devops/observability.md)
- [DevOps Wiki](./docs/wiki/devops/README.md)
- [DevOps: Secrets and Security](./docs/wiki/devops/security-secrets.md)
- [MoneyWise Documentation Quality Scorecard](./docs/wiki/DOCUMENTATION_SCORECARD.md)
- [Generated API Route Inventory](./docs/wiki/generated/api-routes.md)
- [Generated Prisma Model Inventory](./docs/wiki/generated/database-models.md)
- [Generated OpenAPI 3.1 Specification](./docs/wiki/generated/openapi.json)
- [MoneyWise Interview Guide](./docs/wiki/interview-guide.md)
- [Lab: Backend Learning Path](./docs/wiki/labs/backend-learning-lab.md)
- [Lab: Debug a Statement Ingestion Failure](./docs/wiki/labs/debug-statement-ingestion.md)
- [Lab: Follow a Domain Event Through Kafka](./docs/wiki/labs/follow-a-domain-event.md)
- [Lab: Find the MoneyWise API Saturation Knee](./docs/wiki/labs/investigate-api-latency.md)
- [MoneyWise Hands-On Engineering Labs](./docs/wiki/labs/README.md)
- [Lab: Trace One Fuel Transaction Across MoneyWise](./docs/wiki/labs/trace-a-transaction.md)
- [LLD: Company OS Task Board](./docs/wiki/low-level-design/company-os-task-board.md)
- [Low-Level Design Index](./docs/wiki/low-level-design/README.md)
- [LLD: Rule Engine](./docs/wiki/low-level-design/rule-engine.md)
- [LLD: Global Support Chatbot](./docs/wiki/low-level-design/support-chatbot.md)
- [LLD: Transaction Ingestion](./docs/wiki/low-level-design/transaction-ingestion.md)
- [Optimization: Build System](./docs/wiki/optimization/build-optimization.md)
- [Optimization Wiki](./docs/wiki/optimization/README.md)
- [Optimization: Runtime and Frontend Performance](./docs/wiki/optimization/runtime-performance.md)
- [MoneyWise Engineering Wiki](./docs/wiki/README.md)
- [API Route Catalog](./docs/wiki/reference/api-route-catalog.md)
- [Data Dictionary](./docs/wiki/reference/data-dictionary.md)
- [MoneyWise Environment Variables Reference](./docs/wiki/reference/environment-variables.md)
- [OpenAPI 3.1 Contract](./docs/wiki/reference/openapi.md)
- [Production Readiness And Evidence Boundaries](./docs/wiki/reference/production-readiness.md)
- [Reference Index](./docs/wiki/reference/README.md)
- [Authentication and Shared Session Runbook](./docs/wiki/runbooks/authentication.md)
- [Cross-App Transaction Synchronization Runbook](./docs/wiki/runbooks/cross-app-sync.md)
- [Deals Search Latency and Failure Runbook](./docs/wiki/runbooks/deals-search.md)
- [Local Infrastructure Recovery Runbook](./docs/wiki/runbooks/local-infrastructure.md)
- [Observability Data Missing or Incorrect Runbook](./docs/wiki/runbooks/observability.md)
- [MoneyWise Operational Runbooks](./docs/wiki/runbooks/README.md)
- [Statement and Protected-PDF Ingestion Runbook](./docs/wiki/runbooks/statement-ingestion.md)
- [Security Index](./docs/wiki/security/README.md)
- [Security Threat Model](./docs/wiki/security/threat-model.md)
- [Testing: E2E and QA Strategy](./docs/wiki/testing/e2e-strategy.md)

### Generated evidence

- [UI Evidence Manifest](./docs/evidence/ui/manifest.json)
- [UI Evidence Scenarios](./docs/evidence/ui/scenarios.json)

### Implementation plans

- [Phase 2 Local Intelligence Implementation Plan](./docs/superpowers/plans/2026-07-01-phase-2-local-intelligence.md)
- [Real Local Stack Implementation Plan](./docs/superpowers/plans/2026-07-01-real-local-stack.md)
- [Platform Complexity Implementation Plan](./docs/superpowers/plans/2026-07-02-platform-complexity.md)
- [Backend Observatory Implementation Plan](./docs/superpowers/plans/2026-07-10-backend-observatory.md)
- [Company OS And Observability Implementation Plan](./docs/superpowers/plans/2026-07-10-company-os-observability.md)
- [MoneyWise DevOps Platform Layer Plan](./docs/superpowers/plans/2026-07-10-devops-platform-layer.md)
- [Global Support Chat And Real Intelligence Implementation Plan](./docs/superpowers/plans/2026-07-11-global-support-chat-and-real-intelligence.md)
- [Trello-Style Company OS Task Board Implementation Plan](./docs/superpowers/plans/2026-07-11-trello-style-company-os-task-board.md)
- [MoneyWise Documentation Gold Mine Implementation Plan](./docs/superpowers/plans/2026-07-12-documentation-gold-mine.md)
- [MoneyWise Load Testing Implementation Plan](./docs/superpowers/plans/2026-07-12-moneywise-load-testing.md)
- [Backend Learning Lab Implementation Plan](./docs/superpowers/plans/2026-07-14-backend-learning-lab.md)
- [Documentation 10/10 Implementation Plan](./docs/superpowers/plans/2026-07-14-documentation-10-of-10.md)
- [MoneyWise Documentation Gold Mine Design](./docs/superpowers/specs/2026-07-12-documentation-gold-mine-design.md)
- [MoneyWise Backend Learning Lab Design](./docs/superpowers/specs/2026-07-14-backend-learning-lab-design.md)

### Performance

- [2026 07 12 Load Test Report](./docs/performance/2026-07-12-load-test-report.html)
- [MoneyWise Load and Capacity Test](./docs/performance/2026-07-12-load-test-report.md)

### Repository guides

- [MoneyWise Agent Charters](./AGENT_CHARTERS.md)
- [MoneyWise Company OS](./COMPANY_OS.md)
- [MoneyWise Production Deployment](./DEPLOYMENT.md)
- [MoneyWise Operating Manual](./OPERATING_MANUAL.md)
- [MoneyWise SEO and Public Beta Checklist](./SEO_CHECKLIST.md)

### Resume

- [Abhishek Kumar Resume](./docs/resume/abhishek-kumar-resume.tex)

### Roadmap

- [Public Beta Company Plan](./docs/roadmap/public-beta-company-plan.md)

### Technical writeups

- [Local Observability Stack: Seeing the Backend Without Cloud Spend](./docs/writeups/local-observability-stack.md)
- [MoneyWise HLD: Local-First Personal Finance Platform](./docs/writeups/moneywise-hld.md)
- [MoneyWise Technical Writeups](./docs/writeups/README.md)
- [Statement Parser LLD: From Bank File to Auditable Transactions](./docs/writeups/statement-parser-lld.md)

<!-- END GENERATED DOCUMENTATION INDEX -->
