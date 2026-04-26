import { WarehouseNodeType } from "../../../../../packages/canonical-model/src/index";
import type {
  CanonicalBin,
  CanonicalLevel,
  CanonicalRack,
  CanonicalSite,
  CanonicalWarehouse,
  CanonicalWarehouseNode,
  CanonicalWarehousePath,
  CanonicalWarehouseNodeType,
  CanonicalZone,
} from "./warehouse-hierarchy.types";
import {
  getExpectedParentType,
  isRootWarehouseNodeType,
  isValidParentChildPair,
} from "./warehouse-hierarchy.rules";

export interface HierarchyValidationResult {
  valid: boolean;
  errors: string[];
}

export function buildWarehousePath(
  node: CanonicalWarehouseNode,
): CanonicalWarehousePath {
  const path: CanonicalWarehousePath = {
    siteId: node.path.siteId,
  };

  if (node.nodeType === WarehouseNodeType.Site) {
    return path;
  }

  if (node.path.warehouseId) {
    path.warehouseId = node.path.warehouseId;
  }

  if (node.path.zoneId) {
    path.zoneId = node.path.zoneId;
  }

  if (node.path.rackId) {
    path.rackId = node.path.rackId;
  }

  if (node.path.levelId) {
    path.levelId = node.path.levelId;
  }

  if (node.path.binId) {
    path.binId = node.path.binId;
  }

  return path;
}

export function validateWarehousePath(
  nodeType: CanonicalWarehouseNodeType,
  path: CanonicalWarehousePath,
): HierarchyValidationResult {
  const errors: string[] = [];

  if (!path.siteId) {
    errors.push("siteId is required for all warehouse hierarchy nodes.");
  }

  if (
    nodeType !== WarehouseNodeType.Site &&
    !path.warehouseId
  ) {
    errors.push("warehouseId is required for nodes below site.");
  }

  if (
    (nodeType === WarehouseNodeType.Rack ||
      nodeType === WarehouseNodeType.Level ||
      nodeType === WarehouseNodeType.Bin) &&
    !path.zoneId
  ) {
    errors.push("zoneId is required for rack, level, and bin nodes.");
  }

  if (
    (nodeType === WarehouseNodeType.Level ||
      nodeType === WarehouseNodeType.Bin) &&
    !path.rackId
  ) {
    errors.push("rackId is required for level and bin nodes.");
  }

  if (nodeType === WarehouseNodeType.Bin && !path.levelId) {
    errors.push("levelId is required for bin nodes.");
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

export function validateParentAssignment(
  nodeType: CanonicalWarehouseNodeType,
  parentType?: CanonicalWarehouseNodeType,
): HierarchyValidationResult {
  const errors: string[] = [];
  const expectedParentType = getExpectedParentType(nodeType);

  if (isRootWarehouseNodeType(nodeType)) {
    if (parentType !== undefined) {
      errors.push(`Root node type '${nodeType}' must not have a parent.`);
    }
  } else if (!parentType) {
    errors.push(
      `Node type '${nodeType}' requires parent type '${expectedParentType}'.`,
    );
  } else if (!isValidParentChildPair(parentType, nodeType)) {
    errors.push(
      `Invalid parent '${parentType}' for child '${nodeType}'. Expected '${expectedParentType}'.`,
    );
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

export function validateWarehouseNode(
  node: CanonicalWarehouseNode,
  parentNode?: CanonicalWarehouseNode,
): HierarchyValidationResult {
  const errors: string[] = [];

  const parentValidation = validateParentAssignment(
    node.nodeType,
    parentNode?.nodeType,
  );
  errors.push(...parentValidation.errors);

  const pathValidation = validateWarehousePath(node.nodeType, node.path);
  errors.push(...pathValidation.errors);

  if (parentNode && node.parentId !== parentNode.id) {
    errors.push(
      `Node '${node.id}' parentId '${node.parentId}' does not match provided parent '${parentNode.id}'.`,
    );
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

export function isSiteNode(node: CanonicalWarehouseNode): node is CanonicalSite {
  return node.nodeType === WarehouseNodeType.Site;
}

export function isWarehouseNode(
  node: CanonicalWarehouseNode,
): node is CanonicalWarehouse {
  return node.nodeType === WarehouseNodeType.Warehouse;
}

export function isZoneNode(node: CanonicalWarehouseNode): node is CanonicalZone {
  return node.nodeType === WarehouseNodeType.Zone;
}

export function isRackNode(node: CanonicalWarehouseNode): node is CanonicalRack {
  return node.nodeType === WarehouseNodeType.Rack;
}

export function isLevelNode(
  node: CanonicalWarehouseNode,
): node is CanonicalLevel {
  return node.nodeType === WarehouseNodeType.Level;
}

export function isBinNode(node: CanonicalWarehouseNode): node is CanonicalBin {
  return node.nodeType === WarehouseNodeType.Bin;
}
