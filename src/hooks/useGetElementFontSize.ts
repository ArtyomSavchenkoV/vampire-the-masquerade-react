import { RefObject, useCallback, useRef } from "react";

export const useGetElementFontSize = (
  elementRef: RefObject<Element | null>,
): (() => number) => {
  const cacheRef = useRef<number | null>(null);

  return useCallback(() => {
    const cached = cacheRef.current;
    if (cached) {
      return cached;
    }
    const element = elementRef.current;
    if (!element) {
      return 0;
    }
    const fontSize = parseFloat(getComputedStyle(element).fontSize);
    cacheRef.current = fontSize;
    return fontSize;
  }, [elementRef]);
};
