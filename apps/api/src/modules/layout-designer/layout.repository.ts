import type { TenantId } from "../../../../../packages/canonical-model/src/index";
import type {
  LayoutId,
  LayoutNodeId,
  LayoutNodeRecord,
  LayoutRecordSnapshot,
  WarehouseLayoutRecord,
} from "./layout.types";

export interface LayoutRepository {
  findById(layoutId: LayoutId): Promise<WarehouseLayoutRecord | null>;
  listByWarehouse(
    tenantId: TenantId,
    warehouseId: string,
  ): Promise<WarehouseLayoutRecord[]>;
  save(layout: WarehouseLayoutRecord): Promise<WarehouseLayoutRecord>;
}

export interface LayoutNodeRepository {
  findById(nodeId: LayoutNodeId): Promise<LayoutNodeRecord | null>;
  listByLayout(layoutId: LayoutId): Promise<LayoutNodeRecord[]>;
  save(node: LayoutNodeRecord): Promise<LayoutNodeRecord>;
}

export interface LayoutSnapshotRepository {
  loadSnapshot(layoutId: LayoutId): Promise<LayoutRecordSnapshot | null>;
}
