import { PERMISSIONS } from './allPermissions';
export * from './allPermissions';

export type Accesses = ReturnType<typeof useAccess>;

export const useAccess = () => {
  const permissions = ['app.home.view'];
  const isAdmin = false;

  const includesPermission = (permission: PERMISSIONS): boolean => {
    // 超级管理员拥有所有权限
    if (isAdmin) {
      return true;
    }
    return permissions.includes(permission);
  };

  return {
    canViewHome: () => includesPermission(PERMISSIONS.HOME_VIEW),
    canViewAbout: () => includesPermission(PERMISSIONS.ABOUT_VIEW),
    get canEnterHomePage() {
      return this.canViewHome();
    },
  };
};
