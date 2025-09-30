import { useBlock, useFocusIdx } from 'easy-email-editor';
import { useCallback } from 'react';
import { IBlockData, BasicType, BlockManager } from 'easy-email-core';
import { useRenderColumns } from './useRenderColumns';
import { ATTRIBUTE_TYPE } from '../components/enum';

const dataFields = [ATTRIBUTE_TYPE.ELEMENTS, ATTRIBUTE_TYPE.CONTENT, ATTRIBUTE_TYPE.GROUP];

const transformGroupAttribute = (value: boolean, focusBlock: IBlockData<any, any>) => {
  if (!focusBlock) return focusBlock;

  if (value) {
    // 当开启分组时，将所有子元素包装在一个GROUP中
    const children = [...(focusBlock.children || [])];

    // 如果某个子元素已经是GROUP类型，将其展开
    for (let i = 0; i < children.length; i++) {
      const child = children[i];
      if (!child) continue;
      if (child.type === BasicType.GROUP) {
        children.splice(i, 1, ...(child.children || []));
      }
    }

    // 将所有子元素包装在一个新的GROUP中
    focusBlock.children = [
      BlockManager.getBlockByType(BasicType.GROUP)!.create({
        children: children,
      }),
    ];
  } else {
    // 当关闭分组时，如果只有一个GROUP子元素，将其展开
    if (focusBlock.children && focusBlock.children.length === 1 && focusBlock?.children?.[0]?.type === BasicType.GROUP) {
      focusBlock.children = focusBlock.children[0]?.children || [];
    }
  }

  return focusBlock;
};

const transformAttribute = (focusBlock: IBlockData<any, any>, name: ATTRIBUTE_TYPE | string, value: any): IBlockData<any, any> => {
  switch (true) {
    case dataFields.includes(name as ATTRIBUTE_TYPE):
      // ATTRIBUTE_TYPE.GROUP 需要做特殊处理
      if (name === ATTRIBUTE_TYPE.GROUP) {
        const modifiedBlock = transformGroupAttribute(value, { ...focusBlock });
        return {
          ...modifiedBlock,
          data: {
            ...modifiedBlock.data,
            value: {
              ...modifiedBlock.data.value,
              [name]: value,
            },
          },
        };
      }
      return {
        ...focusBlock,
        data: {
          ...focusBlock.data,
          value: {
            ...focusBlock.data.value,
            [name]: value,
          },
        },
      };

    default:
      return {
        ...focusBlock,
        attributes: {
          ...focusBlock.attributes,
          [name]: value,
        },
      };
  }
};

export const useAttributeConfigs = () => {
  const { focusIdx } = useFocusIdx();
  const { focusBlock, setValueByIdx } = useBlock();
  const renderPanelSetting = useRenderColumns();

  const handleChangeAttribute = useCallback(
    (name: string, value: any) => {
      if (!focusBlock || !focusIdx) return;

      const updatedBlock = transformAttribute(focusBlock, name, value);
      setValueByIdx(focusIdx, updatedBlock);
    },
    [focusBlock, focusIdx, setValueByIdx],
  );

  return {
    focusIdx,
    focusBlock,
    setValueByIdx,
    renderPanelSetting,
    handleChangeAttribute,
  };
};
