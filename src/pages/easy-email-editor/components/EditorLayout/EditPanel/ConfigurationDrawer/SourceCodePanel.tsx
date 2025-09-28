import { Input, message } from '@antd';
import { BasicType, BlockManager, getPageIdx, getParentByIdx, IBlockData, JsonToMjml } from 'easy-email-core';
import { useBlock, useFocusIdx, useEditorContext, useEditorProps } from 'easy-email-editor';
import { cloneDeep } from 'lodash';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { MjmlToJson } from 'easy-email-extensions';
import styles from './index.less';
import { Collapse } from '@arco-design/web-react';

// 简单的国际化函数替代
export function SourceCodePanel({ jsonReadOnly, mjmlReadOnly }: { jsonReadOnly: boolean; mjmlReadOnly: boolean }) {
  const { setValueByIdx, focusBlock, values } = useBlock();
  const { focusIdx } = useFocusIdx();
  const [mjmlText, setMjmlText] = useState('');
  const { pageData } = useEditorContext();
  const { mergeTags } = useEditorProps();

  const code = useMemo(() => {
    if (!focusBlock) return '';
    return JSON.stringify(focusBlock, null, 2) || '';
  }, [focusBlock]);

  const onChangeCode = useCallback(
    (event: React.FocusEvent<HTMLTextAreaElement>) => {
      if (!jsonReadOnly) {
        try {
          const parseValue = JSON.parse(JSON.stringify(eval('(' + event.target.value + ')'))) as IBlockData;

          const block = BlockManager.getBlockByType(parseValue.type);
          if (!block) {
            throw new Error(t('Invalid content'));
          }
          if (!parseValue.data || !parseValue.data.value || !parseValue.attributes || !Array.isArray(parseValue.children)) {
            throw new Error(t('Invalid content'));
          }
          setValueByIdx(focusIdx, parseValue);
        } catch (error: any) {
          message.error(error?.message || error);
        }
      }
    },
    [focusIdx, setValueByIdx, jsonReadOnly],
  );

  const onMjmlChange = useCallback(
    (event: React.FocusEvent<HTMLTextAreaElement>) => {
      if (!mjmlReadOnly) {
        try {
          const parseValue = MjmlToJson(event.target.value);
          if (parseValue.type !== BasicType.PAGE) {
            const parentBlock = getParentByIdx(values, focusIdx)!;
            const parseBlock = BlockManager.getBlockByType(parseValue.type);

            if (!parseBlock?.validParentType.includes(parentBlock?.type)) {
              throw new Error(t('Invalid content'));
            }
          } else if (focusIdx !== getPageIdx()) {
            throw new Error(t('Invalid content'));
          }

          setValueByIdx(focusIdx, parseValue);
        } catch {
          message.error(t('Invalid content'));
        }
      }
    },
    [focusIdx, setValueByIdx, values, mjmlReadOnly],
  );

  const onChangeMjmlText = useCallback((e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setMjmlText(e.target.value);
  }, []);

  useEffect(() => {
    focusBlock &&
      setMjmlText(
        JsonToMjml({
          idx: focusIdx,
          data: focusBlock,
          context: pageData,
          mode: 'production',
          dataSource: cloneDeep(mergeTags),
        }),
      );
  }, [focusBlock, focusIdx, pageData, mergeTags]);

  if (!focusBlock) return null;

  return (
    <div style={{ height: '100%', overflow: 'auto' }}>
      <Collapse>
        <Collapse.Item name="json" header={'Json source'} contentStyle={{ padding: '8px 13px' }}>
          <Input.TextArea
            key={code}
            defaultValue={code}
            autoSize={{ maxRows: 25 }}
            onBlur={onChangeCode}
            readOnly={jsonReadOnly}
            className={styles.customTextArea}
          />
        </Collapse.Item>
        <Collapse.Item name="mjml" header={'MJML source'} contentStyle={{ padding: '8px 13px' }}>
          <Input.TextArea
            key={code}
            value={mjmlText}
            autoSize={{ maxRows: 25 }}
            onChange={onChangeMjmlText}
            onBlur={onMjmlChange}
            readOnly={mjmlReadOnly}
            className={styles.customTextArea}
          />
        </Collapse.Item>
      </Collapse>
    </div>
  );
}
