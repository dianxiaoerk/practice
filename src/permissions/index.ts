import { Permissions } from './allPermissions';

export type Accesses = ReturnType<typeof useAccess>;

export const useAccess = () => {
  const permissions = ['app.home.view'];
  const isAdmin = false;

  const includesPermission = (permission: Permissions): boolean => {
    // 超级管理员拥有所有权限
    if (isAdmin) {
      return true;
    }
    return permissions.includes(permission);
  };

  return {
    canViewHome: () => includesPermission(Permissions.HOME_VIEW),
    canViewAbout: () => includesPermission(Permissions.ABOUT_VIEW),
    get canEnterHomePage() {
      return this.canViewHome();
    },
  };
};

// 权限检查模式枚举
export enum PermissionCheckMode {
  /** 满足所有 */
  ALL = 'ALL',
  /** 满足任意 */
  ANY = 'ANY',
}

// 权限检查 hook
export const useCheckPermissions = () => {
  const accessInstance = useAccess();
  const checkSinglePermission = (accessKey: keyof Accesses) => {
    const permission = accessInstance[accessKey];
    return typeof permission === 'function' ? permission() : permission;
  };

  return (access: keyof Accesses | (keyof Accesses)[], mode: PermissionCheckMode = PermissionCheckMode.ALL) => {
    if (!access) return true;
    if (Array.isArray(access)) {
      return mode === PermissionCheckMode.ALL ? access.every(checkSinglePermission) : access.some(checkSinglePermission);
    }
    return checkSinglePermission(access);
  };
};
