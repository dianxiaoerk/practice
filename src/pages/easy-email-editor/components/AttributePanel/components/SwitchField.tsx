import { FC } from 'react';
import { Switch } from '@arco-design/web-react';
import styles from './index.less';

export interface SwitchFieldProps {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  checkedText?: string;
  uncheckedText?: string;
}

export const SwitchField: FC<SwitchFieldProps> = ({ label, checked, onChange, checkedText = 'True', uncheckedText = 'False' }) => {
  return (
    <div className={styles.attributeField}>
      <label className={styles.attributeLabel}>{label}</label>
      <Switch checked={checked} checkedText={checkedText} uncheckedText={uncheckedText} onChange={onChange} />
    </div>
  );
};
