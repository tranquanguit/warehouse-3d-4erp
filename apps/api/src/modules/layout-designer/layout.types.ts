import type {
  Dimensions3D,
  Position3D,
  Rotation3D,
  TenantId,
  UserId,
  WarehouseNodeType,
} from "../../../../../packages/canonical-model/src/index";

export type LayoutId = string;
export type LayoutNodeId = string;
export type LayoutStyleToken =
  | "default"
  | "site"
  | "warehouse"
  | "zone"
  | "rack"
  | "level"
  | "bin"
  | "blocked"
  | "highlighted";

export interface LayoutTransform {
  position: Position3D;
  rotation: Rotation3D;
}

export interface LayoutNodeGeometry {
  dimensions: Dimensions3D;
  transform: LayoutTransform;
}

export interface LayoutNodeStyle {
  styleToken: LayoutStyleToken;
  colorOverride?: string;
  opacity?: number;
  labelVisible?: boolean;
}

export interface LayoutNodeRecord {
  id: LayoutNodeId;
  layoutId: LayoutId;
  tenantId: TenantId;
  warehouseNodeId?: string;
  nodeType: WarehouseNodeType;
  code: string;
  name: string;
  parentNodeId?: LayoutNodeId;
  sortOrder?: number;
  geometry: LayoutNodeGeometry;
  style: LayoutNodeStyle;
}

export interface WarehouseLayoutRecord {
  id: LayoutId;
  tenantId: TenantId;
  warehouseId: string;
  templateVersionId?: string;
  name: string;
  description?: string;
  createdBy?: UserId;
  updatedBy?: UserId;
  createdAt: string;
  updatedAt: string;
}

export interface LayoutSceneBounds {
  minX: number;
  minY: number;
  minZ: number;
  maxX: number;
  maxY: number;
  maxZ: number;
}

export interface LayoutRecordSnapshot {
  layout: WarehouseLayoutRecord;
  nodes: LayoutNodeRecord[];
}
