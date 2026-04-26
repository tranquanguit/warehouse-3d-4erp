import type {
  Bin,
  Level,
  Rack,
  Site,
  Warehouse,
  WarehouseDisplayLabels,
  WarehouseHierarchyNode,
  WarehouseHierarchyPath,
  WarehouseNodeType,
  Zone,
} from "../../../../../packages/canonical-model/src/index";
import {
  DEFAULT_WAREHOUSE_DISPLAY_LABELS,
} from "../../../../../packages/canonical-model/src/index";

export type CanonicalSite = Site;
export type CanonicalWarehouse = Warehouse;
export type CanonicalZone = Zone;
export type CanonicalRack = Rack;
export type CanonicalLevel = Level;
export type CanonicalBin = Bin;
export type CanonicalWarehouseNode = WarehouseHierarchyNode;
export type CanonicalWarehouseNodeType = WarehouseNodeType;
export type CanonicalWarehousePath = WarehouseHierarchyPath;

export interface WarehouseHierarchyDefinition {
  nodeTypes: WarehouseNodeType[];
  displayLabels: WarehouseDisplayLabels;
}

export const CANONICAL_WAREHOUSE_HIERARCHY: WarehouseHierarchyDefinition = {
  nodeTypes: [
    "site",
    "warehouse",
    "zone",
    "rack",
    "level",
    "bin",
  ] as WarehouseNodeType[],
  displayLabels: DEFAULT_WAREHOUSE_DISPLAY_LABELS,
};
