# Documentation Services Module Guide

Orchestrating documentation generation workflows through task publishing, result handling, and GitHub integration.

The Documentation Services module is the central orchestration layer for the Github-Integration-Service. It coordinates the full lifecycle of documentation generation — from project initialization and task publishing to AI worker result handling, pull request creation, and retry management. This module manages task serialization via Protobuf, message queue publishing via RabbitMQ, and GitHub operations via Octokit, providing a unified interface for the documentation generation pipeline.

## Overview

The `services/documentationServices/` module encapsulates the core business logic for generating and maintaining documentation across GitHub repositories. It acts as the coordination layer between incoming webhook events, message queue tasks, and AI worker results.

The module is composed of five primary services, each with a distinct responsibility:

- **DocumentationService** — The main orchestrator that coordinates documentation generation workflows including initialization, updates, retry from PR feedback, and reparsing after merge.
- **TaskPublisherService** — Handles serialization and publishing of task messages (initialize, update, reparse, feedback) to RabbitMQ queues.
- **TaskMapperService** — Provides Protobuf message creation and mapping, building task structures for commits, repositories, file structures, and users.
- **ProjectInitHandlerService** — Processes project initialization tasks by validating inputs, fetching repository data via Octokit, and managing retries or dead-lettering.
- **ResultHandlerService** — Handles task results from AI workers, managing retry logic, permanent failure handling, and documentation finalization by committing to GitHub and creating pull requests.

The barrel export in `index.js` re-exports all sub-modules for clean importing throughout the application.

<!-- diagram_key: class_documentation_services_class_diagram -->
```mermaid
graph TD
    A[Start] --> B[End]
```

## Features

- **Full documentation lifecycle management** — Orchestrates initialization, updates, retry from PR feedback, and reparsing after merge through a single `DocumentationService` orchestrator.
- **Protobuf-based task serialization** — Uses `TaskMapperService` to create and map Protobuf messages for commits, repositories, file structures, and users, ensuring consistent task encoding across the pipeline.
- **RabbitMQ task publishing** — `TaskPublisherService` abstracts queue interaction, publishing initialize, update, reparse, and feedback tasks to RabbitMQ with configurable retry and dead-letter support.
- **Concurrent repository processing** — `ProjectInitHandlerService` processes multiple repositories concurrently with configurable concurrency limits, caching Octokit instances per installation to reduce API overhead.
- **Result handling with retry and dead-lettering** — `ResultHandlerService` manages AI worker results, implementing retry logic for transient failures and dead-lettering for permanent failures, with automatic PR creation for finalized documentation.
- **GitHub integration for PR management** — Automatically commits generated documentation to GitHub repositories and creates pull requests, with retry logic for race conditions during finalization.
- **Error classification and retry management** — Distinguishes between retryable and non-retryable errors using HTTP status codes and custom error flags, enabling intelligent retry scheduling.
- **Barrel export for clean imports** — The `index.js` barrel file re-exports all documentation services, providing a single import path for consumers.

## Architecture

The module follows a service-oriented architecture with dependency injection for testability. The `DocumentationService` acts as the top-level orchestrator, delegating to specialized sub-services.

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

When AI workers complete documentation generation, results flow through the `ResultHandlerService` for processing, retry management, and finalization.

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

GitHub webhook events are routed through the webhook handlers and into the documentation services module for processing.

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

## Configuration

The module relies on environment variables configured via the `utils/config.js` module. The configuration object includes settings for RabbitMQ, AI API, Supabase, and the platform backend.

### Environment Variables

| Variable | Description | Default | Required |
|----------|-------------|---------|----------|
| `GITHUB_APP_ID` | GitHub App ID for authentication | - | Yes |
| `GITHUB_PRIVATE_KEY` | GitHub App private key for Octokit authentication | - | Yes |
| `RABBITMQ_URL` | RabbitMQ connection URL | - | Yes |
| `AI_API_URL` | AI worker API endpoint URL | - | Yes |
| `SUPABASE_URL` | Supabase database URL | - | Yes |
| `SUPABASE_KEY` | Supabase API key | - | Yes |
| `PLATFORM_BACKEND_URL` | Platform backend URL for notifications | - | Yes |
| `PORT` | Server port | `5000` | No |

### Protobuf Compilation

The module uses Protobuf for task message serialization. The `.proto` files are compiled to JavaScript using `pbjs`:

```bash
npm run proto:compile
```

This generates `generated/documentation_service.pb.cjs` from `protos/documentation_service.proto`, which is used by `TaskMapperService` and `TaskPublisherService` for message encoding and decoding.

## Usage

### Importing Documentation Services

The barrel export provides a clean interface for importing all documentation services:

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

### Handling Project Initialization

The `ProjectInitHandlerService` processes initialization tasks from the message queue. It decodes the Protobuf task, validates inputs, and processes repositories concurrently:

```javascript
// Example: Processing a project initialization task
// The service is typically invoked via the queue handler
const success = await projectInitHandlerService.handleProjectInitTask(serializedTask, retryCount);
```

The service performs the following steps:
1. Decodes the `TaskWrapper` Protobuf message to extract the `ProjectInitTask`
2. Validates required fields (`projectId`, repository list)
3. Processes repositories concurrently using `mapWithConcurrency`
4. Manages retries for failed repositories and dead-letters permanently failed ones

### Handling Task Results

The `ResultHandlerService` processes results from AI workers, handling retry logic and documentation finalization:

```javascript
// Example: Processing a task result
const resultHandler = createResultHandlerService({ githubService, mqService });
const success = await resultHandler.handleTaskResult(content, retryCount);
```

The result handler:
1. Extracts repository information from the task result
2. Converts documentation files to GitHub format
3. Builds a formatted pull request body with file lists, generation stats, and warnings
4. Commits generated files to GitHub and creates a pull request
5. Manages retry logic for transient failures and dead-letters for permanent failures

### Publishing Tasks

The `TaskPublisherService` provides methods to publish various task types to RabbitMQ:

```javascript
// Example: Publishing an initialization task
await taskPublisherService.publishInitializeTask(taskData);
```

Task types include:
- **Initialize** — Trigger documentation generation for a new project
- **Update** — Trigger documentation update after a push event
- **Reparse** — Trigger documentation reparsing after a merge
- **Feedback** — Trigger documentation regeneration based on PR review feedback

### Task Mapping with Protobuf

The `TaskMapperService` creates Protobuf messages for task serialization:

```javascript
// Example: Creating a task message
const task = taskMapperService.createInitTask({
  projectId: 'project-123',
  repos: [{ fullName: 'owner/repo', installationId: 12345 }]
});
```

The service provides functions to create protobuf types like commits, repositories, file structures, and users.

## Error Handling

The module implements a structured error handling strategy with retry management:

- **Retryable errors** — Transient failures (e.g., network timeouts, rate limits) are retried with configurable delay
- **Non-retryable errors** — Permanent failures (e.g., invalid repository, missing permissions) are dead-lettered
- **Error classification** — The `isRetryableError` method checks the `retryable` flag or HTTP status code against a set of non-retryable status codes

```javascript
// Error classification example
isRetryableError(error) {
  if (typeof error?.retryable === 'boolean') {
    return error.retryable;
  }
  const status = Number(error?.status);
  if (!Number.isFinite(status)) {
    return true;
  }
  return !NON_RETRYABLE_STATUS_CODES.has(status);
}
```

Failed repositories are published to a dead-letter queue for further investigation, while retryable failures are rescheduled with appropriate delays.

## Related Documentation

- [System Architecture](ARCHITECTURE.md) — High-level overview of the system components and their interactions
- [Contributing Guidelines](CONTRIBUTING.md) — Development setup, testing procedures, and contribution guidelines