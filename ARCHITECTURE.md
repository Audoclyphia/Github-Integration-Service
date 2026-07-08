# System Architecture

Automated documentation generation pipeline that receives GitHub webhook events, processes repository data, and coordinates AI-powered documentation tasks via message queues.

The Github-Integration-Service serves as the bridge between GitHub and the Audoclyphia documentation generation platform. It receives webhook events from GitHub installations, validates repository languages, and orchestrates documentation workflows through RabbitMQ message queues. The service handles the full lifecycle of documentation generation — from project initialization and push-triggered updates to PR feedback processing and merge-based reparsing — by coordinating multiple specialized services including GitHub API integration, protobuf-based task serialization, Supabase data storage, and result handling with retry logic.

## Architecture

The system follows a handler-service architecture with clear separation between inbound event processing (webhooks and queue consumers) and outbound orchestration (task publishing and GitHub operations). An Express server exposes HTTP endpoints for health checks and webhook reception, while RabbitMQ provides asynchronous task processing for documentation generation workflows.

### Core Components

| Component | Responsibility |
|---|---|
| **Express Server** (`index.js`) | Application entry point; sets up HTTP endpoints, validates configuration, initializes consumers |
| **Webhook Handlers** (`handlers/webhookHandlers.js`) | Routes GitHub webhook events (push, installation, PR, review, issue comment) to appropriate services |
| **Queue Handlers** (`handlers/queueHandlers.js`) | Processes incoming messages from RabbitMQ for task results and project initialization |
| **DocumentationService** (`services/documentationServices/documentationService.js`) | Main orchestrator for documentation generation workflows including init, update, retry, and reparse |
| **ProjectInitHandlerService** (`services/documentationServices/projectInitHandlerService.js`) | Handles project initialization tasks with concurrent repository processing, retry, and dead-lettering |
| **ResultHandlerService** (`services/documentationServices/resultHandlerService.js`) | Processes AI worker task results, manages retry/failure logic, finalizes documentation via GitHub PRs |
| **TaskPublisherService** (`services/documentationServices/taskPublisherService.js`) | Publishes serialized protobuf tasks (initialize, update, reparse, feedback) to RabbitMQ queues |
| **TaskMapperService** (`services/documentationServices/taskMapperService.js`) | Creates and maps protobuf messages for task serialization (commits, repositories, file structures, users) |
| **RabbitMQService** (`services/mqService.js`) | Manages RabbitMQ connections, channels, consumers, and publish methods with dead-letter queue support |
| **GitHubService** (`services/githubService.js`) | GitHub API integration via Octokit for repository structures, commits, and pull request operations |
| **LanguageValidator** (`services/languageValidator.js`) | Validates repository languages against a supported list using GitHub API with retry logic |
| **SupabaseService** (`services/supabaseService.js`) | Database integration for repository lookups, document insertion, and cooldown management |
| **PlatformSyncService** (`services/platformSyncService.js`) | Synchronizes GitHub repository and installation changes to the platform backend |
| **NotificationService** (`services/notificationService.js`) | Sends language validation notifications to the platform backend with retry logic |
| **IgnoreService** (`services/ignoreService.js`) | Fetches and parses ignore files for file filtering during documentation generation |
| **Middleware** (`middlewares/middleware.js`) | Webhook verification and event filtering to exclude app-generated events |

### Data Flow

The system processes events through two primary channels:

1. **Webhook Channel**: GitHub sends HTTP POST requests to `/webhook`. The middleware chain verifies signatures and filters app-generated events. The webhook router dispatches to the appropriate handler based on the `X-GitHub-Event` header.

2. **Queue Channel**: RabbitMQ delivers messages to registered consumers. Queue handlers delegate to service classes which decode protobuf task wrappers, process the payload, and publish results or retry tasks.

### Key Design Decisions

- **Protobuf Serialization**: All inter-service task messages use Protocol Buffers (`TaskWrapper` envelope) for efficient, schema-validated serialization.
- **Concurrency Control**: Repository processing uses `mapWithConcurrency` with configurable concurrency limits to prevent API rate-limit exhaustion.
- **Retry and Dead-Letter Pattern**: Failed tasks are retried with exponential backoff. Permanently failed tasks are published to a dead-letter queue for later inspection.
- **Octokit Caching**: Octokit instances are cached per installation ID to avoid repeated authentication overhead.
- **Branch Filtering**: The service filters its own `audoclyphia/` branch commits to prevent processing loops.
- **Non-Retryable Error Classification**: Errors are classified as retryable or non-retryable based on HTTP status codes and explicit flags, enabling precise failure handling.

### System Architecture Overview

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

### Documentation Generation Workflow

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

### Task Result Handling Pipeline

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

### Webhook Event Processing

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

### Documentation Services Class Diagram

<!-- diagram_key: class_documentation_services_class_diagram -->
```mermaid
graph TD
    A[Start] --> B[End]
```

## Project Structure

```
├── handlers/                          # Inbound event handlers
│   ├── queueHandlers.js               # RabbitMQ consumer callbacks (task results, project init)
│   └── webhookHandlers.js             # GitHub webhook event routing (push, install, PR, review, comment)
├── middlewares/                        # Express middleware
│   └── middleware.js                   # Webhook signature verification and app-generated event filtering
├── services/                          # Core business logic
│   ├── documentationServices/         # Documentation generation orchestration
│   │   ├── documentationService.js    # Main orchestrator for documentation workflows
│   │   ├── index.js                   # Barrel export for all documentation services
│   │   ├── projectInitHandlerService.js # Project initialization with concurrent repo processing
│   │   ├── resultHandlerService.js    # Task result handling, retry, and GitHub PR finalization
│   │   ├── taskMapperService.js       # Protobuf message creation and mapping
│   │   └── taskPublisherService.js    # Task publishing to RabbitMQ queues
│   ├── githubService.js               # GitHub API integration (Octokit, repo/PR operations)
│   ├── ignoreService.js               # Ignore file fetching and matcher creation
│   ├── languageValidator.js           # Language validation against supported list
│   ├── mqService.js                   # RabbitMQ connection, channel, and publish/consume management
│   ├── notificationService.js         # Language validation notifications to platform backend
│   ├── platformSyncService.js         # Repository/installation sync to platform backend
│   └── supabaseService.js             # Supabase database integration
├── utils/                             # Shared utilities
│   ├── config.js                      # Environment-based configuration (RabbitMQ, AI API, Supabase, etc.)
│   ├── config.test.js                 # Unit tests for configuration validation
│   └── logger.js                      # Pino-based structured logger
├── Dockerfile                         # Multi-stage Docker build (deps → build → runtime)
├── index.js                           # Application entry point (Express server, consumer init, shutdown)
├── jest.config.js                     # Jest test configuration (ES modules, Node environment)
└── package.json                       # npm package definition and scripts
```

### Key Directories

- **`handlers/`** — Contains all inbound event processing logic. `webhookHandlers.js` routes GitHub webhook events to services, while `queueHandlers.js` processes asynchronous messages from RabbitMQ.
- **`services/`** — Houses all business logic. The `documentationServices/` subdirectory contains the core orchestration classes for documentation generation workflows. Top-level service files handle infrastructure concerns (messaging, GitHub API, database, notifications).
- **`services/documentationServices/`** — The central module for documentation lifecycle management. Provides a barrel export via `index.js` for clean imports. See [Documentation Services Module Guide](DOCUMENTATION_SERVICES.md) for detailed usage of each class.
- **`utils/`** — Configuration management and logging utilities. Configuration is validated at startup, and the logger provides structured output via Pino.

## Additional Documentation

- [Contributing Guidelines](CONTRIBUTING.md) — Development setup, testing procedures, and contribution guidelines.
- [Documentation Services Module Guide](DOCUMENTATION_SERVICES.md) — Detailed documentation for the core documentation services module, including `DocumentationService`, `TaskPublisherService`, and related classes.