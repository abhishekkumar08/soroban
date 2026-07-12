# MoneyWise

A local-first personal finance suite for expense tracking, fuel monitoring, bill splitting, price tracking, income tax prep, and backend/platform simulation.

For the full architecture, route map, startup/shutdown commands, observability guide, debugging playbook, security model, and design decisions, read [OPERATING_MANUAL.md](./OPERATING_MANUAL.md).

For a detailed explanation of every major technology used, what it does, why it was chosen, and the trade-offs, read [docs/TECH_STACK_DECISIONS.md](./docs/TECH_STACK_DECISIONS.md).

For the source-controlled engineering wiki with app-wise docs, HLD, LLD, DevOps, optimization notes, testing strategy, diagrams, and interview explanations, read [docs/wiki/README.md](./docs/wiki/README.md).

GitHub Wiki can be published from the same source docs into the separate `bill-reader-suite.wiki.git` repository when the repository owner/plan allows private Wikis. Until then, `docs/wiki` is the editable source of truth inside this repo.

## Apps

| App                          | Description                                               | Port  |
| ---------------------------- | --------------------------------------------------------- | ----- |
| **Host**                     | Landing page and app switcher                             | 3000  |
| **Fuel Tracker**             | Track motorcycle fuel consumption via bill scanning (OCR) | 3001  |
| **Expense Tracker**          | Manage expenses with PDF parsing and analytics            | 3002  |
| **Split Pay**                | Bill splitting and expense sharing with friends           | 3003  |
| **Price Hunter**             | Price comparison for Indian e-commerce (Next.js)          | 3004  |
| **Tax Filing**               | Income tax filing preparation and regime comparison       | 3006  |
| **API**                      | Fastify backend API                                       | 3005  |
| **Local ALB**                | Caddy local production entrypoint                         | 8080  |
| **Local Kubernetes Gateway** | Kind + Caddy Kubernetes entrypoint                        | 18080 |
| **Prometheus**               | Metrics collection                                        | 59090 |
| **Grafana**                  | Dashboards                                                | 53000 |

## Packages

| Package       | Description                                                   |
| ------------- | ------------------------------------------------------------- |
| **@mw/ui**    | Design system with glassmorphism components (formerly Kasumi) |
| **@mw/utils** | Shared utilities, formatters, and hooks                       |

## Project Structure

```
moneywise/
├── apps/
│   ├── host/              # Shell application
│   ├── fuel-tracker/      # Fuel tracking with OCR
│   ├── expense-tracker/   # Expense management
│   ├── split-pay/         # Bill splitting
│   └── price-hunter/      # Price comparison (Next.js)
├── packages/
│   ├── ui/                # @mw/ui - Design system
│   └── utils/             # @mw/utils - Shared utilities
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
git clone https://github.com/abhishekkumar08/moneywise.git
cd moneywise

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
