# nodejs-internship

NestJS monorepo project.

## Requirements

- Node.js `26.15.1`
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

## Environment setup

Before running the API, create a local environment file from the example:

```bash
cp apps/api/.env.example apps/api/.env
```

On Windows PowerShell, use:

```powershell
Copy-Item apps/api/.env.example apps/api/.env
```

Start PostgreSQL and Redis containers using Docker Compose:

```bash
docker compose up -d
```

This command starts both services in the background. You can check their status with:

```bash
docker compose ps
```

The API loads environment variables from `apps/api/.env`.

To stop the containers, run:

```bash
docker compose down
```

The `.env` file contains local configuration and must not be committed to Git.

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
