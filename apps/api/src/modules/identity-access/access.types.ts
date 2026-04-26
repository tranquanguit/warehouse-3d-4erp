import type {
  TenantId,
  UserId,
} from "../../../../../packages/canonical-model/src/index";

export enum RoleKey {
  PlatformAdmin = "platform-admin",
  TenantAdmin = "tenant-admin",
  Designer = "designer",
  Viewer = "viewer",
  Operator = "operator",
}

export interface UserProfile {
  firstName?: string;
  lastName?: string;
  displayName?: string;
}

export interface UserRecord {
  id: UserId;
  email: string;
  isActive: boolean;
  profile: UserProfile;
  createdAt: string;
  updatedAt: string;
}

export interface RoleDefinition {
  key: RoleKey;
  name: string;
  description: string;
  tenantScoped: boolean;
}

export interface MembershipRecord {
  tenantId: TenantId;
  userId: UserId;
  roles: RoleKey[];
  isActive: boolean;
  invitedAt?: string;
  joinedAt?: string;
}

export interface AuthenticatedActor {
  userId: UserId;
  tenantId?: TenantId;
  roles: RoleKey[];
}

export const DEFAULT_ROLE_DEFINITIONS: RoleDefinition[] = [
  {
    key: RoleKey.PlatformAdmin,
    name: "Platform Admin",
    description: "Manages platform-level tenant and system configuration.",
    tenantScoped: false,
  },
  {
    key: RoleKey.TenantAdmin,
    name: "Tenant Admin",
    description: "Manages tenant users, branding, and tenant-level settings.",
    tenantScoped: true,
  },
  {
    key: RoleKey.Designer,
    name: "Designer",
    description: "Designs layouts, templates, and warehouse visual structures.",
    tenantScoped: true,
  },
  {
    key: RoleKey.Viewer,
    name: "Viewer",
    description: "Views dashboards, inventory scenes, and drill-down details.",
    tenantScoped: true,
  },
  {
    key: RoleKey.Operator,
    name: "Operator",
    description: "Handles imports, operational checks, and exception review.",
    tenantScoped: true,
  },
];
