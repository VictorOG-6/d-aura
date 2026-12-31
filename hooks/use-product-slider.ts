import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEventHandler,
} from "react";

function getScrollStep(el: HTMLDivElement) {
  const firstChild = el.firstElementChild as HTMLElement | null;
  if (!firstChild) return el.clientWidth;

  const style = getComputedStyle(el);
  const gap =
    Number.parseFloat(style.gap || style.columnGap || "0") || 0;
  return firstChild.offsetWidth + gap;
}

export function useProductSlider(productCount: number) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);
  const dragPointerId = useRef<number | null>(null);
  const dragStart = useRef({ x: 0, scrollLeft: 0 });

  const updateScrollState = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;

    const threshold = 1;
    setCanScrollLeft(el.scrollLeft > threshold);
    setCanScrollRight(
      el.scrollLeft + el.clientWidth < el.scrollWidth - threshold,
    );
  }, []);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el || productCount === 0) return;

    updateScrollState();

    el.addEventListener("scroll", updateScrollState, { passive: true });
    const resizeObserver = new ResizeObserver(updateScrollState);
    resizeObserver.observe(el);

    for (const child of el.children) {
      resizeObserver.observe(child);
    }

    return () => {
      el.removeEventListener("scroll", updateScrollState);
      resizeObserver.disconnect();
    };
  }, [productCount, updateScrollState]);

  const scrollProducts = useCallback((direction: number) => {
    const el = scrollRef.current;
    if (!el) return;
    const step = getScrollStep(el);
    el.scrollBy({
      left: direction * step,
      behavior: "smooth",
    });
  }, []);

  const endDrag = useCallback((pointerId: number) => {
    const el = scrollRef.current;
    if (el && dragPointerId.current === pointerId) {
      try {
        el.releasePointerCapture(pointerId);
      } catch {
        /* already released */
      }
    }
    dragPointerId.current = null;
  }, []);

  const onPointerDown: PointerEventHandler<HTMLDivElement> = useCallback(
    (e) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      const el = scrollRef.current;
      if (!el) return;
      dragStart.current = { x: e.clientX, scrollLeft: el.scrollLeft };
      dragPointerId.current = e.pointerId;
      el.setPointerCapture(e.pointerId);
    },
    [],
  );

  const onPointerMove: PointerEventHandler<HTMLDivElement> = useCallback((e) => {
    if (dragPointerId.current !== e.pointerId) return;
    const el = scrollRef.current;
    if (!el) return;
    const dx = e.clientX - dragStart.current.x;
    el.scrollLeft = dragStart.current.scrollLeft - dx;
  }, []);

  const onPointerUp: PointerEventHandler<HTMLDivElement> = useCallback(
    (e) => {
      endDrag(e.pointerId);
    },
    [endDrag],
  );

  const scrollContainerProps = {
    onPointerDown,
    onPointerMove,
    onPointerUp,
    onPointerCancel: onPointerUp,
  };

  return {
    scrollRef,
    canScrollLeft,
    canScrollRight,
    scrollProducts,
    scrollContainerProps,
  };
}
