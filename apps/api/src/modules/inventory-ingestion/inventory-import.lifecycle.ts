import {
  isImportBatchMetadata,
  isInventoryImportRow,
  isLayoutImportRow,
} from "../../../../../packages/import-schemas/src/index";
import type {
  ImportBatchStatus,
  ImportRowStatus,
  InventoryImportBatchRecord,
  InventoryImportRowRecord,
} from "./inventory-import.types";

export function canTransitionImportBatchStatus(
  currentStatus: ImportBatchStatus,
  nextStatus: ImportBatchStatus,
): boolean {
  if (currentStatus === nextStatus) {
    return true;
  }

  if (currentStatus === "pending" && nextStatus === "processing") {
    return true;
  }

  if (currentStatus === "processing" && nextStatus === "completed") {
    return true;
  }

  if (
    (currentStatus === "pending" || currentStatus === "processing") &&
    nextStatus === "failed"
  ) {
    return true;
  }

  return false;
}

export function validateImportBatchRecord(
  batch: InventoryImportBatchRecord,
): string[] {
  const errors: string[] = [];

  if (!isImportBatchMetadata(batch.metadata)) {
    errors.push("Import batch metadata does not match the canonical schema.");
  }

  if (batch.totalRows < 0 || batch.validRows < 0 || batch.rejectedRows < 0) {
    errors.push("Import batch row counts must be zero or greater.");
  }

  if (batch.validRows + batch.rejectedRows > batch.totalRows) {
    errors.push("Import batch valid and rejected row counts exceed total rows.");
  }

  return errors;
}

export function validateImportRowRecord(
  row: InventoryImportRowRecord,
): string[] {
  const errors: string[] = [];

  if (row.rowNumber < 1) {
    errors.push("Import row number must be greater than zero.");
  }

  if (!row.inventoryRow && !row.layoutRow) {
    errors.push("Import row must contain either an inventory row or a layout row.");
  }

  if (row.inventoryRow && !isInventoryImportRow(row.inventoryRow)) {
    errors.push("Inventory import row does not match the canonical schema.");
  }

  if (row.layoutRow && !isLayoutImportRow(row.layoutRow)) {
    errors.push("Layout import row does not match the canonical schema.");
  }

  return errors;
}

export function markImportBatchProcessing(
  batch: InventoryImportBatchRecord,
  startedAt: string,
): InventoryImportBatchRecord {
  if (!canTransitionImportBatchStatus(batch.status, "processing")) {
    throw new Error(
      `Import batch status '${batch.status}' cannot transition to 'processing'.`,
    );
  }

  return {
    ...batch,
    status: "processing",
    startedAt,
    errorMessage: undefined,
  };
}

export function markImportBatchCompleted(
  batch: InventoryImportBatchRecord,
  completedAt: string,
): InventoryImportBatchRecord {
  if (!canTransitionImportBatchStatus(batch.status, "completed")) {
    throw new Error(
      `Import batch status '${batch.status}' cannot transition to 'completed'.`,
    );
  }

  return {
    ...batch,
    status: "completed",
    completedAt,
    errorMessage: undefined,
  };
}

export function markImportBatchFailed(
  batch: InventoryImportBatchRecord,
  errorMessage: string,
): InventoryImportBatchRecord {
  if (!canTransitionImportBatchStatus(batch.status, "failed")) {
    throw new Error(
      `Import batch status '${batch.status}' cannot transition to 'failed'.`,
    );
  }

  return {
    ...batch,
    status: "failed",
    errorMessage,
  };
}

export function deriveImportRowStatus(
  validationErrors: string[],
): ImportRowStatus {
  return validationErrors.length === 0 ? "validated" : "rejected";
}
