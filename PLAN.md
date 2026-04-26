# PLAN

## Development Phases

### Phase 0: Foundation

- Define workspace structure
- Bootstrap web, api, and shared packages
- Set up linting, formatting, TypeScript config, and container baseline
- Establish auth, tenant, and database primitives

### Phase 1: Canonical Domain and Template Baseline

- Implement canonical warehouse hierarchy
- Implement template entities and version lifecycle
- Define template schemas and shared contracts
- Build minimal layout persistence model

### Phase 2: Layout Designer MVP

- Implement layout canvas primitives
- Implement drag-drop placement
- Implement generator, clone, snap, resize, rotate
- Implement template save, publish, rollback flows

### Phase 3: Inventory Ingestion MVP

- Implement Excel inventory import
- Implement push API inventory import
- Implement staging, validation, and normalization pipeline
- Implement inventory snapshot persistence

### Phase 4: Mapping and Projection

- Implement warehouse + bin code mapping
- Implement occupancy, overload, unmapped, blocked, mismatch logic
- Build scene projection read model
- Build dashboard aggregate read model

### Phase 5: Viewer and Dashboard MVP

- Implement 2.5D viewer shell
- Implement zoom, pan, selection, filters, drill-down
- Implement bin detail panel
- Implement KPI dashboard

### Phase 6: Hardening and Pilot Readiness

- Add audit logging
- Add template export/import package support
- Add config backup support
- Add performance tuning for 10k bins target
- Prepare staging and pilot deployment

## Milestones

1. Project skeleton and architecture baseline locked
2. Canonical model and template versioning working
3. Layout designer basic workflow working
4. Inventory ingestion and snapshot pipeline working
5. Viewer and dashboard operational
6. Pilot-ready demo with real sample data

## MVP Scope

- Tenant-aware product foundation
- Local auth and core roles
- Fixed hierarchy with configurable labels
- Layout designer basics
- Template versioning with draft/publish/rollback
- Excel import
- Push API import
- Inventory snapshots
- Mapping and discrepancy indicators
- 2.5D viewer
- KPI dashboard
- Audit log basics
- Template/config backup export

## Post-MVP Scope

- Pull API ingestion
- SAP/OData adapters
- Cross-tenant template reuse
- Enterprise SSO
- Advanced analytics
- Richer backup/restore
- BTP-targeted deployment profile
