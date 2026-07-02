# Contributing Guidelines

Guidelines for contributing to the Github-Integration-Service, the core GitHub App integration layer for the Audoclyphia documentation generation pipeline.

This document covers development setup, testing conventions, and contribution workflows for the Github-Integration-Service. The service handles GitHub webhook events, processes documentation generation tasks via RabbitMQ, and coordinates with AI workers to produce and commit documentation through pull requests. Contributors should review the architecture and module documentation referenced below before making changes.

---

## Overview

The Github-Integration-Service is a Node.js (ES module) application that receives GitHub webhooks, validates repository languages, publishes tasks to RabbitMQ queues, and processes results from AI documentation workers. It exposes two HTTP endpoints (`GET /health` and `POST /webhook`) and manages RabbitMQ consumers for task result handling and project initialization.

The service is composed of five primary module groups:

| Module | Purpose |
|--------|---------|
| `handlers/` | Webhook event routing and queue consumer dispatch |
| `services/` | Core business logic (GitHub API, Supabase, RabbitMQ, notifications, platform sync) |
| `services/documentationServices/` | Documentation generation orchestration, task mapping, publishing, and result handling |
| `middlewares/` | Webhook verification and app-generated event filtering |
| `utils/` | Configuration management and structured logging |

For a comprehensive architectural breakdown, see [System Architecture](ARCHITECTURE.md). For detailed documentation service internals, see [Documentation Services Module Guide](DOCUMENTATION_SERVICES.md).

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

<!-- diagram_key: class_documentation_services_class_diagram -->
```mermaid
graph TD
    A[Start] --> B[End]
```

### Key Workflows

The service orchestrates several interconnected workflows that contributors should understand:

**Documentation Generation**: Triggered by GitHub push events or project initialization, the `DocumentationService` coordinates task publishing, AI worker dispatch, and result handling through a multi-step pipeline.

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

**Task Result Handling**: AI workers publish results back through RabbitMQ. The `ResultHandlerService` processes these results, manages retry logic, and finalizes documentation by committing files and creating pull requests.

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

**Webhook Event Processing**: GitHub webhook events are received at `POST /webhook`, filtered by middleware, and dispatched to the appropriate handler function based on event type.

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

---

## Development

### Prerequisites

- **Node.js** >= 18.x (Node 18.20.0 used in production Dockerfile)
- **npm** (package manager)
- **RabbitMQ** instance (for message queue)
- **Supabase** instance (for database operations)
- GitHub App credentials (App ID and private key)

### Environment Setup

Clone the repository and install dependencies:

```bash
git clone https://github.com/Audoclyphia/Github-Integration-Service.git
cd Github-Integration-Service
npm install
```

The service uses ES modules (`"type": "module"` in `package.json`). Ensure all imports use `import`/`export` syntax.

### Environment Variables

Configuration is managed through `utils/config.js`, which reads environment variables at startup. Required variables include:

- `GITHUB_APP_ID` — GitHub App identifier
- `GITHUB_PRIVATE_KEY` — GitHub App private key
- RabbitMQ connection URL
- Supabase URL and key
- AI API URL
- Platform backend URL

The service validates configuration at startup via `validateConfig()`. If required variables are missing, the process exits immediately.

### Available Scripts

```bash
# Start the service in production mode
npm start

# Start with nodemon for development (auto-reload on file changes)
npm run dev

# Run tests
npm test

# Compile protobuf definitions
npm run proto:compile
```

### Protobuf Compilation

The service uses Protocol Buffers for task message serialization. The proto definitions are compiled using `protobufjs-cli`:

```bash
npm run proto:compile
```

This generates `generated/documentation_service.pb.cjs` from `protos/documentation_service.proto`. The generated file is included in the Docker build.

### Docker

The service includes a multi-stage Dockerfile:

```bash
# Build the Docker image
docker build -t github-integration-service .

# Run the container
docker run -p 5000:5000 github-integration-service
```

The container exposes port 5000 and includes a health check that polls `GET /health` every 30 seconds.

### Code Structure

When adding new functionality, follow the existing module organization:

- **New webhook handlers** → `handlers/webhookHandlers.js`
- **New queue handlers** → `handlers/queueHandlers.js`
- **New services** → `services/` (or `services/documentationServices/` for documentation-specific logic)
- **New utilities** → `utils/`
- **New middleware** → `middlewares/`

The `services/documentationServices/index.js` barrel export file re-exports all documentation service modules. When adding a new documentation service, add its export to this file.

### Dependency Injection

Several services use constructor-based dependency injection. For example, `ProjectInitHandlerService` accepts `githubService`, `documentationService`, and `mqService` as optional dependencies, falling back to singleton instances. This pattern enables testability and decoupling.

---

## Testing

### Running Tests

```bash
npm test
```

This executes Jest with the following configuration:

```bash
cross-env NODE_OPTIONS=--experimental-vm-modules GITHUB_APP_ID=1 GITHUB_PRIVATE_KEY=mock jest
```

Key details:
- **ES module support**: Uses `--experimental-vm-modules` for Jest compatibility with ES modules
- **Mock credentials**: `GITHUB_APP_ID=1` and `GITHUB_PRIVATE_KEY=mock` are set as test environment variables
- **Jest configuration**: Defined in `jest.config.js`

### Test File Location

Test files are co-located with their source modules and follow the naming convention `*.test.js`. For example:

- `utils/config.test.js` — Tests for the configuration module

### Test Coverage

The existing test suite (`utils/config.test.js`) covers:
- Validation of required environment variables
- Default port configuration
- Queue name defaults
- URL formatting

### Writing New Tests

When writing new tests:

1. Place test files next to the module they test (e.g., `services/githubService.test.js`)
2. Use Jest globals (`describe`, `it`, `expect`) — the project uses `@jest/globals` as a dev dependency
3. Mock external dependencies (RabbitMQ, GitHub API, Supabase) to isolate unit tests
4. Use `fast-check` (available as a dev dependency) for property-based testing where appropriate
5. Run tests before submitting a pull request

### Test Dependencies

The following dev dependencies are available for testing:

- `jest` (^30.2.0) — Test runner
- `@jest/globals` (^30.2.0) — Jest global types
- `cross-env` (^10.1.0) — Cross-platform environment variable setting
- `fast-check` (^3.23.2) — Property-based testing library

---

## Contributing

### Fork and Pull Request Workflow

1. Fork the repository on GitHub
2. Create a feature branch from `main`
3. Make changes and add tests where applicable
4. Run the test suite to verify no regressions
5. Submit a pull request with a clear description of changes

### Code Style Guidelines

- **Language**: JavaScript (ES modules with `import`/`export`)
- **Formatting**: Follow the existing code style in the repository
- **Logging**: Use the structured `Logger` class (`utils/logger.js`) for all log output. Avoid `console.log`
- **Error handling**: Use try/catch blocks with appropriate error classification (retryable vs. non-retryable). The `ProjectInitHandlerService` includes a `createNonRetryableError` utility for this purpose
- **Async patterns**: Use `async`/`await` consistently. The `mapWithConcurrency` utility in `ProjectInitHandlerService` demonstrates the preferred concurrency pattern

### Commit Message Conventions

Use clear, descriptive commit messages. Prefix commits with a category when appropriate:

- `feat:` — New feature
- `fix:` — Bug fix
- `refactor:` — Code refactoring
- `docs:` — Documentation changes
- `test:` — Test additions or modifications

### Reporting Issues

Report issues through the project's GitHub issue tracker. Include:

- Steps to reproduce
- Expected vs. actual behavior
- Relevant log output (use structured logger output when possible)
- Environment details (Node.js version, OS)

### Architecture Considerations

When contributing, be aware of the service's role in the broader system:

- **Message queue layer**: The service communicates with AI workers via RabbitMQ. Task types include initialize, update, reparse, and feedback (managed by `TaskMapperService` and `TaskPublisherService`)
- **GitHub integration**: The `GitHubService` handles all GitHub API interactions via Octokit with retry logic
- **Webhook filtering**: The middleware layer (`middlewares/middleware.js`) filters out app-generated events to prevent infinite loops
- **Dead-letter handling**: Failed tasks are published to dead-letter queues for investigation

For detailed service interactions and class relationships, refer to [System Architecture](ARCHITECTURE.md) and [Documentation Services Module Guide](DOCUMENTATION_SERVICES.md).

---

## Additional Documentation

The following documentation files are generated alongside this document and provide deeper coverage of specific areas:

- **[System Architecture](ARCHITECTURE.md)** — High-level overview of system components, their interactions, and the overall architecture. Covers the service's role in the broader Audoclyphia platform.
- **[Documentation Services Module Guide](DOCUMENTATION_SERVICES.md)** — Detailed documentation for the core documentation services module, including `DocumentationService`, `TaskPublisherService`, `ResultHandlerService`, and related classes.