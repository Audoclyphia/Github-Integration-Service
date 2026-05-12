# 📃Audoclyphia - Github Integration Service

## Overview

The Github Integration Service is a Node.js-based GitHub App that acts as the entry point for the Audoclyphia ecosystem. It listens to GitHub webhooks (such as app installations and code pushes), securely verifies the payloads, extracts and aggregates repository changes, and publishes serialized tasks to a RabbitMQ message broker for downstream AI processing.

## Features

- **GitHub App Integration**: Seamlessly handles repository installations and push events.
- **Smart Commit Aggregation**: Efficiently processes PR merges and large pushes by aggregating file changes across multiple commits, minimizing GitHub API calls and preventing rate limits.
- **Reliable Message Queuing**: Integrates with RabbitMQ using Dead Letter Exchanges (`audoc_dlx`) and TTL-based delay queues to ensure no data is lost during processing.
- **Protobuf Serialization**: Uses Protocol Buffers (`protobufjs`) to encode messages (e.g., `UpdateTask`) into highly efficient binary payloads before queuing.
- **Secure Webhooks**: Implements strict HMAC SHA-256 signature verification using raw request bodies to ensure all events genuinely originate from GitHub.
- **Structured Logging**: Utilizes `pino` for high-performance, structured JSON logging.

## Architecture

```text
.
├── handlers/          # GitHub webhook and RabbitMQ event processors
├── middlewares/       # Express middlewares (e.g., webhook signature verification)
├── protos/            # Protocol Buffer definitions (.proto files)
├── services/          # Core business logic
│   ├── githubService.js      # GitHub API operations and commit aggregation
│   ├── mqService.js          # RabbitMQ connection and topology management
│   └── documentationServices/# Task mapping, publishing, and result handling
├── utils/             # Shared utilities (config, logger)
├── index.js           # Express server entry point
└── package.json       # Project dependencies and scripts
```

## Prerequisites

- **Node.js**: v18.x or higher
- **RabbitMQ**: Running instance for message brokering
- **GitHub App**: A registered GitHub App with appropriate repository permissions and webhook secret

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd audoclyphia-github-service
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   Create a `.env` file in the root directory:
   ```env
   PORT=3000
   NODE_ENV=development
   GITHUB_APP_ID=your_app_id
   GITHUB_PRIVATE_KEY_PATH=./private-key.pem
   GITHUB_WEBHOOK_SECRET=your_webhook_secret
   RABBITMQ_URL=amqp://localhost:5672
   ```

## Usage

### Development
Run the server with hot-reloading:
```bash
npm run dev
```

### Production
Start the production server:
```bash
npm start
```

### Testing
Run the Jest test suite (includes experimental VM modules for ES modules support):
```bash
npm test
```

## Core Workflows

### 1. Webhook Reception
- GitHub sends a webhook event (e.g., `push`).
- `middleware.js` intercepts the request, computes the HMAC signature using the raw body, and validates it against the `GITHUB_WEBHOOK_SECRET`.

### 2. Change Aggregation (`githubService.js`)
- For `push` events, the service aggregates `added`, `modified`, and `removed` files across all commits in the payload.
- It fetches the raw file contents concurrently (with limits) from the GitHub API using the final commit SHA.

### 3. Task Publishing (`mqService.js` & `documentationServices`)
- The aggregated data is mapped into an `UpdateTask` object.
- The object is serialized into binary using Protobuf.
- The binary payload is published to the `audoc_indexing` RabbitMQ queue for the AI workers to consume.

## Configuration & Filters

### Repository Ignore File (`.audocignore`)

Audoclyphia allows you to exclude specific files or directories from being indexed and documented by placing an `.audocignore` (or `.audoclyphiaignore`) file in your repository's root. The format is identical to `.gitignore`:

```text
# Audoclyphia Ignore File
# Lines starting with # are comments. Blank lines are ignored.
# Uses gitignore-style glob patterns.
 
# Ignore generated code directories
generated/
proto_output/
 
# Ignore large data files
data/raw/
*.csv
*.parquet
datasets/
 
# Ignore test fixtures (keeps test source but skips fixture data)
tests/fixtures/
 
# Ignore vendor dependencies (already handled by defaults, but explicit is fine)
vendor/
 
# Ignore a specific huge file
docs/architecture-diagram-v1-old.pdf
 
# Negation: un-ignore a file that would otherwise be excluded
# (useful if you excluded a whole directory but want one file back)
!generated/important_manual_override.py
```

## Dependencies

- **express**: Web server framework
- **@octokit/rest** & **@octokit/app**: GitHub API client and App authentication
- **amqplib**: RabbitMQ client
- **protobufjs**: Protocol Buffers serialization
- **pino** & **pino-pretty**: Structured logging
- **jest**: Testing framework
