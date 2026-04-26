# ARCHITECTURE

## System Architecture

`sapwm3d` uses a tenant-aware modular monolith backend and a web frontend for design-time and run-time workflows.

Core building blocks:

- Web frontend
- API backend
- Background worker
- PostgreSQL
- Redis
- S3-compatible object storage

High-level flow:

1. Users design or import warehouse layout.
2. Layout is validated against the canonical hierarchy and stored as canonical layout data.
3. Templates are versioned and published.
4. Inventory arrives through Excel or push API into staging.
5. The ingestion pipeline validates, normalizes, maps, and persists snapshots.
6. Projection jobs build viewer and dashboard read models.
7. The frontend reads projection data to render the inventory cockpit.

## Modules

### Backend Modules

- `platform`
  - tenant registry
  - platform administration
  - tenant branding

- `identity-access`
  - local auth
  - users
  - memberships
  - roles
  - permissions
  - SSO integration boundary

- `warehouse-core`
  - site
  - warehouse
  - zone
  - rack
  - level
  - bin
  - canonical hierarchy rules

- `layout-designer`
  - placement
  - geometry
  - generator
  - clone
  - transform actions
  - layout config import

- `template-management`
  - template registry
  - versions
  - draft/publish lifecycle
  - rollback
  - export/import package

- `inventory-ingestion`
  - Excel adapter
  - push API adapter
  - staging batch
  - row validation
  - normalization pipeline

- `inventory-core`
  - snapshots
  - stock records
  - blocked and reserved stock
  - import comparison base

- `mapping-engine`
  - warehouse + bin code mapping
  - unmapped detection
  - overload checks
  - mismatch checks

- `viewer-projection`
  - scene projection
  - occupancy aggregation
  - drill-down views
  - filter indexes
  - label rules

- `dashboard`
  - KPI aggregate queries
  - occupancy summaries
  - issue summaries

- `audit-log`
  - audit events

- `integration-adapters`
  - adapter contracts
  - future REST/OData/SAP connectors

- `job-processing`
  - import jobs
  - projection jobs
  - export jobs

### Frontend Modules

- `auth`
- `tenant-admin`
- `warehouse-designer`
- `template-manager`
- `inventory-import`
- `inventory-viewer`
- `dashboard`
- `settings-integrations`

## Data Flow

### Layout Flow

1. User creates or imports layout.
2. Backend validates structure against fixed hierarchy.
3. Canonical layout and geometry are stored.
4. Template version is created or updated.
5. Publish triggers projection rebuild.

### Inventory Flow

1. Excel file or push API payload enters staging.
2. Rows are validated and normalized.
3. Mapping runs by `warehouse + bin code`.
4. Inventory snapshot and stock records are persisted.
5. Discrepancy comparison runs against prior snapshot.
6. Viewer and dashboard projections are rebuilt.

### Viewer Flow

1. Frontend requests projected warehouse scene.
2. Backend returns optimized scene blocks and summaries.
3. Frontend renders 2.5D view.
4. Drill-down loads more detailed projections and stock details.

## Warehouse Model

Fixed canonical hierarchy:

- `Site`
- `Warehouse`
- `Zone`
- `Rack`
- `Level`
- `Bin`

Configurable per tenant:

- display labels
- aliases
- naming patterns
- color rules

## Canonical Data Model

### Core Entities

- `Tenant`
- `User`
- `Membership`
- `Role`
- `Site`
- `Warehouse`
- `Zone`
- `Rack`
- `Level`
- `Bin`

### Layout and Template Entities

- `WarehouseLayout`
- `LayoutNode`
- `LayoutNodeGeometry`
- `LayoutStyleRule`
- `LayoutGeneratorConfig`
- `Template`
- `TemplateVersion`

### Inventory Entities

- `InventoryImportBatch`
- `InventoryImportRow`
- `InventorySnapshot`
- `StockRecord`
- `BinOccupancy`
- `ReconciliationResult`

### Integration and Mapping Entities

- `ExternalReference`
- `ImportSource`
- `MappingRule`

### Audit and System Entities

- `AuditEvent`
- `JobRun`

## Template Model

Template is a first-class artifact.

Package contents:

- `manifest.json`
- `warehouse-layout.json`
- `mapping-rules.json`
- `render-settings.json`
- `capacity-rules.json`

Template lifecycle:

- draft
- published
- archived

Version behavior:

- versions are immutable
- one published version is active
- rollback switches the active version to an earlier version

Storage strategy:

- template metadata in PostgreSQL
- template content in JSONB and export artifacts in object storage

## Integration Model

Core adapter contracts:

- `LayoutImportAdapter`
- `InventoryImportAdapter`
- `ExternalSyncAdapter`

MVP adapters:

- Excel layout adapter
- Excel inventory adapter
- Push API inventory adapter

Future adapters:

- pull API adapters
- REST/OData adapters
- SAP/S/4HANA/EWM adapters

Integration rule:

No source-specific model may bypass staging and normalization into the core domain.

## Dependencies

- `Next.js`
- `React`
- `TypeScript`
- `NestJS`
- `PostgreSQL`
- `Redis`
- `BullMQ`
- `S3-compatible object storage`
- `React Three Fiber`
- `Zod`
- `TanStack Query`

## Folder Structure

```text
sapwm3d/
  apps/
    web/
      src/
        app/
        features/
          auth/
          tenant-admin/
          warehouse-designer/
          template-manager/
          inventory-import/
          inventory-viewer/
          dashboard/
          settings-integrations/
        components/
        lib/
        types/
    api/
      src/
        main.ts
        modules/
          platform/
          identity-access/
          warehouse-core/
          layout-designer/
          template-management/
          inventory-ingestion/
          inventory-core/
          mapping-engine/
          viewer-projection/
          dashboard/
          audit-log/
          integration-adapters/
          job-processing/
        shared/
          kernel/
          db/
          auth/
          contracts/
          utils/
  packages/
    canonical-model/
    template-schema/
    import-schemas/
    viewer-contracts/
    ui-tokens/
  docs/
  infra/
    docker/
    compose/
    scripts/
```
