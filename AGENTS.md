# AGENTS

## Coding Rules

- Implement only one task at a time.
- Do not implement future tasks preemptively.
- Do not change locked architecture unless explicitly requested.
- Do not create files outside the locked folder structure.
- Prefer small, modular changes.
- Avoid duplicate business logic across modules.
- Keep core logic config-driven where possible.
- Preserve template import/export compatibility in all design decisions.
- Do not hard-code SAP-specific logic in the core domain.

## Architecture Constraints

- Backend architecture is a modular monolith.
- The canonical hierarchy is fixed:
  `Site > Warehouse > Zone > Rack > Level > Bin`
- Configurable labels are allowed, but core hierarchy types are not to be renamed internally.
- Tenant-awareness is mandatory for all business data.
- Viewer and dashboard must depend on projection/read models, not raw relational structures.
- Integration sources must pass through staging and normalization.
- Template versions are immutable after creation.
- Public contracts across packages and modules are stable once introduced.

## Naming Convention

- Use explicit domain names over vague utility names.
- Use singular nouns for entity types.
- Use `*Dto` or `*Response` for API transport models when needed.
- Use `*Adapter` for source integration implementations.
- Use `*Projection` for read-model outputs.
- Use `*Snapshot` for point-in-time inventory state.
- Use `tenantId` consistently for tenant scoping.

## Coding Style

- Use TypeScript across frontend, backend, and shared packages.
- Prefer small files with focused responsibility.
- Prefer pure functions for validators, mappers, and transforms where practical.
- Add comments only where logic is non-obvious.
- Keep interfaces and schemas close to the domain they belong to.
- Keep UI components reusable and feature-scoped.
- Prefer ASCII in source unless existing files require otherwise.

## Data Model Principles

- Core domain must remain SAP-neutral.
- Canonical warehouse entities are the source of truth.
- Layout rendering metadata is derived from configuration, not the other way around.
- Inventory imports must normalize into canonical structures before persistence.
- External source identifiers belong in mapping or integration metadata, not core entity identity.
- Template artifacts must remain versionable and migration-friendly.

## Integration Principles

- Excel and API imports must share the same normalization pipeline after adapter parsing.
- Push API is the first integration mode; pull integrations are future extensions.
- REST/OData and SAP adapters are integration boundaries, not core domain dependencies.
- BTP compatibility should come from containerization, clean contracts, and provider-neutral infrastructure choices.
- Auditability is required for import, publish, rollback, and key configuration changes.
