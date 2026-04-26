# TASKS

## Task Format

Each task must be small, independently implementable, and suitable for a single focused iteration. Target size is roughly 50 to 150 lines of code or comparable scope.

Each task includes:

- goal
- output
- related files
- dependency
- definition of done

## OPEN QUESTIONS

- Decide the first concrete Excel sample schema to lock for import implementation.
- Decide whether template export package should use raw JSON or ZIP in the first implementation.
- Decide the first warehouse demo dataset to optimize viewer performance validation.

## Task List

### T001 - Bootstrap Monorepo Skeleton

- Goal: create the locked top-level folder structure for apps, packages, docs, and infra.
- Output: initial project directories and placeholder entry files.
- Related files: `apps/*`, `packages/*`, `infra/*`
- Dependency: none
- Definition of done: folder structure matches `ARCHITECTURE.md` and builds can target web/api separately.

### T002 - Define Shared Canonical Types Package

- Goal: create the shared canonical warehouse and tenant type definitions.
- Output: `packages/canonical-model` with exported TypeScript types and enums.
- Related files: `packages/canonical-model/*`
- Dependency: T001
- Definition of done: backend and frontend can import shared canonical model types.

### T003 - Define Template Schema Package

- Goal: define versioned template schema contracts for layout, mapping, render settings, and capacity rules.
- Output: `packages/template-schema` with schema definitions and validators.
- Related files: `packages/template-schema/*`
- Dependency: T001, T002
- Definition of done: template package shape is validated consistently across modules.

### T004 - Define Import Schema Package

- Goal: define canonical import contracts for Excel and push API inventory ingestion.
- Output: `packages/import-schemas` with row and payload validators.
- Related files: `packages/import-schemas/*`
- Dependency: T001, T002
- Definition of done: import inputs can be validated against shared schemas.

### T005 - Define Viewer Contracts Package

- Goal: define scene projection and dashboard read model contracts.
- Output: `packages/viewer-contracts` with DTO and projection type definitions.
- Related files: `packages/viewer-contracts/*`
- Dependency: T001, T002
- Definition of done: frontend viewer can rely on stable backend projection contracts.

### T006 - Bootstrap API Application

- Goal: initialize the backend application shell with module loading conventions.
- Output: `apps/api` bootstrap with shared kernel and module index structure.
- Related files: `apps/api/src/main.ts`, `apps/api/src/modules/*`
- Dependency: T001
- Definition of done: API app starts with placeholder modules and shared config.

### T007 - Bootstrap Web Application

- Goal: initialize the frontend application shell with feature-based structure.
- Output: `apps/web` bootstrap with app shell, routing skeleton, and feature folders.
- Related files: `apps/web/src/app/*`, `apps/web/src/features/*`
- Dependency: T001
- Definition of done: web app starts and renders a placeholder shell with feature routing structure.

### T008 - Implement Tenant and Role Core Types

- Goal: implement tenant, membership, and role primitives in the backend domain.
- Output: backend core types and persistence interfaces for tenant-aware access.
- Related files: `apps/api/src/modules/platform/*`, `apps/api/src/modules/identity-access/*`
- Dependency: T002, T006
- Definition of done: tenant and role primitives are available for future modules.

### T009 - Implement Canonical Warehouse Hierarchy Types

- Goal: implement the fixed hierarchy model and validation rules.
- Output: warehouse core entities and hierarchy validation helpers.
- Related files: `apps/api/src/modules/warehouse-core/*`
- Dependency: T002, T006
- Definition of done: code can represent Site, Warehouse, Zone, Rack, Level, and Bin consistently.

### T010 - Implement Template Domain Skeleton

- Goal: implement template, template version, lifecycle state, and rollback primitives.
- Output: backend template module domain layer.
- Related files: `apps/api/src/modules/template-management/*`
- Dependency: T003, T006, T009
- Definition of done: template lifecycle contracts exist without UI yet.

### T011 - Implement Layout Node and Geometry Types

- Goal: define layout nodes, geometry, transforms, and style tokens.
- Output: layout domain types and persistence contracts.
- Related files: `apps/api/src/modules/layout-designer/*`
- Dependency: T002, T003, T006, T009
- Definition of done: layout structure can represent 2.5D block metadata and dimensions.

### T012 - Implement Inventory Import Batch Skeleton

- Goal: implement import batch and import row core entities.
- Output: inventory ingestion domain skeleton.
- Related files: `apps/api/src/modules/inventory-ingestion/*`
- Dependency: T004, T006
- Definition of done: import batches and rows can be tracked and audited.

### T013 - Implement Inventory Snapshot Skeleton

- Goal: implement inventory snapshot and stock record primitives.
- Output: inventory core types and repository interfaces.
- Related files: `apps/api/src/modules/inventory-core/*`
- Dependency: T002, T004, T006
- Definition of done: current and historical inventory snapshots are representable.

### T014 - Implement Mapping Engine Contracts

- Goal: define mapping and reconciliation service contracts.
- Output: mapping interfaces and result models.
- Related files: `apps/api/src/modules/mapping-engine/*`
- Dependency: T006, T009, T012, T013
- Definition of done: mapping flow contracts support unmapped, overload, blocked, and mismatch outcomes.

### T015 - Implement Audit Event Core

- Goal: define audit event types and write contracts.
- Output: audit event model and service interface.
- Related files: `apps/api/src/modules/audit-log/*`
- Dependency: T006
- Definition of done: audit logging can be called consistently by future tasks.

### T016 - Implement Web App Shell and Auth Placeholder

- Goal: create the UI shell and auth entry screens.
- Output: base layout, navigation shell, and placeholder auth screens.
- Related files: `apps/web/src/app/*`, `apps/web/src/features/auth/*`
- Dependency: T007
- Definition of done: app shell exists and reserves routes for locked feature areas.

### T017 - Implement Template Manager Placeholder Screens

- Goal: create placeholder screens for template list, detail, and version timeline.
- Output: basic UI structure for template management.
- Related files: `apps/web/src/features/template-manager/*`
- Dependency: T007, T016
- Definition of done: template workflow screens exist with mock-safe interfaces.

### T018 - Implement Inventory Viewer Projection Contracts in API

- Goal: expose stable scene projection contracts from the backend side.
- Output: viewer projection DTOs and service boundary.
- Related files: `apps/api/src/modules/viewer-projection/*`
- Dependency: T005, T006, T009, T013, T014
- Definition of done: API layer has stable projection response contracts for frontend work.

### T019 - Implement Dashboard Aggregate Contracts in API

- Goal: expose stable KPI aggregate contracts.
- Output: dashboard query DTOs and summary response types.
- Related files: `apps/api/src/modules/dashboard/*`
- Dependency: T005, T006, T013, T014
- Definition of done: dashboard module has stable aggregate response contracts.

### T020 - Implement Infrastructure Baseline

- Goal: define local container and environment baseline for app, db, cache, and storage.
- Output: docker and compose baseline files.
- Related files: `infra/docker/*`, `infra/compose/*`
- Dependency: T001, T006, T007
- Definition of done: local development environment can be bootstrapped consistently.
