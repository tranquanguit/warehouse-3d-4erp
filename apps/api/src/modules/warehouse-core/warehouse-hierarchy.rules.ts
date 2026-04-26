import { WarehouseNodeType } from "../../../../../packages/canonical-model/src/index";
import type {
  CanonicalWarehouseNode,
  CanonicalWarehouseNodeType,
} from "./warehouse-hierarchy.types";

export const WAREHOUSE_HIERARCHY_ORDER: CanonicalWarehouseNodeType[] = [
  WarehouseNodeType.Site,
  WarehouseNodeType.Warehouse,
  WarehouseNodeType.Zone,
  WarehouseNodeType.Rack,
  WarehouseNodeType.Level,
  WarehouseNodeType.Bin,
];

export const WAREHOUSE_PARENT_RULES: Record<
  CanonicalWarehouseNodeType,
  CanonicalWarehouseNodeType | null
> = {
  [WarehouseNodeType.Site]: null,
  [WarehouseNodeType.Warehouse]: WarehouseNodeType.Site,
  [WarehouseNodeType.Zone]: WarehouseNodeType.Warehouse,
  [WarehouseNodeType.Rack]: WarehouseNodeType.Zone,
  [WarehouseNodeType.Level]: WarehouseNodeType.Rack,
  [WarehouseNodeType.Bin]: WarehouseNodeType.Level,
};

export function getExpectedParentType(
  nodeType: CanonicalWarehouseNodeType,
): CanonicalWarehouseNodeType | null {
  return WAREHOUSE_PARENT_RULES[nodeType];
}

export function isRootWarehouseNodeType(
  nodeType: CanonicalWarehouseNodeType,
): boolean {
  return getExpectedParentType(nodeType) === null;
}

export function isValidParentChildPair(
  parentType: CanonicalWarehouseNodeType,
  childType: CanonicalWarehouseNodeType,
): boolean {
  return getExpectedParentType(childType) === parentType;
}

export function getHierarchyDepth(
  nodeType: CanonicalWarehouseNodeType,
): number {
  return WAREHOUSE_HIERARCHY_ORDER.indexOf(nodeType);
}

export function compareHierarchyDepth(
  left: CanonicalWarehouseNodeType,
  right: CanonicalWarehouseNodeType,
): number {
  return getHierarchyDepth(left) - getHierarchyDepth(right);
}

export function sortWarehouseNodesByHierarchy(
  nodes: CanonicalWarehouseNode[],
): CanonicalWarehouseNode[] {
  return [...nodes].sort((left, right) => {
    const depthDelta = compareHierarchyDepth(left.nodeType, right.nodeType);
    if (depthDelta !== 0) {
      return depthDelta;
    }

    const sortOrderLeft = left.sortOrder ?? 0;
    const sortOrderRight = right.sortOrder ?? 0;
    if (sortOrderLeft !== sortOrderRight) {
      return sortOrderLeft - sortOrderRight;
    }

    return left.code.localeCompare(right.code);
  });
}
