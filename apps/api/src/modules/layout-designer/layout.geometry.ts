import type {
  Dimensions3D,
  Position3D,
  Rotation3D,
} from "../../../../../packages/canonical-model/src/index";
import type {
  LayoutNodeGeometry,
  LayoutNodeRecord,
  LayoutSceneBounds,
  LayoutTransform,
} from "./layout.types";

export function createLayoutTransform(
  position: Position3D,
  rotation?: Partial<Rotation3D>,
): LayoutTransform {
  return {
    position,
    rotation: {
      x: rotation?.x ?? 0,
      y: rotation?.y ?? 0,
      z: rotation?.z ?? 0,
    },
  };
}

export function createLayoutGeometry(
  dimensions: Dimensions3D,
  transform: LayoutTransform,
): LayoutNodeGeometry {
  return {
    dimensions,
    transform,
  };
}

export function getLayoutNodeFootprint(node: LayoutNodeRecord): {
  x: number;
  y: number;
  width: number;
  depth: number;
} {
  return {
    x: node.geometry.transform.position.x,
    y: node.geometry.transform.position.y,
    width: node.geometry.dimensions.width,
    depth: node.geometry.dimensions.depth,
  };
}

export function computeLayoutSceneBounds(
  nodes: LayoutNodeRecord[],
): LayoutSceneBounds {
  if (nodes.length === 0) {
    return {
      minX: 0,
      minY: 0,
      minZ: 0,
      maxX: 0,
      maxY: 0,
      maxZ: 0,
    };
  }

  let minX = Number.POSITIVE_INFINITY;
  let minY = Number.POSITIVE_INFINITY;
  let minZ = Number.POSITIVE_INFINITY;
  let maxX = Number.NEGATIVE_INFINITY;
  let maxY = Number.NEGATIVE_INFINITY;
  let maxZ = Number.NEGATIVE_INFINITY;

  for (const node of nodes) {
    const { x, y, z } = node.geometry.transform.position;
    const { width, depth, height } = node.geometry.dimensions;

    minX = Math.min(minX, x);
    minY = Math.min(minY, y);
    minZ = Math.min(minZ, z);
    maxX = Math.max(maxX, x + width);
    maxY = Math.max(maxY, y + depth);
    maxZ = Math.max(maxZ, z + height);
  }

  return {
    minX,
    minY,
    minZ,
    maxX,
    maxY,
    maxZ,
  };
}

export function translateLayoutNode(
  node: LayoutNodeRecord,
  position: Position3D,
): LayoutNodeRecord {
  return {
    ...node,
    geometry: {
      ...node.geometry,
      transform: {
        ...node.geometry.transform,
        position,
      },
    },
  };
}

export function rotateLayoutNode(
  node: LayoutNodeRecord,
  rotation: Partial<Rotation3D>,
): LayoutNodeRecord {
  return {
    ...node,
    geometry: {
      ...node.geometry,
      transform: {
        ...node.geometry.transform,
        rotation: {
          ...node.geometry.transform.rotation,
          ...rotation,
        },
      },
    },
  };
}

export function resizeLayoutNode(
  node: LayoutNodeRecord,
  dimensions: Dimensions3D,
): LayoutNodeRecord {
  return {
    ...node,
    geometry: {
      ...node.geometry,
      dimensions,
    },
  };
}
