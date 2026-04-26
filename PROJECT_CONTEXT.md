# PROJECT_CONTEXT

## Overview

`sapwm3d` is a SaaS warehouse visualization platform focused on configurable warehouse layout design and operational inventory visibility through a lightweight 3D/2.5D block-based web experience.

The product is designed to serve multiple customers with different warehouse structures and data maturity levels. It is not SAP-bound at the core. Instead, it uses a canonical warehouse model and supports Excel and API-based ingestion first, with SAP, S/4HANA, EWM, and SAP BTP compatibility planned as future integration and deployment paths.

The product has two connected usage modes:

- Design-time: configure warehouse structure, layout, render settings, and mapping rules.
- Run-time: visualize stock positions, occupancy, capacity issues, blocked bins, and discrepancies.

## Problem Statement

Warehouse and inventory data often exists in ERP systems, WMS tools, spreadsheets, or custom APIs, but operations teams struggle to quickly understand warehouse conditions spatially. Traditional tables and reports do not give a fast operational picture of where stock is, where capacity is exceeded, which bins are empty, or where data mismatches exist.

Customers need a configurable platform that can:

- model warehouse structures visually
- map inventory data into those structures
- show status and issues in a simple operational cockpit
- adapt to different customers without rewriting the core system

## Product Goals

- Provide a reusable SaaS platform for warehouse visualization across multiple customers.
- Support warehouse layout design using a block-based 2.5D model.
- Support canonical warehouse hierarchy independent from SAP-specific structures.
- Import layout and inventory data from Excel and API sources.
- Export and import warehouse templates and configuration artifacts.
- Present a lightweight inventory cockpit for occupancy, overload, blocked bins, unmapped data, and mismatch detection.
- Stay integration-friendly for future SAP, S/4HANA, EWM, and BTP usage.

## Target Users

- Warehouse Supervisor / Warehouse Admin
- Inventory Controller / Stock Controller
- Operations Manager / Supply Chain Manager
- Tenant Admin
- Implementation Consultant / Operator
- Platform Admin

## Product Boundaries

### In Scope for MVP

- Tenant-aware SaaS foundation
- Fixed core hierarchy: Site > Warehouse > Zone > Rack > Level > Bin
- Configurable labels on top of fixed hierarchy
- Layout designer with drag-drop, generator, clone, snap-to-grid, resize, rotate, and config import
- Versioned template management with draft, publish, rollback
- Excel import for layout and inventory
- Push API import for inventory
- Inventory mapping by warehouse and bin code
- 2.5D viewer with zoom, pan, selection, filters, labels, and drill-down
- KPI dashboard for core occupancy and discrepancy indicators
- Basic audit logging

### Out of Scope for MVP

- Real-time bidirectional ERP synchronization
- Heavy photorealistic 3D or digital twin simulation
- Full warehouse execution workflows such as picking, putaway, or task orchestration
- Cross-tenant template marketplace
- Full enterprise subscription and billing model
- Advanced BTP-native service dependencies
