import type { CustomIconComponentProps } from '@ant-design/icons/lib/components/Icon';
import type { ComponentType } from 'react';

import DynamicSVG from './dynamic.svg';
import ObjectSVG from './object.svg';

const AntIcon: React.ComponentType<CustomIconComponentProps> = require('@ant-design/icons').default;

const createAntIcon = (SvgComponent: ComponentType) => {
  const IconComponent = (props: Partial<CustomIconComponentProps>) => <AntIcon component={SvgComponent} {...props} />;
  IconComponent.displayName = SvgComponent.displayName || 'AntIcon';
  return IconComponent;
};

export const DynamicIcon = createAntIcon(DynamicSVG);
export const ObjectIcon = createAntIcon(ObjectSVG);
