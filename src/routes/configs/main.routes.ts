import { RouteConfig } from '../types/route.types';
import { HomeOutlined, InfoCircleOutlined, AreaChartOutlined } from '@ant-design/icons';

export const mainRoutes: RouteConfig[] = [
  {
    id: 'home',
    path: '/home',
    name: 'Home',
    access: 'canEnterHomePage',
    meta: {
      icon: HomeOutlined,
      breadcrumb: '首页',
    },
    children: [
      {
        id: 'test',
        path: 'test',
        name: 'Test',
        access: 'canViewTest',
        meta: {
          breadcrumb: '测试页面',
        },
        children: [
          {
            id: 'test-detail',
            path: ':id',
            name: 'Test Detail',
            access: 'canViewTest',
            meta: {
              breadcrumb: '测试详情',
            },
          },
          {
            id: 'test-list',
            path: '',
            name: 'Test List',
            access: 'canViewTest',
            meta: {
              breadcrumb: '测试列表',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'about',
    path: '/about',
    name: 'About',
    access: 'canViewAbout',
    meta: {
      icon: InfoCircleOutlined,
      breadcrumb: '关于',
    },
  },
  {
    id: 'charts',
    path: '/charts',
    name: 'Charts',
    meta: {
      icon: AreaChartOutlined,
      breadcrumb: '图表展示',
    },
  },
  {
    id: 'richText',
    path: '/rich-text',
    name: 'RichText',
    meta: {
      icon: AreaChartOutlined,
      breadcrumb: '富文本编辑器',
    },
  },
  {
    id: 'codeText',
    path: '/code-text',
    name: 'CodeText',
    meta: {
      icon: AreaChartOutlined,
      breadcrumb: '代码编辑器',
    },
  },
  {
    id: 'emailCode',
    path: '/email-code',
    name: 'EmailCode',
    meta: {
      icon: AreaChartOutlined,
      breadcrumb: '邮件编辑器',
    },
  },
  {
    id: 'reactEmailEditor',
    path: '/react-email-editor',
    name: 'ReactEmailEditor',
    meta: {
      icon: AreaChartOutlined,
      breadcrumb: '邮件编辑器',
    },
  },
  {
    id: 'EasyEmailEditor',
    path: '/easy-email-editor',
    name: 'EasyEmailEditor',
    meta: {
      icon: AreaChartOutlined,
      breadcrumb: '邮件编辑器',
    },
  },
  {
    id: 'drag',
    path: '/drag',
    name: '拖拽',
    meta: {
      icon: AreaChartOutlined,
      breadcrumb: '拖拽',
    },
  },
];
