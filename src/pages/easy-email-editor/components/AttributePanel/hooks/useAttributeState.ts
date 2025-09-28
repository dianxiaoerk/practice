import { useState, useEffect } from 'react';
import { useBlock } from 'easy-email-editor';

interface AttributeStateConfig {
  [key: string]: any;
}

export const useAttributeState = <T extends AttributeStateConfig>(defaultValues: T) => {
  // const { focusIdx } = useFocusIdx();
  const { focusBlock } = useBlock();

  const [localValues, setLocalValues] = useState<T>(defaultValues);

  useEffect(() => {
    if (!focusBlock) return;

    const attributes = focusBlock.attributes || {};
    const sectionData = focusBlock.data || {};

    const newValues = { ...defaultValues };

    Object.keys(defaultValues).forEach((key) => {
      if (key in attributes) {
        newValues[key] = attributes[key] || defaultValues[key];
      } else if (key in sectionData) {
        newValues[key] = sectionData[key] || defaultValues[key];
      } else {
        newValues[key] = defaultValues[key];
      }
    });

    setLocalValues(newValues);
  }, [focusBlock]);

  const updateLocalValue = (key: keyof T, value: any) => {
    setLocalValues((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  return {
    localValues,
    setLocalValues,
    updateLocalValue,
  };
};
