import { PermissionCheckMode, PermissionRules } from './types';
import { Permissions } from './allPermissions';

/**
 * 权限规则配置
 */
export const permissionRules: PermissionRules = {
  // =========== 基础权限 ===========
  canViewHome: {
    permission: Permissions.HOME_VIEW,
  },

  canViewTest: {
    permission: Permissions.TEST_VIEW,
  },

  canViewCharts: {
    permission: Permissions.CHARTS_VIEW,
  },

  // 带条件的基础权限
  showType: {
    permission: Permissions.HOME_VIEW,
    condition: ({ type }) => type === 'add',
  },

  // 带异步条件和缓存的基础权限
  asyncShow: {
    permission: Permissions.HOME_VIEW,
    condition: async () => {
      return new Promise((resolve) => {
        setTimeout(() => {
          resolve(true);
        }, 3000);
      });
    },
    cache: {
      ttl: 60,
      enabled: true,
    },
  },

  // =========== 组合权限 ===========

  canViewAbout: {
    combine: {
      permissions: ['canViewHome', 'canViewTest'],
    },
  },

  // // "或"关系的组合权限：满足任一用户管理相关权限即可
  // canEnterUserManagementPage: {
  //   name: '进入用户管理页面',
  //   description: '满足任一用户管理相关权限即可进入',
  //   combine: {
  //     permissions: ['canViewUserManagementUser', 'canViewUserManagementAudiences', 'canViewUserManagementTesters', 'canViewUserManagementBlacklist'],
  //     mode: PermissionCheckMode.ANY,
  //   },
  // },

  // // "与"关系的组合权限：必须同时满足所有权限
  // canManageSettings: {
  //   name: '管理系统设置',
  //   description: '需要同时具备查看和编辑权限',
  //   combine: {
  //     permissions: ['canViewSettings', 'canEditSettings'],
  //     mode: PermissionCheckMode.ALL,
  //   },
  // },

  // // 访问关于页面的组合权限：需要同时具备首页和关于页的查看权限
  // canAccessAboutPage: {
  //   name: '访问关于页面',
  //   description: '需要同时具备首页和关于页的查看权限',
  //   combine: {
  //     permissions: ['canViewHome', 'canViewAbout'],
  //     mode: PermissionCheckMode.ALL,
  //   },
  // },

  // 进入首页的组合权限：只需要有首页查看权限即可
  canEnterHomePage: {
    combine: {
      permissions: ['canViewHome', 'canViewAbout'],
      mode: PermissionCheckMode.ANY,
    },
  },
};
