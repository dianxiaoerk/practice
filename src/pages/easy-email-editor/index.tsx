import { BlockManager, BasicType } from 'easy-email-core';
import { EmailEditor, EmailEditorProvider } from 'easy-email-editor';
import { StandardLayout } from 'easy-email-extensions';
import locales from 'easy-email-editor/lib/locales.json';
import 'easy-email-editor/lib/style.css';
import 'easy-email-extensions/lib/style.css';
import '@arco-themes/react-easy-email-theme/css/arco.css';

const initialValues = {
  subject: 'Welcome to Easy-email',
  subTitle: 'Nice to meet you!',
  content: BlockManager?.getBlockByType?.(BasicType.PAGE)?.create({}),
};

const EasyEmailEditorPage = () => {
  return (
    <EmailEditorProvider data={initialValues} height="calc(100vh - 72px)" autoComplete dashed={false} locale="zh-Hans" locales={locales}>
      {({ _values }) => {
        return (
          <StandardLayout showSourceCode={true}>
            <EmailEditor />
          </StandardLayout>
        );
      }}
    </EmailEditorProvider>
  );
};

export default EasyEmailEditorPage;
