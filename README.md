# 项目相关

## Node 版本

node@20

## Commit 提交规范

- feat: 新功能
- fix: 修复问题
- docs: 文档更新
- style: 代码格式化（无功能变更）
- refactor: 代码重构
- test: 添加或更新测试
- chore: 构建或工具变更

## 国际化配置

本项目使用 react-intl 和 antd 的国际化方案，支持动态切换语言。

### 当前支持的语言

- 简体中文 (zh-CN)
- 繁體中文 (zh-TW)
- English (en-US)
- 日本語 (ja-JP)
- 한국어 (ko-KR)

### 添加新语言

要添加新的语言支持，需要按以下步骤操作：

1. 在 `src/constants/locale.ts` 中的 `LocaleEnum` 添加新语言：

```typescript
export enum LocaleEnum {
  ZH_CN = 'zh-CN',
  EN_US = 'en-US',
  JA_JP = 'ja-JP',
  KO_KR = 'ko-KR',
  // 添加新语言，例如法语：
  FR_FR = 'fr-FR',
}
```

2. 在 `src/constants/locale.ts` 中的 `LOCALE_CONFIG` 添加语言配置：

```typescript
export const LOCALE_CONFIG: Record<LocaleEnum, LocaleConfig> = {
  // ... 现有配置
  [LocaleEnum.FR_FR]: {
    name: 'Français', // 显示名称
    locale: LocaleEnum.FR_FR, // 语言代码
    messages: 'fr-FR', // 语言包文件名
    icon: '🇫🇷', // 可选：语言图标
    translateCode: 'fra', // 百度翻译API的语言代码
  },
};
```

3. 运行翻译命令生成新语言包：

```bash
npm run i18n:translate
```

这将自动：

- 读取中文语言包（zh-CN.ts）作为源文件
- 使用百度翻译API翻译所有文案
- 生成新语言的翻译文件（如 fr-FR.ts）

### 语言代码参考

百度翻译API支持的语言代码：

- 中文：zh
- 英语：en
- 日语：jp
- 韩语：kor
- 法语：fra
- 更多语言代码请参考：[百度翻译API文档](https://fanyi-api.baidu.com/doc/21)

### 注意事项

1. 确保 `.env.local` 文件中配置了正确的百度翻译 API 密钥
2. 翻译API有调用频率限制，脚本中已添加1秒延迟
3. 建议在添加新语言后人工审核翻译结果
4. 自动生成的语言文件位于 `src/locales/` 目录下
5. 所有语言配置都集中在 `src/constants/locale.ts` 中管理

## 路由配置

本项目使用 React Router 6 进行路由管理，支持动态路由、路由守卫和权限控制。

### 路由结构

```
src/routes/
├── components/          # 路由相关组件
├── configs/            # 路由配置文件
│   ├── index.ts        # 路由配置入口
│   ├── main.routes.ts  # 主要路由配置
│   └── system.routes.ts # 系统路由配置
├── guards/             # 路由守卫
├── hooks/              # 路由相关钩子
└── types/              # 路由类型定义
```

### 添加新路由

1. 在 `src/routes/configs/main.routes.ts` 中添加路由配置：

```typescript
export const mainRoutes: RouteConfig[] = [
  {
    id: 'users', // 路由唯一标识
    path: '/users', // 路由路径
    name: 'Users', // 路由名称（用于菜单显示）
    access: 'canViewUsers', // 访问权限（可选）
    meta: {
      icon: UserOutlined, // 菜单图标
      breadcrumb: '用户管理', // 面包屑文本
      hideInMenu: false, // 是否在菜单中隐藏
    },
    children: [
      // 子路由配置（可选）
      {
        id: 'user-detail',
        path: ':id', // 动态路由参数
        name: 'User Detail',
        access: 'canViewUserDetail',
        meta: {
          breadcrumb: '用户详情',
        },
      },
    ],
  },
];
```

2. 创建对应的页面组件：

```typescript
// src/pages/users/index.tsx
const UsersPage = () => {
  return <div>Users List Page</div>;
};

export default UsersPage;

// src/pages/users/[id].tsx（动态路由）
const UserDetailPage = () => {
  const { id } = useParams();
  return <div>User Detail Page: {id}</div>;
};

export default UserDetailPage;
```

### 路由特性

1. **动态加载**：

- 页面组件会根据路由配置自动动态导入
- 支持按需加载，提高首屏加载速度

2. **路由守卫**：

- 通过 `AuthGuard` 组件进行权限控制
- 未授权访问会重定向到禁止访问页面

3. **路由元信息**：

- 支持配置菜单图标、面包屑等元信息
- 可以通过 `useRouteMeta` hook 获取当前路由信息

4. **工具函数**：

```typescript
import { useRouteFunc } from '@/routes';

const MyComponent = () => {
  const { goTo, goBack, getQuery, getParams } = useRouteFunc();

  // 导航到指定路径（带查询参数）
  goTo('/users', { page: 1, size: 10 });

  // 获取查询参数
  const query = getQuery();

  // 获取路由参数
  const params = getParams();

  // 返回上一页
  goBack();
};
```

### 注意事项

1. 路由配置中的 `id` 必须唯一
2. 动态路由组件文件名使用 `[param]` 格式
3. 访问权限 `access` 需要在 `permissions` 中定义
4. 建议使用 `useRouteFunc` 进行路由导航，而不是直接使用 `useNavigate`
5. 路由组件默认使用 `Suspense` 包裹，确保有加载状态处理

## 权限系统

本项目使用基于规则的权限系统，支持同步/异步权限检查、权限缓存和组件级权限控制。

### 权限结构

```
src/permissions/
├── AccessControl.tsx    # 权限控制组件
├── allPermissions.ts   # 权限枚举定义
├── config.ts          # 权限配置（缓存等）
├── index.ts           # 权限系统入口
├── permission.config.ts # 权限规则配置
└── types.ts           # 权限相关类型定义
```

### 添加新权限

1. 在 `allPermissions.ts` 中定义权限枚举：

```typescript
export enum Permissions {
  // 已有权限...
  USER_VIEW = 'user:view',
  USER_EDIT = 'user:edit',
  USER_DELETE = 'user:delete',
}
```

2. 在 `permission.config.ts` 中配置权限规则：

```typescript
export const permissionRules: PermissionRules = {
  // 简单权限
  canViewUser: {
    permission: Permissions.USER_VIEW,
  },

  // 带条件的权限
  canEditUser: {
    permission: Permissions.USER_EDIT,
    condition: ({ userId }) => {
      // 检查是否可以编辑指定用户
      return userId === 'current-user-id';
    },
  },

  // 异步权限
  canDeleteUser: {
    permission: Permissions.USER_DELETE,
    condition: async ({ userId }) => {
      // 异步检查删除权限
      const result = await checkUserDeletePermission(userId);
      return result;
    },
    // 配��缓存
    cache: {
      ttl: 60, // 缓存60秒
      enabled: true,
    },
  },
};
```

### 使用权限控制

1. **组件级权限控制**：

```typescript
import { AccessControl } from '@/permissions';

// 简单使用
<AccessControl access="canViewUser">
  <UserInfo />
</AccessControl>

// 多个权限（ANY 模式）
<AccessControl
  access={['canEditUser', 'canDeleteUser']}
  mode={PermissionCheckMode.ANY}
  fallback={() => <NoPermissionTip />}
>
  <UserActions />
</AccessControl>

// 带参数的权限检查
<AccessControl
  access="canEditUser"
  params={{ userId: '123' }}
  fallback={() => navigate('/403')}
>
  <UserEditor />
</AccessControl>
```

2. **Hook 方式使用**：

```typescript
import { useAccess, useCheckPermissions } from '@/permissions';

const MyComponent = () => {
  // 获取权限实例
  const access = useAccess();

  // 使用权限检查 hook
  const checkPermissions = useCheckPermissions();

  useEffect(() => {
    // 检查单个权限
    access.canViewUser().then((hasPermission) => {
      if (hasPermission) {
        // 有权限时的逻辑
      }
    });

    // 检查多个权限
    checkPermissions(['canEditUser', 'canDeleteUser'], PermissionCheckMode.ALL, { userId: '123' }).then((hasAllPermissions) => {
      // 处理权限检查结果
    });
  }, []);
};
```

### 权限缓存

1. **配置缓存**：

```typescript
// 全局缓存配置（config.ts）
export const permissionConfig = {
  cache: {
    ttl: 60, // 缓存时间（秒）
    enabled: true, // 是否启用缓存
  },
};

// 单个权限规则的缓存配置
{
  permission: Permissions.USER_DELETE,
  cache: {
    ttl: 300, // 此权限缓存5分钟
    enabled: true,
  },
}
```

2. **清除缓存**：

```typescript
import { permissionCache } from '@/permissions';

// 清除所有权限缓存
permissionCache.clear();
```

### 注意事项

1. 权限名称建议使用 `resource:action` 的格式
2. 异步权限检查建议配置合适的缓存时间
3. 组件级权限控制默认会显示加载状态
4. 权限规则的 `condition` 函数会接收完整的路由参数
5. 建议使用 `AccessControl` 组件而不是直接调用权限函数
