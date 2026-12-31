export const PENDING = "pending";
export const ADMIN = "admin";
export const SUPERADMIN = "superadmin";

interface HasPermissions {
  permissions: string[];
}

export function isPending({ permissions }: HasPermissions): boolean {
  return permissions.includes(PENDING);
}

export function isSuperadmin({ permissions }: HasPermissions): boolean {
  return permissions.includes(SUPERADMIN);
}

export function isAdmin(person: HasPermissions): boolean {
  return (
    !isPending(person) &&
    (person.permissions.includes(ADMIN) || isSuperadmin(person))
  );
}
