import { WarehouseNodeType } from "../../canonical-model/src/index";

export type ViewerStatus =
  | "empty"
  | "occupied"
  | "overload"
  | "unmapped"
  | "blocked"
  | "mismatch";

export type DrillDownLevel =
  | "warehouse"
  | "zone"
  | "rack"
  | "bin"
  | "inventory-item";

export interface SceneCameraState {
  zoom: number;
  panX: number;
  panY: number;
}

export interface SceneBounds {
  width: number;
  depth: number;
  height: number;
}

export interface SceneLabel {
  text: string;
  visible: boolean;
}

export interface InventoryRecordSummary {
  sku: string;
  quantity: number;
  blockedQuantity: number;
  reservedQuantity: number;
}

export interface SceneNodeProjection {
  id: string;
  nodeType: WarehouseNodeType;
  code: string;
  name: string;
  parentId?: string;
  x: number;
  y: number;
  z: number;
  width: number;
  depth: number;
  height: number;
  rotationZ: number;
  status: ViewerStatus;
  occupancyUnits: number;
  capacityUnits?: number;
  occupancyRate?: number;
  inventoryRecordCount: number;
  label: SceneLabel;
  isSelectable: boolean;
}

export interface SceneProjection {
  warehouseId: string;
  templateVersion: string;
  generatedAt: string;
  bounds: SceneBounds;
  camera: SceneCameraState;
  nodes: SceneNodeProjection[];
}

export interface OccupancySummary {
  totalBins: number;
  emptyBins: number;
  occupiedBins: number;
  overloadBins: number;
  blockedBins: number;
  unmappedBins: number;
  mismatchBins: number;
}

export interface DrillDownSummary {
  level: DrillDownLevel;
  nodeId: string;
  childCount: number;
  occupancy: OccupancySummary;
}

export interface BinProjectionDetail {
  binId: string;
  binCode: string;
  warehouseCode: string;
  status: ViewerStatus;
  capacityUnits?: number;
  occupancyUnits: number;
  occupancyRate?: number;
  blocked: boolean;
  records: InventoryRecordSummary[];
  lastSnapshotAt?: string;
}

export interface DashboardKpiSummary {
  warehouseId: string;
  generatedAt: string;
  occupancyRate: number;
  totalBins: number;
  emptyBins: number;
  occupiedBins: number;
  overloadBins: number;
  blockedBins: number;
  unmappedBins: number;
  mismatchBins: number;
}

export interface DashboardStatusBreakdownItem {
  status: ViewerStatus;
  count: number;
}

export interface DashboardZoneSummary {
  zoneId: string;
  zoneCode: string;
  occupancyRate: number;
  totalBins: number;
  issueCount: number;
}

export interface DashboardProjection {
  kpi: DashboardKpiSummary;
  statusBreakdown: DashboardStatusBreakdownItem[];
  zoneSummaries: DashboardZoneSummary[];
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

function isFiniteNumber(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value);
}

function isViewerStatus(value: unknown): value is ViewerStatus {
  return (
    value === "empty" ||
    value === "occupied" ||
    value === "overload" ||
    value === "unmapped" ||
    value === "blocked" ||
    value === "mismatch"
  );
}

function isDrillDownLevel(value: unknown): value is DrillDownLevel {
  return (
    value === "warehouse" ||
    value === "zone" ||
    value === "rack" ||
    value === "bin" ||
    value === "inventory-item"
  );
}

function isWarehouseNodeType(value: unknown): value is WarehouseNodeType {
  return Object.values(WarehouseNodeType).includes(value as WarehouseNodeType);
}

export function isSceneCameraState(value: unknown): value is SceneCameraState {
  return (
    isRecord(value) &&
    isFiniteNumber(value.zoom) &&
    isFiniteNumber(value.panX) &&
    isFiniteNumber(value.panY)
  );
}

export function isSceneBounds(value: unknown): value is SceneBounds {
  return (
    isRecord(value) &&
    isFiniteNumber(value.width) &&
    isFiniteNumber(value.depth) &&
    isFiniteNumber(value.height)
  );
}

export function isSceneLabel(value: unknown): value is SceneLabel {
  return (
    isRecord(value) &&
    isNonEmptyString(value.text) &&
    typeof value.visible === "boolean"
  );
}

export function isInventoryRecordSummary(
  value: unknown,
): value is InventoryRecordSummary {
  return (
    isRecord(value) &&
    isNonEmptyString(value.sku) &&
    isFiniteNumber(value.quantity) &&
    isFiniteNumber(value.blockedQuantity) &&
    isFiniteNumber(value.reservedQuantity)
  );
}

export function isSceneNodeProjection(
  value: unknown,
): value is SceneNodeProjection {
  if (!isRecord(value)) {
    return false;
  }

  return (
    isNonEmptyString(value.id) &&
    isWarehouseNodeType(value.nodeType) &&
    isNonEmptyString(value.code) &&
    isNonEmptyString(value.name) &&
    (value.parentId === undefined || isNonEmptyString(value.parentId)) &&
    isFiniteNumber(value.x) &&
    isFiniteNumber(value.y) &&
    isFiniteNumber(value.z) &&
    isFiniteNumber(value.width) &&
    isFiniteNumber(value.depth) &&
    isFiniteNumber(value.height) &&
    isFiniteNumber(value.rotationZ) &&
    isViewerStatus(value.status) &&
    isFiniteNumber(value.occupancyUnits) &&
    (value.capacityUnits === undefined || isFiniteNumber(value.capacityUnits)) &&
    (value.occupancyRate === undefined || isFiniteNumber(value.occupancyRate)) &&
    isFiniteNumber(value.inventoryRecordCount) &&
    isSceneLabel(value.label) &&
    typeof value.isSelectable === "boolean"
  );
}

export function isSceneProjection(value: unknown): value is SceneProjection {
  if (!isRecord(value)) {
    return false;
  }

  return (
    isNonEmptyString(value.warehouseId) &&
    isNonEmptyString(value.templateVersion) &&
    isNonEmptyString(value.generatedAt) &&
    isSceneBounds(value.bounds) &&
    isSceneCameraState(value.camera) &&
    Array.isArray(value.nodes) &&
    value.nodes.every(isSceneNodeProjection)
  );
}

export function isOccupancySummary(value: unknown): value is OccupancySummary {
  return (
    isRecord(value) &&
    isFiniteNumber(value.totalBins) &&
    isFiniteNumber(value.emptyBins) &&
    isFiniteNumber(value.occupiedBins) &&
    isFiniteNumber(value.overloadBins) &&
    isFiniteNumber(value.blockedBins) &&
    isFiniteNumber(value.unmappedBins) &&
    isFiniteNumber(value.mismatchBins)
  );
}

export function isDrillDownSummary(value: unknown): value is DrillDownSummary {
  return (
    isRecord(value) &&
    isDrillDownLevel(value.level) &&
    isNonEmptyString(value.nodeId) &&
    isFiniteNumber(value.childCount) &&
    isOccupancySummary(value.occupancy)
  );
}

export function isBinProjectionDetail(
  value: unknown,
): value is BinProjectionDetail {
  if (!isRecord(value)) {
    return false;
  }

  return (
    isNonEmptyString(value.binId) &&
    isNonEmptyString(value.binCode) &&
    isNonEmptyString(value.warehouseCode) &&
    isViewerStatus(value.status) &&
    (value.capacityUnits === undefined || isFiniteNumber(value.capacityUnits)) &&
    isFiniteNumber(value.occupancyUnits) &&
    (value.occupancyRate === undefined || isFiniteNumber(value.occupancyRate)) &&
    typeof value.blocked === "boolean" &&
    Array.isArray(value.records) &&
    value.records.every(isInventoryRecordSummary) &&
    (value.lastSnapshotAt === undefined || isNonEmptyString(value.lastSnapshotAt))
  );
}

export function isDashboardKpiSummary(
  value: unknown,
): value is DashboardKpiSummary {
  return (
    isRecord(value) &&
    isNonEmptyString(value.warehouseId) &&
    isNonEmptyString(value.generatedAt) &&
    isFiniteNumber(value.occupancyRate) &&
    isFiniteNumber(value.totalBins) &&
    isFiniteNumber(value.emptyBins) &&
    isFiniteNumber(value.occupiedBins) &&
    isFiniteNumber(value.overloadBins) &&
    isFiniteNumber(value.blockedBins) &&
    isFiniteNumber(value.unmappedBins) &&
    isFiniteNumber(value.mismatchBins)
  );
}

export function isDashboardStatusBreakdownItem(
  value: unknown,
): value is DashboardStatusBreakdownItem {
  return (
    isRecord(value) &&
    isViewerStatus(value.status) &&
    isFiniteNumber(value.count)
  );
}

export function isDashboardZoneSummary(
  value: unknown,
): value is DashboardZoneSummary {
  return (
    isRecord(value) &&
    isNonEmptyString(value.zoneId) &&
    isNonEmptyString(value.zoneCode) &&
    isFiniteNumber(value.occupancyRate) &&
    isFiniteNumber(value.totalBins) &&
    isFiniteNumber(value.issueCount)
  );
}

export function isDashboardProjection(
  value: unknown,
): value is DashboardProjection {
  if (!isRecord(value)) {
    return false;
  }

  return (
    isDashboardKpiSummary(value.kpi) &&
    Array.isArray(value.statusBreakdown) &&
    value.statusBreakdown.every(isDashboardStatusBreakdownItem) &&
    Array.isArray(value.zoneSummaries) &&
    value.zoneSummaries.every(isDashboardZoneSummary)
  );
}
