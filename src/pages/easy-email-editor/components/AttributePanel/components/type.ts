import { ATTRIBUTE_TYPE } from './enum';
import { ReactNode } from 'react';
import { NamePath } from 'antd/es/form/interface';

export type AttributeItem = {
  type: ATTRIBUTE_TYPE;
  label?: string;
  name?: NamePath;
  tips?: string;
  //是否充满整行
  full?: boolean;
  unit?: string;
  group?: boolean;
  radio?: boolean;
  children?: {
    label?: string;
    value?: string;
    type?: ATTRIBUTE_TYPE;
  }[];
};

export type AttributePanelConfigItem = {
  label: string;
  children: ReactNode | AttributeItem[];
};
