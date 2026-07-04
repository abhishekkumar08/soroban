# MoneyWise

A smart money management suite for expense tracking, fuel monitoring, bill splitting, and price comparison.

## Apps

| App | Description | Port |
|-----|-------------|------|
| **Host** | Landing page and app switcher | 3000 |
| **Fuel Tracker** | Track motorcycle fuel consumption via bill scanning (OCR) | 3001 |
| **Expense Tracker** | Manage expenses with PDF parsing and analytics | 3002 |
| **Split Pay** | Bill splitting and expense sharing with friends | 3003 |
| **Price Hunter** | Price comparison for Indian e-commerce (Next.js) | 3004 |

## Packages

| Package | Description |
|---------|-------------|
| **@mw/ui** | Design system with glassmorphism components (formerly Kasumi) |
| **@mw/utils** | Shared utilities, formatters, and hooks |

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
├── .github/workflows/     # CI/CD pipelines
├── docker-compose.yml     # Container orchestration
├── turbo.json             # Turborepo config
└── package.json           # Workspace root
```

## Quick Start

### Prerequisites

- Node.js 18+
- npm 9+

### Installation

```bash
# Clone the repository
git clone https://github.com/abhishekkumar08/moneywise.git
cd moneywise

# Install dependencies
npm install

# Copy environment template
cp .env.example .env
# Edit .env with your database, Redis, and API credentials
```

### Development

```bash
# Run all apps in development mode
npm run dev

# Run specific app
npm run dev:host        # Host app (port 3000)
npm run dev:fuel        # Fuel Tracker (port 3001)
npm run dev:expense     # Expense Tracker (port 3002)
npm run dev:split       # Split Pay (port 3003)
npm run dev:price       # Price Hunter (port 3004)

# Run Storybook for UI components
npm run storybook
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

### Docker

```bash
# Build and run all apps with Docker Compose
docker-compose up -d

# Build specific app
docker build -f apps/fuel-tracker/Dockerfile -t mw-fuel-tracker .
```

## Deployment

Each app can be deployed independently. See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed instructions.

### Quick Deploy to Vercel

1. Import the repository to Vercel
2. Set the root directory to the specific app (e.g., `apps/fuel-tracker`)
3. Configure environment variables
4. Deploy!

### Domain Strategy

| App | Recommended Domain |
|-----|--------------------|
| Host | moneywise.app |
| Fuel Tracker | fuel.moneywise.app |
| Expense Tracker | expense.moneywise.app |
| Split Pay | split.moneywise.app |
| Price Hunter | prices.moneywise.app |
| UI Storybook | design.moneywise.app |

## Tech Stack

- **Frontend**: React 18, Vite, Next.js 15
- **Styling**: Tailwind CSS, Glassmorphism
- **Backend**: Fastify API (Prisma, PostgreSQL, Redis)
- **Build**: Turborepo, npm workspaces
- **Deployment**: Vercel, Docker, GitHub Actions

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start all apps in development |
| `npm run build` | Build all apps |
| `npm run lint` | Lint all packages |
| `npm run format` | Format code with Prettier |
| `npm run clean` | Clean build artifacts |
| `npm run storybook` | Run Storybook for @mw/ui |

## Contributing

1. Create a feature branch
2. Make your changes
3. Run `npm run lint` and `npm run build`
4. Submit a pull request

## License

MIT
