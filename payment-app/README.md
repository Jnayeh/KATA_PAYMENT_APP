## Prerequisites
- Node.js 18+
- pnpm or npm or yarn

## Tech Stack
- **React 19**
- **TypeScript**
- **Vite 7**
- **TailwindCSS 4**
- **React Query**
- **React Router 7**
- **Axios**

## Quick Start

1. **Install dependencies**
```bash
npm install
# or
yarn install
```

2. **Set up environment variables**
```bash
# Copy example environment file
cp .example.env .env
```

3. **Start development server**
```bash
npm run dev
# or
yarn dev
```

4. Open `http://localhost:5173`

## Environment Configuration

Copy `.example.env` to a new `.env` file in the root directory with:

### Environment Files
- `.example.env` - Template with example values (commit to Git)
- `.env` - Your local configuration (never commit to Git)

### Available Variables
| Variable | Description | Example |
|----------|-------------|---------|
| `VITE_API_BASE_URL` | Backend API URL | `http://localhost:8080/api` |
| `VITE_FOUR_INSTALLMENTS` | 4-installment fee | `5%` |
| `VITE_THREE_INSTALLMENTS` | 3-installment fee | `0%` |
| `VITE_BANK_TRANSFER` | Bank transfer fee | `1 euro` |
| `VITE_INSTALLMENT_MAX` | Max installment amount | `100` |

Access in code:
```typescript
const apiUrl = import.meta.env.VITE_API_BASE_URL;
```

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production (with TypeScript compilation) |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint |

## Development

### Type Checking
```bash
# Run TypeScript compiler
npm run build  # Runs tsc -b first
```

### Linting
```bash
# Run ESLint
npm run lint
```

## Building for Production

```bash
# Create production build
npm run build

# Preview production build locally
npm run preview
```

The build output will be in the `dist` directory.

## API Integration

The app uses React Query for data fetching. Example:

```typescript
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL
});

function usePayments() {
  return useQuery({
    queryKey: ['payments'],
    queryFn: () => api.get('/payments').then(res => res.data)
  });
}
```