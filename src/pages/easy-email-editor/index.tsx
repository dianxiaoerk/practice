import { BlockManager, BasicType, AdvancedType } from 'easy-email-core';
import { EmailEditor, EmailEditorProvider } from 'easy-email-editor';
import { ExtensionProps } from 'easy-email-extensions';
import 'easy-email-editor/lib/style.css';
import 'easy-email-extensions/lib/style.css';
import '@arco-themes/react-easy-email-theme/css/arco.css';
import { EditorLayout } from './components/EditorLayout';
import { CustomTextToolbar } from './components/CustomTextToolbar';

const initialValues = {
  subject: 'Welcome to Easy-email',
  subTitle: 'Nice to meet you!',
  content: BlockManager?.getBlockByType?.(BasicType.PAGE)?.create({}),
};

// 默认的分类配置
const defaultCategories: ExtensionProps['categories'] = [
  {
    get label() {
      return '内容';
    },
    active: true,
    blocks: [
      {
        type: AdvancedType.TEXT,
        title: '234324',
      },
      {
        type: AdvancedType.IMAGE,
        payload: { attributes: { padding: '0px 0px 0px 0px' } },
      },
      {
        type: AdvancedType.BUTTON,
      },
      {
        type: AdvancedType.SOCIAL,
      },
      {
        type: AdvancedType.DIVIDER,
      },
      {
        type: AdvancedType.SPACER,
      },
      {
        type: AdvancedType.HERO,
      },
    ],
  },
  {
    get label() {
      return '布局';
    },
    active: true,
    displayType: 'column',
    blocks: [
      {
        get title() {
          return '2 columns';
        },
        payload: [
          ['50%', '50%'],
          ['33%', '67%'],
          ['67%', '33%'],
          ['25%', '75%'],
          ['75%', '25%'],
        ],
      },
      {
        get title() {
          return '3 columns';
        },
        payload: [
          ['33.33%', '33.33%', '33.33%'],
          ['25%', '25%', '50%'],
          ['50%', '25%', '25%'],
        ],
      },
      {
        get title() {
          return '4 columns';
        },
        payload: [['25%', '25%', '25%', '25%']],
      },
    ],
  },
];

const EasyEmailEditorPage = () => {
  return (
    <EmailEditorProvider data={initialValues} height="calc(100vh - 72px)" autoComplete dashed={false}>
      {() => {
        return (
          <>
            <EditorLayout categories={defaultCategories}>
              {/* <StandardLayout showSourceCode={true} categories={defaultCategories}> */}
              <EmailEditor />
              {/* </StandardLayout> */}
            </EditorLayout>
            <CustomTextToolbar />
          </>
        );
      }}
    </EmailEditorProvider>
  );
};

export default EasyEmailEditorPage;
