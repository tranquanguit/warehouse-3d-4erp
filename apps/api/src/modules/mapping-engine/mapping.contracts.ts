import type { TenantId } from "../../../../../packages/canonical-model/src/index";
import type { InventoryImportBatchSnapshot } from "../inventory-ingestion";
import type { InventorySnapshotAggregate } from "../inventory-core";
import type {
  MappingResult,
  MappingRunId,
  MappingRunRecord,
  ReconciliationResult,
} from "./mapping.types";

export interface MappingRequest {
  tenantId: TenantId;
  warehouseCode: string;
  snapshot: InventorySnapshotAggregate;
  importBatch?: InventoryImportBatchSnapshot;
}

export interface ReconciliationRequest {
  tenantId: TenantId;
  warehouseCode: string;
  currentSnapshot: InventorySnapshotAggregate;
  previousSnapshot?: InventorySnapshotAggregate;
}

export interface MappingEngineService {
  mapSnapshot(request: MappingRequest): Promise<MappingResult>;
  reconcileSnapshots(
    request: ReconciliationRequest,
  ): Promise<ReconciliationResult>;
}

export interface MappingRunRepository {
  findById(runId: MappingRunId): Promise<MappingRunRecord | null>;
  save(run: MappingRunRecord): Promise<MappingRunRecord>;
}
