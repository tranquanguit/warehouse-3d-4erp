import { WarehouseNodeType } from "../../canonical-model/src/index";

export const TEMPLATE_SCHEMA_VERSION = "1.0.0";

export type TemplateLifecycleStatus = "draft" | "published" | "archived";
export type RenderViewMode = "isometric";
export type TemplateNodeId = string;

export interface TemplateManifest {
  schemaVersion: string;
  templateKey: string;
  templateName: string;
  templateVersion: string;
  status: TemplateLifecycleStatus;
  createdAt: string;
  updatedAt: string;
  description?: string;
}

export interface TemplateNodeLayout {
  nodeId: TemplateNodeId;
  nodeType: WarehouseNodeType;
  code: string;
  name: string;
  parentNodeId?: TemplateNodeId;
  width: number;
  depth: number;
  height: number;
  x: number;
  y: number;
  z: number;
  rotationZ: number;
  sortOrder?: number;
}

export interface WarehouseLayoutTemplate {
  rootSiteCode: string;
  nodes: TemplateNodeLayout[];
}

export interface MappingRule {
  warehouseCode: string;
  binCodePattern?: string;
  targetNodeType: WarehouseNodeType.Bin;
  matchBy: "warehouse-bin-code";
  strict: boolean;
}

export interface MappingRulesTemplate {
  rules: MappingRule[];
}

export interface RenderStatusColorRule {
  status:
    | "empty"
    | "occupied"
    | "overload"
    | "unmapped"
    | "blocked"
    | "mismatch";
  color: string;
}

export interface RenderSettingsTemplate {
  viewMode: RenderViewMode;
  showLabels: boolean;
  showGrid: boolean;
  defaultZoom: number;
  colorRules: RenderStatusColorRule[];
}

export interface CapacityRule {
  nodeCode: string;
  maxUnits: number;
  warningUnits?: number;
}

export interface CapacityRulesTemplate {
  rules: CapacityRule[];
}

export interface WarehouseTemplatePackage {
  manifest: TemplateManifest;
  warehouseLayout: WarehouseLayoutTemplate;
  mappingRules: MappingRulesTemplate;
  renderSettings: RenderSettingsTemplate;
  capacityRules: CapacityRulesTemplate;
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

function isWarehouseNodeType(value: unknown): value is WarehouseNodeType {
  return Object.values(WarehouseNodeType).includes(value as WarehouseNodeType);
}

function isTemplateLifecycleStatus(
  value: unknown,
): value is TemplateLifecycleStatus {
  return value === "draft" || value === "published" || value === "archived";
}

function isRenderStatusColorRule(value: unknown): value is RenderStatusColorRule {
  if (!isRecord(value)) {
    return false;
  }

  const allowedStatuses = [
    "empty",
    "occupied",
    "overload",
    "unmapped",
    "blocked",
    "mismatch",
  ];

  return (
    allowedStatuses.includes(value.status as string) &&
    isNonEmptyString(value.color)
  );
}

export function isTemplateManifest(value: unknown): value is TemplateManifest {
  if (!isRecord(value)) {
    return false;
  }

  return (
    isNonEmptyString(value.schemaVersion) &&
    isNonEmptyString(value.templateKey) &&
    isNonEmptyString(value.templateName) &&
    isNonEmptyString(value.templateVersion) &&
    isTemplateLifecycleStatus(value.status) &&
    isNonEmptyString(value.createdAt) &&
    isNonEmptyString(value.updatedAt) &&
    (value.description === undefined || typeof value.description === "string")
  );
}

export function isTemplateNodeLayout(value: unknown): value is TemplateNodeLayout {
  if (!isRecord(value)) {
    return false;
  }

  return (
    isNonEmptyString(value.nodeId) &&
    isWarehouseNodeType(value.nodeType) &&
    isNonEmptyString(value.code) &&
    isNonEmptyString(value.name) &&
    (value.parentNodeId === undefined || isNonEmptyString(value.parentNodeId)) &&
    isFiniteNumber(value.width) &&
    isFiniteNumber(value.depth) &&
    isFiniteNumber(value.height) &&
    isFiniteNumber(value.x) &&
    isFiniteNumber(value.y) &&
    isFiniteNumber(value.z) &&
    isFiniteNumber(value.rotationZ) &&
    (value.sortOrder === undefined || isFiniteNumber(value.sortOrder))
  );
}

export function isWarehouseLayoutTemplate(
  value: unknown,
): value is WarehouseLayoutTemplate {
  if (!isRecord(value)) {
    return false;
  }

  return (
    isNonEmptyString(value.rootSiteCode) &&
    Array.isArray(value.nodes) &&
    value.nodes.every(isTemplateNodeLayout)
  );
}

export function isMappingRule(value: unknown): value is MappingRule {
  if (!isRecord(value)) {
    return false;
  }

  return (
    isNonEmptyString(value.warehouseCode) &&
    (value.binCodePattern === undefined || isNonEmptyString(value.binCodePattern)) &&
    value.targetNodeType === WarehouseNodeType.Bin &&
    value.matchBy === "warehouse-bin-code" &&
    typeof value.strict === "boolean"
  );
}

export function isMappingRulesTemplate(
  value: unknown,
): value is MappingRulesTemplate {
  return isRecord(value) && Array.isArray(value.rules) && value.rules.every(isMappingRule);
}

export function isRenderSettingsTemplate(
  value: unknown,
): value is RenderSettingsTemplate {
  if (!isRecord(value)) {
    return false;
  }

  return (
    value.viewMode === "isometric" &&
    typeof value.showLabels === "boolean" &&
    typeof value.showGrid === "boolean" &&
    isFiniteNumber(value.defaultZoom) &&
    Array.isArray(value.colorRules) &&
    value.colorRules.every(isRenderStatusColorRule)
  );
}

export function isCapacityRule(value: unknown): value is CapacityRule {
  if (!isRecord(value)) {
    return false;
  }

  return (
    isNonEmptyString(value.nodeCode) &&
    isFiniteNumber(value.maxUnits) &&
    (value.warningUnits === undefined || isFiniteNumber(value.warningUnits))
  );
}

export function isCapacityRulesTemplate(
  value: unknown,
): value is CapacityRulesTemplate {
  return isRecord(value) && Array.isArray(value.rules) && value.rules.every(isCapacityRule);
}

export function isWarehouseTemplatePackage(
  value: unknown,
): value is WarehouseTemplatePackage {
  if (!isRecord(value)) {
    return false;
  }

  return (
    isTemplateManifest(value.manifest) &&
    isWarehouseLayoutTemplate(value.warehouseLayout) &&
    isMappingRulesTemplate(value.mappingRules) &&
    isRenderSettingsTemplate(value.renderSettings) &&
    isCapacityRulesTemplate(value.capacityRules)
  );
}
