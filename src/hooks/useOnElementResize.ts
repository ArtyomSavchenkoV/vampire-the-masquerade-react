import { RefObject, useEffect, useRef, useState } from "react";

const DEBOUNCE_INTERVAL = 150;

interface ElementSize {
  width: number;
  height: number;
  top: number;
  right: number;
  bottom: number;
  left: number;
}

export const useOnElementResize = <Element extends HTMLElement>({
  elementRef,
  onResize,
}: {
  elementRef: RefObject<Element | null>;
  onResize: (size: ElementSize) => void;
}): void => {
  const [element, setElement] = useState<Element | null>(elementRef.current);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (elementRef.current && elementRef.current !== element) {
      setElement(elementRef.current);
    }
  });

  const callbackRef = useRef(onResize);
  callbackRef.current = onResize;

  useEffect(() => {
    if (!element) {
      return;
    }

    let state: {
      intervalId: ReturnType<typeof setInterval>;
      size: ElementSize;
      isNewSize: boolean;
    } | null = null;

    const handler = () => {
      const size = element.getBoundingClientRect();
      if (state) {
        state.size = size;
        state.isNewSize = true;
      } else {
        callbackRef.current(size);
        state = {
          intervalId: setInterval(() => {
            if (state) {
              if (state.isNewSize) {
                callbackRef.current(state.size);
                state.isNewSize = false;
              } else {
                clearInterval(state.intervalId);
                state = null;
              }
            }
          }, DEBOUNCE_INTERVAL),
          size,
          isNewSize: false,
        };
      }
    };

    const observer = new ResizeObserver(handler);
    observer.observe(element);

    return () => {
      clearInterval(state?.intervalId);
      observer.disconnect();
    };
  }, [element]);
};
