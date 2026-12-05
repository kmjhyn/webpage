import { Children, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';

const PEEK = 20; // px of the next item shown under the fade, as a hint that there's more

interface ScrollListProps {
  children: ReactNode; // the <li> items
  visibleOnLaptop: number; // how many items show before the list scrolls
  visibleOnPhone: number;
  label: string; // for screen readers, e.g. 'News'
  hint: string; // shown under the list, e.g. 'Scroll for older news'
  className?: string; // spacing between items, e.g. 'space-y-3'
}

// List that shows the first few items and scrolls for the rest (used for News and Papers).
// The box height is measured from the actual items, so it fits exactly N items
// even when long items wrap onto several lines.
export function ScrollList({ children, visibleOnLaptop, visibleOnPhone, label, hint, className = '' }: ScrollListProps) {
  const listRef = useRef<HTMLUListElement>(null);
  const [maxHeight, setMaxHeight] = useState<number | undefined>();
  const [atBottom, setAtBottom] = useState(false);
  const count = Children.count(children);

  useLayoutEffect(() => {
    const list = listRef.current;
    if (!list) return;

    const measure = () => {
      const visible = window.matchMedia('(min-width: 640px)').matches ? visibleOnLaptop : visibleOnPhone;
      const rows = list.children;
      if (rows.length <= visible) {
        setMaxHeight(undefined);
        return;
      }
      const lastVisible = rows[visible - 1] as HTMLElement;
      setMaxHeight(lastVisible.offsetTop + lastVisible.offsetHeight + PEEK);
    };

    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [count, visibleOnLaptop, visibleOnPhone]);

  const scrollable = maxHeight !== undefined;

  const updateAtBottom = () => {
    const list = listRef.current;
    if (list) setAtBottom(list.scrollTop + list.clientHeight >= list.scrollHeight - 2);
  };
  useEffect(updateAtBottom, [maxHeight]);

  return (
    <div>
      <div className="relative">
        <ul
          ref={listRef}
          onScroll={updateAtBottom}
          style={{ maxHeight }}
          tabIndex={scrollable ? 0 : undefined}
          aria-label={scrollable ? `${label} (scrollable)` : undefined}
          className={`relative pr-3 ${className} ${scrollable ? 'overflow-y-auto thin-scroll' : ''}`}
        >
          {children}
        </ul>

        {/* Fade at the bottom while there are more items below */}
        {scrollable && !atBottom && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-0 right-3 h-8 bg-linear-to-t from-white to-transparent"
          />
        )}
      </div>

      {scrollable && <p className={`mt-2 text-xs text-muted ${atBottom ? 'invisible' : ''}`}>{hint}</p>}
    </div>
  );
}
