import type {
  TenantId,
  UserId,
} from "../../../../../packages/canonical-model/src/index";
import type {
  MembershipRecord,
  RoleDefinition,
  RoleKey,
  UserRecord,
} from "./access.types";

export interface UserRepository {
  findById(userId: UserId): Promise<UserRecord | null>;
  findByEmail(email: string): Promise<UserRecord | null>;
  save(user: UserRecord): Promise<UserRecord>;
}

export interface MembershipRepository {
  findByTenantAndUser(
    tenantId: TenantId,
    userId: UserId,
  ): Promise<MembershipRecord | null>;
  listByTenant(tenantId: TenantId): Promise<MembershipRecord[]>;
  save(membership: MembershipRecord): Promise<MembershipRecord>;
}

export interface RoleCatalog {
  list(): RoleDefinition[];
  find(roleKey: RoleKey): RoleDefinition | null;
}
