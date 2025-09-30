import { FC, useState, useEffect } from 'react';
import { Form, Input } from '@antd';
import styles from '../index.less';

type SettingsProps = {
  value?: string;
  onChange?: (value: string) => void;
};

// 解析 CSS padding 值 (支持 1-4 个值的格式)
const parsePaddingValue = (paddingStr: string): { top: string; right: string; bottom: string; left: string } => {
  if (!paddingStr || paddingStr.trim() === '') {
    return { top: '0', right: '0', bottom: '0', left: '0' };
  }

  const values = paddingStr.trim().split(/\s+/);
  const numericValues = values.map((v) => v.replace(/px|em|rem|%/g, ''));

  switch (values.length) {
    case 1:
      // padding: 10px -> 所有方向相同
      return {
        top: numericValues[0] || '0',
        right: numericValues[0] || '0',
        bottom: numericValues[0] || '0',
        left: numericValues[0] || '0',
      };
    case 2:
      // padding: 10px 20px -> 上下 左右
      return {
        top: numericValues[0] || '0',
        right: numericValues[1] || '0',
        bottom: numericValues[0] || '0',
        left: numericValues[1] || '0',
      };
    case 3:
      // padding: 10px 20px 30px -> 上 左右 下
      return {
        top: numericValues[0] || '0',
        right: numericValues[1] || '0',
        bottom: numericValues[2] || '0',
        left: numericValues[1] || '0',
      };
    case 4:
      // padding: 10px 20px 30px 40px -> 上 右 下 左
      return {
        top: numericValues[0] || '0',
        right: numericValues[1] || '0',
        bottom: numericValues[2] || '0',
        left: numericValues[3] || '0',
      };
    default:
      return { top: '0', right: '0', bottom: '0', left: '0' };
  }
};

// 将四个方向的值组合成 CSS padding 字符串
const formatPaddingValue = (top: string, right: string, bottom: string, left: string): string => {
  const addUnit = (val: string) => {
    const num = val.trim();
    return num === '' || num === '0' ? '0' : `${num}px`;
  };

  const topVal = addUnit(top);
  const rightVal = addUnit(right);
  const bottomVal = addUnit(bottom);
  const leftVal = addUnit(left);

  // 优化输出格式
  if (topVal === rightVal && rightVal === bottomVal && bottomVal === leftVal) {
    return topVal; // 所有值相同
  } else if (topVal === bottomVal && rightVal === leftVal) {
    return `${topVal} ${rightVal}`; // 上下相同，左右相同
  } else {
    return `${topVal} ${rightVal} ${bottomVal} ${leftVal}`; // 四个值都不同
  }
};

export const Settings: FC<SettingsProps> = ({ value, onChange }) => {
  const parsedValues = parsePaddingValue(value || '');
  const [localValues, setLocalValues] = useState(parsedValues);

  // 当外部 value 改变时，更新本地状态
  useEffect(() => {
    setLocalValues(parsePaddingValue(value || ''));
  }, [value]);

  const handleValueChange = (direction: keyof typeof localValues, newValue: string) => {
    const updatedValues = { ...localValues, [direction]: newValue };
    setLocalValues(updatedValues);

    // 实时更新外部值
    const formattedValue = formatPaddingValue(updatedValues.top, updatedValues.right, updatedValues.bottom, updatedValues.left);
    onChange?.(formattedValue);
  };

  return (
    <div className={styles.paddingSettingContainer}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
        <Form.Item label="Top (px)" className={styles.paddingFormItem}>
          <Input value={localValues.top} onChange={(e) => handleValueChange('top', e.target.value)} placeholder="0" size="small" />
        </Form.Item>

        <Form.Item label="Left (px)" className={styles.paddingFormItem}>
          <Input value={localValues.left} onChange={(e) => handleValueChange('left', e.target.value)} placeholder="0" size="small" />
        </Form.Item>

        <Form.Item label="Bottom (px)" className={styles.paddingFormItem}>
          <Input value={localValues.bottom} onChange={(e) => handleValueChange('bottom', e.target.value)} placeholder="0" size="small" />
        </Form.Item>

        <Form.Item label="Right (px)" className={styles.paddingFormItem}>
          <Input value={localValues.right} onChange={(e) => handleValueChange('right', e.target.value)} placeholder="0" size="small" />
        </Form.Item>
      </div>

      {/*<div className={styles.paddingPreview}>*/}
      {/*  <small>Preview: {formatPaddingValue(localValues.top, localValues.right, localValues.bottom, localValues.left)}</small>*/}
      {/*</div>*/}
    </div>
  );
};
