export type TenantId = string;
export type UserId = string;
export type SiteId = string;
export type WarehouseId = string;
export type ZoneId = string;
export type RackId = string;
export type LevelId = string;
export type BinId = string;

export enum WarehouseNodeType {
  Site = "site",
  Warehouse = "warehouse",
  Zone = "zone",
  Rack = "rack",
  Level = "level",
  Bin = "bin",
}

export interface TenantScoped {
  tenantId: TenantId;
}

export interface NamedEntity {
  code: string;
  name: string;
  description?: string;
}

export interface Tenant extends NamedEntity {
  id: TenantId;
  slug: string;
  isActive: boolean;
}

export interface WarehouseDisplayLabels {
  site: string;
  warehouse: string;
  zone: string;
  rack: string;
  level: string;
  bin: string;
}

export interface Dimensions3D {
  width: number;
  depth: number;
  height: number;
}

export interface Position3D {
  x: number;
  y: number;
  z: number;
}

export interface Rotation3D {
  x: number;
  y: number;
  z: number;
}

export interface WarehouseHierarchyPath {
  siteId: SiteId;
  warehouseId?: WarehouseId;
  zoneId?: ZoneId;
  rackId?: RackId;
  levelId?: LevelId;
  binId?: BinId;
}

export interface WarehouseNodeBase extends TenantScoped, NamedEntity {
  id: string;
  nodeType: WarehouseNodeType;
  parentId?: string;
  path: WarehouseHierarchyPath;
  sortOrder?: number;
}

export interface Site extends WarehouseNodeBase {
  id: SiteId;
  nodeType: WarehouseNodeType.Site;
}

export interface Warehouse extends WarehouseNodeBase {
  id: WarehouseId;
  nodeType: WarehouseNodeType.Warehouse;
  parentId: SiteId;
}

export interface Zone extends WarehouseNodeBase {
  id: ZoneId;
  nodeType: WarehouseNodeType.Zone;
  parentId: WarehouseId;
}

export interface Rack extends WarehouseNodeBase {
  id: RackId;
  nodeType: WarehouseNodeType.Rack;
  parentId: ZoneId;
}

export interface Level extends WarehouseNodeBase {
  id: LevelId;
  nodeType: WarehouseNodeType.Level;
  parentId: RackId;
}

export interface Bin extends WarehouseNodeBase {
  id: BinId;
  nodeType: WarehouseNodeType.Bin;
  parentId: LevelId;
  capacityUnits?: number;
  isBlocked?: boolean;
}

export type WarehouseHierarchyNode =
  | Site
  | Warehouse
  | Zone
  | Rack
  | Level
  | Bin;

export const DEFAULT_WAREHOUSE_DISPLAY_LABELS: WarehouseDisplayLabels = {
  site: "Site",
  warehouse: "Warehouse",
  zone: "Zone",
  rack: "Rack",
  level: "Level",
  bin: "Bin",
};
