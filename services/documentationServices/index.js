/**
 * Documentation Services - Barrel Export
 * 
 * Provides a clean interface for importing documentation services
 */

// Main orchestrator
export { default as documentationService, DocumentationService } from './documentationService.js';

// Sub-services (for direct use if needed)
export { default as taskMapperService, TaskMapperService } from './taskMapperService.js';
export { default as taskPublisherService, TaskPublisherService, createTaskPublisherService } from './taskPublisherService.js';
export { default as resultHandlerService, ResultHandlerService, createResultHandlerService } from './resultHandlerService.js';
export { default as projectInitHandlerService, ProjectInitHandlerService } from './projectInitHandlerService.js';
