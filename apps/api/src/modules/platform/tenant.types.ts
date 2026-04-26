import type {
  Tenant,
  TenantId,
  UserId,
} from "../../../../../packages/canonical-model/src/index";

export interface TenantBrandingConfig {
  logoUrl?: string;
  primaryColor?: string;
  accentColor?: string;
}

export interface TenantSettings {
  displayName: string;
  timeZone?: string;
  locale?: string;
  branding?: TenantBrandingConfig;
}

export interface TenantRecord extends Tenant {
  createdBy?: UserId;
  updatedBy?: UserId;
  createdAt: string;
  updatedAt: string;
  settings: TenantSettings;
}

export interface TenantSummary {
  id: TenantId;
  slug: string;
  name: string;
  isActive: boolean;
}
