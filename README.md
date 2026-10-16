# Soroban

`@soroban/format` — 算盤, *soroban*: the abacus. Locale-aware money, number and date formatting, INR first.

Local only: not published, no remote. Apps install it from this folder (`file:`), so edits here show up
in them immediately.

```bash
npm install ../soroban      # from an app
```

```js
import { formatCurrency } from "@soroban/format";
```

## Work on it

```bash
npm install
npm run check   # also the pre-commit hook (.githooks)
```
