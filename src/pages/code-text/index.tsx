import { EditorCode } from '@/pages/code-text/components/EditorCode';
import { EDITOR_CODE_TYPE } from '@/pages/code-text/components/EditorCode/enum';

const CodeTextPage = () => {
  return (
    <>
      <div>代码编辑器</div>
      <EditorCode type={EDITOR_CODE_TYPE.JAVASCRIPT} />
    </>
  );
};

export default CodeTextPage;
