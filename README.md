# MoneyWise

A local-first personal finance suite for expense tracking, fuel monitoring, bill splitting, price tracking, income tax prep, and backend/platform simulation.

For the full architecture, route map, startup/shutdown commands, observability guide, debugging playbook, security model, and design decisions, read [OPERATING_MANUAL.md](./OPERATING_MANUAL.md).

For a detailed explanation of every major technology used, what it does, why it was chosen, and the trade-offs, read [docs/TECH_STACK_DECISIONS.md](./docs/TECH_STACK_DECISIONS.md).

For the source-controlled engineering wiki with app-wise docs, HLD, LLD, DevOps, optimization notes, testing strategy, diagrams, and interview explanations, read [docs/wiki/README.md](./docs/wiki/README.md).

GitHub Wiki can be published from the same source docs into the separate `bill-reader-suite.wiki.git` repository when the repository owner/plan allows private Wikis. Until then, `docs/wiki` is the editable source of truth inside this repo.

## Documentation Hub

| Goal                        | Start here                                                                                                                                                                                |
| --------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Understand the whole system | [Engineering Wiki](./docs/wiki/README.md), [Architecture](./docs/ARCHITECTURE.md), [MoneyWise HLD](./docs/writeups/moneywise-hld.md)                                                      |
| Run and operate it          | [Operating Manual](./OPERATING_MANUAL.md), [How to Run](./docs/HOW_TO_RUN.md), [Runbooks](./docs/wiki/runbooks/README.md)                                                                 |
| Explore apps and APIs       | [Apps Index](./docs/wiki/apps/README.md), [API Catalog](./docs/wiki/reference/api-route-catalog.md), [Generated Routes](./docs/wiki/generated/api-routes.md)                              |
| Understand data             | [Database Schema](./docs/wiki/architecture/database-schema.md), [Data Dictionary](./docs/wiki/reference/data-dictionary.md), [Generated Models](./docs/wiki/generated/database-models.md) |
| Learn system design         | [Architecture Decisions](./docs/wiki/decisions/README.md), [LLD Index](./docs/wiki/low-level-design/README.md), [Hands-on Labs](./docs/wiki/labs/README.md)                               |
| Debug and observe           | [Backend Observatory](./docs/writeups/local-observability-stack.md), [Observability Runbook](./docs/wiki/runbooks/observability.md)                                                       |
| Review performance          | [Load and Capacity Report](./docs/performance/2026-07-12-load-test-report.md), [Runtime Performance](./docs/wiki/optimization/runtime-performance.md)                                     |
| Configure safely            | [Environment Variables](./docs/wiki/reference/environment-variables.md), [Secrets](./docs/devops/SECRETS.md), [Threat Model](./docs/wiki/security/threat-model.md)                        |
| Check documentation quality | [Documentation Scorecard](./docs/wiki/DOCUMENTATION_SCORECARD.md), [Contributing to Docs](./docs/wiki/CONTRIBUTING.md)                                                                    |
| Review repository hygiene   | [Repository Hygiene and Secret Audit](./docs/repository-hygiene-audit.md)                                                                                                                 |
| Review cleanup verification | [Whole-Repository Cleanup Report](./docs/audits/final-cleanup-report.md), [UI Route Coverage](./docs/audits/ui-route-coverage.md)                                                           |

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
