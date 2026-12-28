# nodejs-internship

NestJS monorepo project.

## Requirements

- Node.js `22.22.3`
- npm `11.21.3`

Install the required npm version:

```bash
npm install -g npm@11.21.3
```

## Installation

Install project dependencies:

```bash
npm ci
```

## Development

Start the API in watch mode:

```bash
npm run start:dev
```

The API is available at `http://localhost:3000`.

## Build

Build the project:

```bash
npm run build
```

Start the production build:

```bash
npm run start:prod
```

## Testing

Run unit tests:

```bash
npm test
```

Run e2e tests:

```bash
npm run test:e2e
```

## Linting

Run ESLint:

```bash
npm run lint
```
