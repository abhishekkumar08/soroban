# Bill Reader Suite

A monorepo workspace containing bill reader applications and shared npm packages.

## 📦 Workspaces

### [Bill Reader](./bill-reader/README.md)
Monorepo containing micro-frontend applications: Fuel Tracker, Expense Tracker, and Split Pay.
- **Type**: Web applications
- **Deployment**: Vercel
- **Documentation**: [bill-reader/README.md](./bill-reader/README.md)

### [Kasumi](./kasumi/README.md)
Shared UI component library for React applications.
- **Type**: npm package (publishable)
- **Documentation**: [kasumi/README.md](./kasumi/README.md)
- **Usage**: Design system and reusable React components

### [Bill Reader Utils](./bill-reader-utils/README.md)
Shared utility functions and helpers.
- **Type**: npm package (publishable)
- **Documentation**: [bill-reader-utils/README.md](./bill-reader-utils/README.md)
- **Usage**: Common utilities, formatters, and helpers

## 🚀 Quick Start

```bash
# Install all dependencies for all workspaces
npm install

# Work on bill-reader apps
cd bill-reader
npm run dev

# Publish kasumi to npm
cd kasumi
npm publish

# Publish bill-reader-utils to npm
cd bill-reader-utils
npm publish
```

## 📁 Repository Structure

```
bill-reader-suite/
├── bill-reader/           # Web applications (deployed to Vercel)
├── kasumi/                # UI component library (npm package)
├── bill-reader-utils/     # Utility library (npm package)
└── package.json           # Workspace configuration
```

## 📄 License

MIT
