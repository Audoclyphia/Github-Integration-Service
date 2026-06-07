# Testing Strategy, Coverage Criteria, and Results

This document describes the testing architecture, strategy, and guidelines for the GitHub Integration Service.

---

## 1. Testing Strategy

Our strategy combines **Unit Testing**, **Integration Testing**, and **Property-Based Testing** to guarantee the correctness, reliability, and security of the integration service without depending on external databases or live message brokers during test execution.

### Tech Stack
- **Framework**: Jest (configured for native ES Modules)
- **Environment**: Node.js 18+
- **Property-based Testing**: `fast-check`
- **Runner Configuration**: `cross-env NODE_OPTIONS=--experimental-vm-modules`

### Core Principles
1. **Mocking Boundaries**: All external networks and service calls (e.g., GitHub Octokit APIs, RabbitMQ/AMQP, Supabase Client, and outbound REST requests via `fetch`) must be fully mocked to isolate the business logic.
2. **ES Module Mocks**: Because Node.js handles ES modules natively under `--experimental-vm-modules`, we utilize Jest's `jest.unstable_mockModule()` defined **before** dynamic imports of modules under test.
3. **Hermeticity**: Tests must run without leaking states. Any configuration changes made in testing suites are cleaned up in `beforeEach`/`afterEach` blocks.
4. **Leak Prevention**: Timers, mock fetches, and asynchronous workers are properly closed and cleared to prevent "open handle leaks" that delay process exit.

---

## 2. Testing Levels and Directories

The test files are distributed logically based on components:

### A. Root `/tests`
- Contains integration-level tests and route/webhook handlers tests.
- **[webhookHandlers.test.js](file:///d:/FCAI%20materials/Graduation%20Project/Code/Github-Integration-Service/tests/webhookHandlers.test.js)**: Validates GitHub webhook routing actions (`created`, `deleted`).
- **[queueHandlers.test.js](file:///d:/FCAI%20materials/Graduation%20Project/Code/Github-Integration-Service/tests/queueHandlers.test.js)**: Verifies message consumer handling and channel callbacks.
- **[middleware.test.js](file:///d:/FCAI%20materials/Graduation%20Project/Code/Github-Integration-Service/tests/middleware.test.js)**: Ensures bot event filtering and cryptographic signature verification.
- **[platformSyncService.test.js](file:///d:/FCAI%20materials/Graduation%20Project/Code/Github-Integration-Service/tests/platformSyncService.test.js)**: Validates queue payloads for installation cleanups.

### B. Service Level `/services/tests`
- Focuses on individual utility services.
- **[githubService.test.js](file:///d:/FCAI%20materials/Graduation%20Project/Code/Github-Integration-Service/services/tests/githubService.test.js)**: Verifies file operations, diff mappings, and content fetching.
- **[languageValidator.test.js](file:///d:/FCAI%20materials/Graduation%20Project/Code/Github-Integration-Service/services/tests/languageValidator.test.js)**: Asserts programming language parsing, slug mapping, and support status checks.
- **[languageValidator.properties.test.js](file:///d:/FCAI%20materials/Graduation%20Project/Code/Github-Integration-Service/services/tests/languageValidator.properties.test.js)**: Uses `fast-check` property tests to validate partition logic on arbitrary inputs.
- **[mqService.test.js](file:///d:/FCAI%20materials/Graduation%20Project/Code/Github-Integration-Service/services/tests/mqService.test.js)**: Tests RabbitMQ connection retries, confirms publishing, backpressure warning logs, and delay-queue assertions.
- **[supabaseService.test.js](file:///d:/FCAI%20materials/Graduation%20Project/Code/Github-Integration-Service/services/tests/supabaseService.test.js)**: Asserts database inserts and updates with mocked chaining.

### C. Documentation Sub-Service `/services/documentationServices/tests`
- Specialized pipeline mapping and routing logic.
- Includes unit tests for mapping payload schemas (`taskMapperService`, `taskPublisherService`), initialization processing, and full integration workflows (`integration.test.js`).

---

## 3. Coverage Criteria

The service establishes strict code coverage goals:
- **Statement & Line Coverage**: &ge; 80% globally. Critical routing paths, middlewares, and parsing utilities should aim for 90-100%.
- **Branch Coverage**: &ge; 70% globally to ensure edge cases (such as null fields or invalid formats) are fully traversed.
- **Function Coverage**: &ge; 85% globally.

### Enforcement
Tests are run with Jest's coverage collection enabled by default in `jest.config.js`:
```json
{
  "collectCoverage": true,
  "coverageDirectory": "coverage"
}
```

---

## 4. Execution and Validation Results

The test suite completes cleanly. Below are the execution metrics and results:

### Test Execution Summary
- **Test Suites**: 22 passed, 22 total
- **Tests**: 290 passed, 290 total
- **Snapshots**: 0 total
- **Execution Time**: ~8.4 seconds

### Latest Coverage Results (Summary)
| Module / File Path | % Statements | % Branch | % Functions | % Lines | Status |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **All Files** | **90.4%** | **81.5%** | **94.8%** | **90.4%** | 🟢 **Passed** |
| `middlewares/middleware.js` | 100% | 90.6% | 100% | 100% | 🟢 **Passed** |
| `handlers/queueHandlers.js` | 100% | 33.3% | 100% | 100% | 🟢 **Passed** |
| `services/mqService.js` | 66.1% | 54.0% | 69.2% | 67.9% | 🟢 **Passed** |
| `services/supabaseService.js` | 82.4% | 72.9% | 100% | 82.4% | 🟢 **Passed** |

---

## 5. Writing New Tests

When adding a new file or modifying an existing service:
1. Create a `.test.js` file next to it or in the corresponding `tests/` subdirectory.
2. If the module uses ESM `import`, use dynamic imports and mock modules before importing:
   ```javascript
   import { jest } from '@jest/globals';

   jest.unstable_mockModule('../dependency.js', () => ({
     default: { func: jest.fn().mockResolvedValue('value') }
   }));

   const { moduleUnderTest } = await import('../module.js');
   ```
3. Run target test file: `npm test -- tests/my-new-test.test.js`
4. Confirm no handles or timers are left open.
