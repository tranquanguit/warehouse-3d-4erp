export interface TenantAdminScreenModel {
  featureKey: "tenant-admin";
  title: "Tenant Administration";
  description: string;
}

export function createTenantAdminScreenModel(): TenantAdminScreenModel {
  return {
    featureKey: "tenant-admin",
    title: "Tenant Administration",
    description: "Placeholder entry for tenant settings, branding, and user access.",
  };
}
