import { Permission } from "@/types/permission";

export function hasPermissions(
  userPermissions: Permission[],
  requiredPermission: Permission,
): boolean {
  return (
    userPermissions.includes(Permission.ADMIN) ||
    userPermissions.includes(Permission.SUPERADMIN) ||
    userPermissions.includes(requiredPermission)
  );
}

export function hasAdminPermissions(userPermissions: Permission[]): boolean {
  return hasPermissions(userPermissions, Permission.ADMIN);
}
