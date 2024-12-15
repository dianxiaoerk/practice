import { useEffect, RefObject } from 'react';

export const useResizeObserver = (ref: RefObject<Element>, callback: ResizeObserverCallback, options?: ResizeObserverOptions) => {
  useEffect(() => {
    if (!ref.current) return;

    const observer = new ResizeObserver(callback);
    observer.observe(ref.current, options);

    return () => {
      observer.disconnect();
    };
  }, [ref, callback, options]);
};
