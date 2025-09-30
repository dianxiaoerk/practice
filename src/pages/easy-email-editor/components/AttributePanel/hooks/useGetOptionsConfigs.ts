import { AdvancedType, BasicType, IBlockData } from 'easy-email-core';

export const useGetOptionsConfigs = (focusBlock: IBlockData<any, any>) => {
  const { type } = focusBlock;
  const getModeOptions = (type: BasicType | AdvancedType | string) => {
    switch (type) {
      case BasicType.HERO:
      case AdvancedType.HERO:
        return [
          {
            label: 'Fluid height',
            value: 'fluid-height',
          },
          {
            label: 'Fixed height',
            value: 'fixed-height',
          },
        ];

      default:
        return [
          {
            label: 'vertical',
            value: 'vertical',
          },
          {
            label: 'horizontal',
            value: 'horizontal',
          },
        ];
    }
  };

  return {
    modeOptions: getModeOptions(type),
  };
};
