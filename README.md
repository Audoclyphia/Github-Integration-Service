# AutoDoc Backend

**Part of Graduation Project Prototype - Automated Documentation Generation System**

## Overview

AutoDoc Backend is a GitHub App that automatically generates and maintains project documentation using AI agents. When installed on repositories, it analyzes code structure, dependencies, and changes to create comprehensive documentation including READMEs, architecture diagrams, and API documentation.

## Features

- **Automatic Initialization**: Generates initial documentation when app is installed
- **Real-time Updates**: Updates documentation on every push to main branch
- **AI-Powered Analysis**: Uses FastAPI AI agents for intelligent documentation generation
- **Multi-format Output**: Creates markdown files, YAML configs, and UML diagrams
- **Smart Filtering**: Prevents infinite loops by detecting app-generated commits

## Architecture

```
AutoDoc-Backend/
├── handlers/          # GitHub webhook event processors
├── services/          # Business logic services
│   ├── githubService.js      # GitHub API operations
│   ├── aiService.js          # FastAPI communication
│   └── documentationService.js # Documentation workflows
├── utils/             # Shared utilities
│   ├── config.js             # Environment configuration
│   └── logger.js             # Structured logging
├── middleware.js      # Request validation & filtering
└── index.js          # Express server entry point
```

## Installation

1. **Clone Repository**
   ```bash
   git clone <repository-url>
   cd AutoDoc-Backend
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   Create `.env` file:
   ```env
   GITHUB_APP_ID=your_app_id
   GITHUB_PRIVATE_KEY_PATH=./private-key.pem
   GITHUB_WEBHOOK_SECRET=your_webhook_secret
   AI_API_URL=http://localhost:8000
   AI_API_KEY=your_ai_api_key
   PORT=3000
   NODE_ENV=development
   ```

4. **GitHub App Configuration**
   - Create GitHub App with repository permissions
   - Set webhook URL: `https://your-domain.com/webhook`
   - Download private key as `private-key.pem`

## Usage

### Development
```bash
npm run dev
```

### Production
```bash
npm start
```

### Health Check
```bash
curl http://localhost:3000/
```

## Workflow

### Installation Event
1. App installed on repository
2. Analyzes repository structure and key files
3. Sends data to AI agents via FastAPI
4. Commits generated documentation files

### Push Event
1. Detects push to main branch
2. Extracts commit details and changed files
3. Sends update request to AI agents
4. Commits updated documentation

## API Integration

### FastAPI Endpoints

**POST /initialize**
```json
{
  "event_type": "initialization",
  "repository": { "name": "...", "language": "..." },
  "structure": [...],
  "key_files": {...},
  "package_info": {...}
}
```

**POST /update**
```json
{
  "event_type": "push",
  "repository": {...},
  "commits": [...],
  "changed_files": [...],
  "file_contents": {...}
}
```

### Expected Response
```json
{
  "success": true,
  "files": [
    {
      "path": "README.md",
      "content": "...",
      "encoding": "utf8"
    },
    {
      "path": "docs/diagram.png",
      "content": "base64-data",
      "encoding": "base64"
    }
  ]
}
```

## Security

- Webhook signature verification
- App-generated event filtering
- Environment variable validation
- Error handling and logging

## Development

### Mock Mode
Set `NODE_ENV=development` to use mock AI responses for testing without FastAPI dependency.

### Logging
Structured logging with emojis for easy debugging:
- ℹ️ Info messages
- ✅ Success operations
- ⚠️ Warnings
- ❌ Errors
- 📦 Webhook events
- 🤖 AI operations

## Dependencies

- **express**: Web server framework
- **@octokit/rest**: GitHub API client
- **@octokit/auth-app**: GitHub App authentication
- **dotenv**: Environment configuration
- **crypto**: Webhook signature verification
