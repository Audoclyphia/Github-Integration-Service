# Github-Integration-Service

A GitHub App integration service that orchestrates documentation generation workflows through webhook processing, message queue task distribution, and AI worker result handling.

![npm](https://img.shields.io/npm/v/Github-Integration-Service.svg?logo=npm)
![Node.js](https://img.shields.io/badge/Node.js-18%2B-339933.svg?logo=node.js)
![JavaScript](https://img.shields.io/badge/JavaScript-ES2022-F7DF1E.svg?logo=javascript)
![Express](https://img.shields.io/badge/Express-5.x-000000.svg?logo=express)
![RabbitMQ](https://img.shields.io/badge/RabbitMQ-3.x-FF6600.svg?logo=rabbitmq)
![Supabase](https://img.shields.io/badge/Supabase-2.x-3FCF8E.svg?logo=supabase)
![Docker](https://img.shields.io/badge/Docker-Ready-2496ED.svg?logo=docker)

## Overview

The Github-Integration-Service acts as the central integration layer between GitHub, the Audoclyphia platform, and AI-powered documentation workers. It receives GitHub webhook events, validates repository languages, manages task distribution via RabbitMQ, and coordinates the full lifecycle of documentation generation — from initialization through pull request creation and feedback loops.

The service is designed as a microservice that runs as a standalone Express server, consuming messages from RabbitMQ queues and responding to GitHub webhooks. It integrates with Supabase for data storage, the platform backend for synchronization, and GitHub's API for repository operations.

**Key Components:**

- **Webhook Handlers** — Process GitHub events (push, installation, pull request, review, issue comment) and route them to appropriate services
- **Queue Handlers** — Consume task results and project initialization messages from RabbitMQ
- **Documentation Services** — Orchestrate documentation generation workflows including initialization, updates, retry from PR feedback, and reparsing after merge
- **GitHub Service** — Provides Octokit-based API integration for repository and pull request operations
- **Language Validator** — Validates repository languages against a supported list with retry logic
- **Platform Sync Service** — Synchronizes repository and installation changes to the platform backend
- **Supabase Service** — Manages database operations for repository lookups, document insertion, and cooldown management

<!-- diagram_key: architecture_system_architecture_overview -->
```mermaid
flowchart TB
    %% Source: Context 1 - repository overview and entry points
    %% Source: Context 2 - cluster summaries showing service groups
    %% Source: Context 3 - module hierarchy
    %% Source: Context 5 - service classes

    %% === External Systems Tier ===
    subgraph External_Systems [External Systems]
        GitHubAPI([GitHub API])
        RabbitMQ{{RabbitMQ}}
        Supabase[(Supabase)]
    end

    %% === Application Entry Tier ===
    subgraph Application_Layer [Application Layer]
        ExpressServer[Express Server]
        Middleware[Middleware]
        WebhookHandlers[Webhook Handlers]
        QueueHandlers[Queue Handlers]
    end

    %% === Service Layer Tier ===
    subgraph Service_Layer_Group [Service Layer]
        ServiceLayer[Service Layer]
    end

    %% === Data Flow Connections ===
    %% Express server uses middleware for webhook endpoint
    ExpressServer -->|Uses| Middleware
    
    %% Express server routes to handlers
    ExpressServer -->|Routes| WebhookHandlers
    ExpressServer -->|Routes| QueueHandlers
    
    %% Webhook handlers call service layer
    WebhookHandlers -->|Calls| ServiceLayer
    
    %% Queue handlers consume from RabbitMQ and call service layer
    QueueHandlers -->|Consumes from| RabbitMQ
    QueueHandlers -->|Calls| ServiceLayer
    
    %% Service layer interacts with external systems
    ServiceLayer -->|GitHub API calls| GitHubAPI
    ServiceLayer -->|Publishes tasks| RabbitMQ
    ServiceLayer -->|Database operations| Supabase
    
    %% Express server connects to RabbitMQ on startup
    ExpressServer -->|Connects to| RabbitMQ
    
    %% Express server health check endpoint
    ExpressServer -.->|Health check| ExpressServer
```

## Features

The service provides a comprehensive feature set for automated documentation management. These features are implemented by the key components described in the Overview.

- **GitHub Webhook Processing** — Handles push, installation, pull request, pull request review, and issue comment events with filtering for app-generated commits.
- **RabbitMQ Message Queue Integration** — Publishes and consumes tasks for documentation generation, with support for dead-letter queues and retry logic.
- **Documentation Generation Orchestration** — Coordinates initialization, updates, retry from PR feedback, and reparsing after merge workflows through a pipeline of services. This is the core functionality, visualized in the documentation generation workflow diagram.
- **Protobuf Task Serialization** — Uses Protocol Buffers for structured task messaging between services, with mapping utilities for commits, repositories, file structures, and users.
- **GitHub API Integration** — Fetches repository structures, commit details, and documentation files from pull requests with Octokit authentication and retry logic.
- **Pull Request Management** — Creates and updates pull requests for documentation changes, with formatted PR bodies including file lists, generation stats, and warnings.
- **Supabase Database Integration** — Provides repository lookups, document insertion, and cooldown management via the Supabase client SDK.
- **Platform Synchronization** — Synchronizes GitHub repository and installation changes to the platform backend with retry logic.
- **Docker Support** — Multi-stage Dockerfile with health checks for production deployment.

<!-- diagram_key: sequence_documentation_generation_workflow -->
```mermaid
sequenceDiagram
    %% Documentation Generation Workflow
    %% Scoped to documentation services domain (Cluster_0, Cluster_8, Cluster_2, Cluster_6)
    
    participant DS as DocumentationService
    participant TMS as TaskMapperService
    participant TPS as TaskPublisherService
    participant MQ as RabbitMQService
    participant RHS as ResultHandlerService
    participant GH as GitHubApiService
    participant SS as SupabaseService

    %% Phase 1: Project Initialization
    Note over DS,SS: Phase 1: Project Initialization Flow
    DS->>TMS: createInitTask(repo, installationId)
    TMS-->>DS: initTaskWrapper
    DS->>TPS: publishInitializeTask(wrapper, metadata)
    TPS->>MQ: publishToIndexing(serializedTask)
    MQ-->>TPS: published
    TPS-->>DS: taskId, correlationId

    %% Phase 2: Update Documentation on Push
    Note over DS,SS: Phase 2: Update Documentation Flow
    DS->>TMS: createUpdateTask(payload)
    TMS-->>DS: updateTaskWrapper
    DS->>TPS: publishUpdateTask(wrapper, metadata)
    TPS->>MQ: publishToIndexing(serializedTask)
    MQ-->>TPS: published
    TPS-->>DS: taskId, correlationId

    %% Phase 3: Retry from PR Feedback
    Note over DS,SS: Phase 3: Retry from PR Feedback Flow
    DS->>TMS: createFeedbackTask(payload)
    TMS-->>DS: feedbackTaskWrapper
    DS->>TPS: publishFeedbackTask(wrapper, metadata)
    TPS->>MQ: publishToIndexing(serializedTask)
    MQ-->>TPS: published
    TPS-->>DS: taskId, correlationId

    %% Phase 4: Reparse After Merge
    Note over DS,SS: Phase 4: Reparse After Merge Flow
    DS->>TMS: createReparseTask(payload)
    TMS-->>DS: reparseTaskWrapper
    DS->>TPS: publishReparseTask(wrapper, metadata)
    TPS->>MQ: publishToIndexing(serializedTask)
    MQ-->>TPS: published
    TPS-->>DS: taskId, correlationId

    %% Phase 5: Result Handling
    Note over DS,SS: Phase 5: Result Handling Flow
    MQ->>RHS: handleTaskResult(serializedResult)
    RHS->>GH: finalizeDocumentation(taskResult)
    GH-->>RHS: PR created/updated
    RHS->>SS: updateDocumentationStatus()
    SS-->>RHS: status updated
    RHS-->>MQ: result processed

    %% Phase 6: Retry Logic
    Note over DS,SS: Phase 6: Retry Logic
    RHS->>MQ: scheduleRetry(taskResult)
    MQ-->>RHS: retry scheduled
    RHS->>MQ: publishToDeadLetter(failedTask)
    MQ-->>RHS: dead-lettered
```

## Requirements

Before installation, ensure your environment meets the following prerequisites.

- **Node.js** 18.x or higher
- **npm** (package manager)
- **Docker** (optional, for containerized deployment)
- **RabbitMQ** instance (required for message queue operations)
- **Supabase** project (required for database operations)
- **GitHub App** with appropriate permissions (required for webhook and API operations)

**Required Environment Variables:**

The service requires configuration via environment variables. Refer to `utils/config.js` for the full list, which includes:
- `GITHUB_APP_ID` — GitHub App identifier
- `GITHUB_PRIVATE_KEY` — GitHub App private key
- RabbitMQ connection URL
- Supabase URL and API key
- AI API URL
- Platform backend URL

**Optional Tools:**
- `nodemon` — For development with auto-restart
- `jest` — For running unit tests
- `pbjs` — For compiling Protocol Buffer definitions

## Installation

### Prerequisites

Ensure Node.js 18+ is installed:

```bash
node --version  # Should output v18.x or higher
```

### Clone and Install

```bash
# Clone the repository
git clone https://github.com/Audoclyphia/Github-Integration-Service.git
cd Github-Integration-Service

# Install dependencies
npm install
```

### Compile Protocol Buffers

```bash
npm run proto:compile
```

### Configure Environment

Create a `.env` file with the required environment variables (see `utils/config.js` for the full list):

```bash
# Example .env configuration
GITHUB_APP_ID=your_app_id
GITHUB_PRIVATE_KEY=your_private_key
RABBITMQ_URL=amqp://user:pass@localhost:5672
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_KEY=your_supabase_key
AI_API_URL=http://your-ai-service:3000
PLATFORM_BACKEND_URL=http://your-platform-backend:8000
PORT=5000
```

### Docker Deployment

```bash
# Build the Docker image
docker build -t github-integration-service .

# Run the container
docker run -p 5000:5000 --env-file .env github-integration-service
```

The Docker image uses a multi-stage build with Node.js 18 Alpine, compiles protobuf definitions, and exposes port 5000 with a health check endpoint.

## Quick Start

Once the environment is configured, you can quickly start the service.

1. **Install dependencies and compile protobufs:**

```bash
npm install
npm run proto:compile
```

2. **Configure environment variables** (see Installation section above).

3. **Start the service:**

```bash
npm start
```

4. **Verify the service is running:**

```bash
curl http://localhost:5000/health
```

Expected output:

```json
{
  "message": "Audoclyphia GitHub App is running!",
  "timestamp": "2024-01-01T00:00:00.000Z",
  "version": "2.1.0"
}
```

5. **For development with auto-restart:**

```bash
npm run dev
```

<!-- diagram_key: sequence_task_result_handling_pipeline -->
```mermaid
sequenceDiagram
    autonumber
    box "Message Queue Layer"
        participant RabbitMQ as "RabbitMQ"
        participant MQService as "mqService"
        participant QueueHandlers as "queueHandlers"
    end
    
    box "Documentation Services"
        participant DocService as "DocumentationService"
        participant ResultService as "ResultHandlerService"
        participant GHService as "GitHubService"
    end
    
    participant Logger as "Logger"
    
    Note over RabbitMQ, MQService: Task result messages arrive from AI workers
    
    RabbitMQ ->> MQService: delivers task result message
    MQService ->> QueueHandlers: handleTaskResult(serializedResult, retryCount)
    QueueHandlers ->> DocService: handleTaskResult(serializedResult, retryCount)
    DocService ->> ResultService: handleTaskResult(serializedResult, retryCount)
    
    Note right of ResultService: Process task result status
    
    alt status = SUCCESS
        ResultService ->> ResultService: handleSuccess(taskResult)
        ResultService ->> ResultService: logStats(taskResult)
        ResultService ->> GHService: finalizeDocumentation(taskResult)
        GHService ->> GHService: createPullRequest(files)
        GHService -->> ResultService: PR created
    else status = PARTIAL_SUCCESS
        ResultService ->> ResultService: handlePartialSuccess(taskResult)
        ResultService ->> GHService: finalizeDocumentation(taskResult)
        GHService -->> ResultService: PR created
    else status = FAILURE
        alt shouldRetry(taskResult, retryCount) returns true
            ResultService ->> ResultService: scheduleRetry(taskResult, retryCount)
            ResultService ->> MQService: publishToIndexing(retry wrapper)
            MQService -->> ResultService: retry scheduled
        else permanent failure
            ResultService ->> ResultService: handlePermanentFailure(taskResult, retryCount)
            ResultService ->> MQService: publishToDeadLetter(failed task)
        end
    else status = TIMEOUT
        ResultService ->> ResultService: handleTimeout(taskResult, retryCount)
        alt shouldRetry returns true
            ResultService ->> MQService: publishToIndexing(retry wrapper)
        else shouldRetry returns false
            ResultService ->> MQService: publishToDeadLetter(failed task)
        end
    else status = CANCELLED
        ResultService ->> ResultService: handleCancelled(taskResult)
    end
    
    ResultService ->> ResultService: logStats(taskResult)
    ResultService -->> DocService: true (handled)
    DocService -->> QueueHandlers: true (handled)
    QueueHandlers -->> MQService: acknowledgment
    
    Note over ResultService, MQService: Retry logic uses mqService to republish tasks
    Note over ResultService, Logger: All operations logged via Logger
```

## Usage

The following sections detail how to interact with the service's primary endpoints and components.

### Health Check

The service exposes a health check endpoint:

```bash
curl http://localhost:5000/health
```

This endpoint is used by the Docker health check and can be used for monitoring. It returns the service status, timestamp, and version, as shown in the Quick Start section.

### Webhook Endpoint

GitHub webhooks are received at `POST /webhook`. The service routes events based on the `X-GitHub-Event` header. The middleware chain (`middlewares/middleware.js`) first filters out app-generated events before routing to the appropriate handlers.

- `push` — Triggers documentation update (filters out app-generated commits and audoclyphia branches)
- `installation` — Syncs repositories and handles app uninstall
- `installation_repositories` — Syncs added/removed repositories
- `pull_request` — Manages audoclyphia PR merges and closures
- `pull_request_review` — Responds to feedback and regenerates documentation
- `issue_comment` — Detects audoclyphia commands in PR comments

The complete webhook processing flow is illustrated in the sequence diagram above.

### Queue Consumers

The service initializes RabbitMQ consumers for:

- **Task Results** — Processes AI worker results via `handleTaskResult`, delegating to `documentationService.handleTaskResult`.
- **Project Initialization** — Processes project init tasks via `handleProjectInitTask`, delegating to `projectInitHandlerService.handleProjectInitTask`.

```javascript
// Queue consumer initialization (from handlers/queueHandlers.js)
async function initializeConsumers(mqService) {
  await mqService.consumeResults(handleTaskResult);
  await mqService.consumeIntegration(handleProjectInitTask);
}
```

### Documentation Services

The documentation services module provides a barrel export for clean importing:

```javascript
import {
  documentationService,
  DocumentationService,
  taskMapperService,
  TaskMapperService,
  taskPublisherService,
  TaskPublisherService,
  resultHandlerService,
  ResultHandlerService,
  projectInitHandlerService,
  ProjectInitHandlerService
} from './services/documentationServices/index.js';
```

### Project Initialization

The `ProjectInitHandlerService` processes project initialization tasks by:

1. Decoding the protobuf task wrapper
2. Validating inputs (projectId, repos)
3. Processing repositories concurrently with configurable concurrency
4. Managing retries and dead-lettering for failed repos

```javascript
// Example: Processing a project init task
const result = await projectInitHandlerService.handleProjectInitTask(serializedTask, retryCount);
```

### Result Handling

The `ResultHandlerService` handles task results from AI workers. The full pipeline is shown in the task result handling diagram, and its core functions include:

- Building formatted pull request bodies with file lists, generation stats, and warnings.
- Converting protobuf documentation files to GitHub format.
- Finalizing documentation by committing to GitHub and creating pull requests.
- Implementing retry logic for race conditions and failures.

<!-- diagram_key: sequence_webhook_event_processing -->
```mermaid
sequenceDiagram
    %% Scope: GitHub webhook events to middleware filtering and handler dispatch
    %% Source: Context chunks #1, #6, #7, #8
    
    participant GitHub as "GitHub"
    participant App as "Express Server<br/>(index.js)"
    participant MW as "Middleware<br/>(middlewares/middleware.js)"
    participant WH as "Webhook Handlers<br/>(handlers/webhookHandlers.js)"
    
    %% Step 1: GitHub sends webhook event
    GitHub->>App: POST /webhook (event payload)
    activate App
    
    %% Step 2: Middleware processes request
    App->>MW: process(req, res, next)
    activate MW
    note over MW: Filters app-generated events<br/>Verifies webhook signature
    MW-->>App: next() or error response
    deactivate MW
    
    %% Step 3: Event routing based on type
    alt Event is "push"
        App->>WH: handlePushEvent(req, res)
        activate WH
        note over WH: Handles push events<br/>Filters app-generated commits
        WH-->>App: Response
        deactivate WH
    else Event is "pull_request"
        App->>WH: handlePullRequestEvent(req, res)
        activate WH
        note over WH: Manages PR merges/closures
        WH-->>App: Response
        deactivate WH
    else Event is "pull_request_review"
        App->>WH: handlePullRequestReviewEvent(req, res)
        activate WH
        note over WH: Responds to PR feedback
        WH-->>App: Response
        deactivate WH
    else Event is "issue_comment"
        App->>WH: handleIssueCommentEvent(req, res)
        activate WH
        note over WH: Detects audoclyphia commands
        WH-->>App: Response
        deactivate WH
    else Event is "installation"
        App->>WH: handleInstallationEvent(req, res)
        activate WH
        note over WH: Handles app install/uninstall
        WH-->>App: Response
        deactivate WH
    else Event is "installation_repositories"
        App->>WH: handleInstallationRepositoriesEvent(req, res)
        activate WH
        note over WH: Handles repo additions/removals
        WH-->>App: Response
        deactivate WH
    else Unknown event
        App-->>GitHub: 200 OK (no action)
    end
    
    App-->>GitHub: Response
    deactivate App
```

### Running Tests

```bash
npm test
```

Tests are configured via `jest.config.js` and cover the configuration module (`utils/config.test.js`).

<!-- diagram_key: class_documentation_services_class_diagram -->
```mermaid
graph TD
    A[Start] --> B[End]
```

## Additional Documentation

For more detailed information, refer to the following resources:

- [System Architecture](ARCHITECTURE.md) — A high-level overview of system components and their interactions, which is essential for understanding the project structure.
- [Contributing Guidelines](CONTRIBUTING.md) — Development setup, testing procedures, and contribution guidelines.
- [Documentation Services Module Guide](DOCUMENTATION_SERVICES.md) — Detailed documentation for the core documentation services, including class descriptions and usage patterns.
- [API Documentation](api_documentation.yaml) — The generated OpenAPI specification, detailing the `/health` and `/webhook` endpoints.

## Diagrams

All diagrams are available as Mermaid source files in the `docs/` directory:

- [System Architecture Overview](docs/architecture_system_architecture_overview.mmd)
- [Documentation Generation Workflow](docs/sequence_documentation_generation_workflow.mmd)
- [Task Result Handling Pipeline](docs/sequence_task_result_handling_pipeline.mmd)
- [Webhook Event Processing](docs/sequence_webhook_event_processing.mmd)
- [Documentation Services Class Diagram](docs/class_documentation_services_class_diagram.mmd)

## API Specification

```yaml
openapi: 3.0.3
info:
  title: API Documentation
  description: Auto-generated API documentation
  version: 1.0.0
paths:
  /health:
    get:
      summary: Health check endpoint returning service status
      description: Checks health of service, returning message, timestamp, and version.
      operationId: getHealth
      tags:
      - Health
      responses:
        '200':
          description: Health check successful
  /webhook:
    post:
      summary: Receive and route GitHub webhook events to appropriate handlers
      description: Receives GitHub webhook events and routes them to handlers based
        on event type.
      operationId: receiveGitHubWebhook
      tags:
      - Webhooks
      responses:
        '200':
          description: Webhook received and processing queued
        '500':
          description: Internal server error
      parameters:
      - name: X-GitHub-Event
        in: header
        required: true
        schema:
          type: string
        description: GitHub event type identifier
      - name: X-GitHub-Delivery
        in: header
        required: true
        schema:
          type: string
        description: Unique delivery ID for the webhook event
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: object
              properties: {}
tags:
- name: Health
- name: Webhooks
```