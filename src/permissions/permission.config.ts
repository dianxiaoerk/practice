import { PermissionRules } from './types';
import { Permissions } from './allPermissions';

/**
 * 权限规则配置
 */
export const permissionRules: PermissionRules = {
  canViewHome: {
    permission: Permissions.HOME_VIEW,
  },

  canViewAbout: {
    permission: Permissions.ABOUT_VIEW,
  },

  canEnterHomePage: {
    permission: Permissions.HOME_VIEW,
  },

  canViewTest: {
    permission: Permissions.TEST_VIEW,
  },

  showType: {
    permission: Permissions.HOME_VIEW,
    condition: ({ type }) => type === 'add',
  },

  asyncShow: {
    permission: Permissions.HOME_VIEW,
    condition: async () => {
      return new Promise((resolve) => {
        setTimeout(() => {
          resolve(true);
        }, 3000);
      });
    },
    // 编辑权限缓存1分钟
    cache: {
      ttl: 60,
      enabled: true,
    },
  },

  canViewCharts: {
    permission: Permissions.CHARTS_VIEW,
  },
};
