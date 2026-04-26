import type {
  TemplateLifecycleStatus,
  WarehouseTemplatePackage,
} from "../../../../../packages/template-schema/src/index";
import {
  TEMPLATE_SCHEMA_VERSION,
  isWarehouseTemplatePackage,
} from "../../../../../packages/template-schema/src/index";
import type {
  PublishTemplateVersionInput,
  RollbackTemplateVersionInput,
  TemplateRecord,
  TemplateVersionRecord,
} from "./template.types";

export function canTransitionTemplateVersionStatus(
  currentStatus: TemplateLifecycleStatus,
  nextStatus: TemplateLifecycleStatus,
): boolean {
  if (currentStatus === nextStatus) {
    return true;
  }

  if (currentStatus === "draft" && nextStatus === "published") {
    return true;
  }

  if (currentStatus === "draft" && nextStatus === "archived") {
    return true;
  }

  if (currentStatus === "published" && nextStatus === "archived") {
    return true;
  }

  return false;
}

export function validateTemplatePackage(
  templatePackage: WarehouseTemplatePackage,
): string[] {
  const errors: string[] = [];

  if (!isWarehouseTemplatePackage(templatePackage)) {
    errors.push("Template package does not match the canonical schema.");
    return errors;
  }

  if (templatePackage.manifest.schemaVersion !== TEMPLATE_SCHEMA_VERSION) {
    errors.push(
      `Unsupported template schema version '${templatePackage.manifest.schemaVersion}'. Expected '${TEMPLATE_SCHEMA_VERSION}'.`,
    );
  }

  if (
    templatePackage.manifest.templateKey.trim().length === 0 ||
    templatePackage.manifest.templateName.trim().length === 0
  ) {
    errors.push("Template manifest requires a non-empty key and name.");
  }

  return errors;
}

export function publishTemplateVersion(
  input: PublishTemplateVersionInput,
): {
  template: TemplateRecord;
  version: TemplateVersionRecord;
} {
  const packageErrors = validateTemplatePackage(input.version.package);
  if (packageErrors.length > 0) {
    throw new Error(packageErrors.join(" "));
  }

  if (!canTransitionTemplateVersionStatus(input.version.status, "published")) {
    throw new Error(
      `Template version status '${input.version.status}' cannot transition to 'published'.`,
    );
  }

  return {
    template: {
      ...input.template,
      activeVersionId: input.version.id,
      updatedAt: input.publishedAt,
    },
    version: {
      ...input.version,
      status: "published",
      publishedAt: input.publishedAt,
      archivedAt: undefined,
    },
  };
}

export function rollbackTemplateVersion(
  input: RollbackTemplateVersionInput,
): TemplateRecord {
  if (input.targetVersion.status !== "published" && input.targetVersion.status !== "archived") {
    throw new Error(
      `Template version status '${input.targetVersion.status}' cannot be used as a rollback target.`,
    );
  }

  return {
    ...input.template,
    activeVersionId: input.targetVersion.id,
    updatedAt: input.rolledBackAt,
  };
}

export function archiveTemplateVersion(
  version: TemplateVersionRecord,
  archivedAt: string,
): TemplateVersionRecord {
  if (!canTransitionTemplateVersionStatus(version.status, "archived")) {
    throw new Error(
      `Template version status '${version.status}' cannot transition to 'archived'.`,
    );
  }

  return {
    ...version,
    status: "archived",
    archivedAt,
  };
}
