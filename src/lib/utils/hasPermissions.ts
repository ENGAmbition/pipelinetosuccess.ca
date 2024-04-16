import { type Permission } from "@/types/permission";

export function hasPermissions(userPermissions: Permission[], requiredPermission: Permission): boolean{
  return userPermissions.includes(requiredPermission);
}