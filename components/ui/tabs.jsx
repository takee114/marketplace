"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Responsive Tabs (mobile + desktop)
 *
 * - Exports: Tabs, TabsList, TabsTrigger, TabsContent
 * - Works without Radix (pure React + accessible attributes)
 * - Mobile: horizontal, touch-friendly, scrollable + auto-center active tab
 * - Desktop: centered, non-scrolling layout
 * - Supports controlled (`value` + `onValueChange`) and uncontrolled (`defaultValue`) usage
 *
 * Usage is the same as your current code:
 * <Tabs defaultValue="ai" value={activeTab} onValueChange={setActiveTab}>
 *   <TabsList> <TabsTrigger value="ai">AI</TabsTrigger> ... </TabsList>
 *   <TabsContent value="ai">...</TabsContent>
 * </Tabs>
 */

/* Context to share active value setter and current value */
const TabsContext = React.createContext({
  activeValue: null,
  setValue: () => {},
});

const sanitize = (val) =>
  String(val ?? "").replace(/\s+/g, "-").replace(/[^a-zA-Z0-9-_]/g, "").toLowerCase();

/* Root Tabs component (controlled or uncontrolled) */
const Tabs = React.forwardRef(
  ({ children, defaultValue = null, value, onValueChange, className, ...props }, ref) => {
    const isControlled = value !== undefined && value !== null;
    const [internalValue, setInternalValue] = React.useState(defaultValue);

    // If no defaultValue was provided, try to pick the first TabsTrigger's value after mount
    React.useEffect(() => {
      if (internalValue !== null) return;
      // walk children to find first TabsTrigger value
      const findFirst = (nodes) => {
        let found = null;
        React.Children.forEach(nodes, (child) => {
          if (found) return;
          if (!React.isValidElement(child)) return;
          if (child.type && child.type.displayName === "TabsTrigger") {
            found = child.props.value;
            return;
          }
          if (child.props && child.props.children) {
            const nested = findFirst(child.props.children);
            if (nested) found = nested;
          }
        });
        return found;
      };
      const first = findFirst(children);
      if (first !== null && first !== undefined) setInternalValue(first);
    }, [children, internalValue]);

    const activeValue = isControlled ? value : internalValue;
    const setValue = React.useCallback(
      (v) => {
        if (!isControlled) setInternalValue(v);
        if (onValueChange) onValueChange(v);
      },
      [isControlled, onValueChange]
    );

    return (
      <TabsContext.Provider value={{ activeValue, setValue }}>
        <div ref={ref} className={cn("w-full", className)} {...props}>
          {children}
        </div>
      </TabsContext.Provider>
    );
  }
);
Tabs.displayName = "Tabs";

/* TabsList: detects mobile vs desktop and auto-scrolls active tab into view on mobile */
const TabsList = React.forwardRef(({ className, children, ...props }, ref) => {
  const { activeValue } = React.useContext(TabsContext);
  const containerRef = React.useRef(null);
  const [isMobile, setIsMobile] = React.useState(false);

  // Detect mobile (match tailwind 'sm' breakpoint 640px)
  React.useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(max-width: 640px)");
    const handler = (e) => setIsMobile(e.matches);
    setIsMobile(mq.matches);
    if (mq.addEventListener) mq.addEventListener("change", handler);
    else mq.addListener(handler);
    return () => {
      if (mq.removeEventListener) mq.removeEventListener("change", handler);
      else mq.removeListener(handler);
    };
  }, []);

  // Auto-scroll active tab into view on mobile
  React.useEffect(() => {
    if (!containerRef.current || activeValue == null) return;
    const selector = `[data-tab-value="${String(activeValue)}"]`;
    const activeButton = containerRef.current.querySelector(selector);
    if (activeButton && isMobile) {
      // center the active tab
      activeButton.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    }
  }, [activeValue, isMobile]);

  const baseClass = isMobile
    ? "flex items-center gap-2 overflow-x-auto scrolling-touch py-1 px-1 -mx-1"
    : "inline-flex h-9 items-center justify-center rounded-lg bg-muted p-1 text-muted-foreground w-full";

  // merge forwarded ref with internal container ref
  const combinedRef = (node) => {
    containerRef.current = node;
    if (!ref) return;
    if (typeof ref === "function") ref(node);
    else ref.current = node;
  };

  return (
    <div
      ref={combinedRef}
      role="tablist"
      aria-orientation="horizontal"
      className={cn(baseClass, className)}
      {...props}
    >
      {children}
    </div>
  );
});
TabsList.displayName = "TabsList";

/* TabsTrigger: clickable button for each tab (keyboard navigation included) */
const TabsTrigger = React.forwardRef(({ value, className, children, ...props }, ref) => {
  const { activeValue, setValue } = React.useContext(TabsContext);
  const selected = String(activeValue) === String(value);
  const id = `tab-${sanitize(value)}`;
  const panelId = `panel-${sanitize(value)}`;

  const handleClick = (e) => {
    e.preventDefault();
    setValue(value);
  };

  const handleKeyDown = (e) => {
    // simple DOM-based arrow navigation (works when triggers are siblings)
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      const dir = e.key === "ArrowRight" ? "nextElementSibling" : "previousElementSibling";
      let sibling = e.currentTarget[dir];
      while (sibling && sibling.getAttribute && sibling.getAttribute("role") !== "tab") {
        sibling = sibling[dir];
      }
      if (sibling) {
        sibling.focus();
        const v = sibling.getAttribute("data-tab-value");
        if (v) setValue(v);
      }
    } else if (e.key === "Home") {
      e.preventDefault();
      const parent = e.currentTarget.parentElement;
      if (!parent) return;
      const first = parent.querySelector('[role="tab"]');
      if (first) {
        first.focus();
        const v = first.getAttribute("data-tab-value");
        if (v) setValue(v);
      }
    } else if (e.key === "End") {
      e.preventDefault();
      const parent = e.currentTarget.parentElement;
      if (!parent) return;
      const tabs = parent.querySelectorAll('[role="tab"]');
      const last = tabs[tabs.length - 1];
      if (last) {
        last.focus();
        const v = last.getAttribute("data-tab-value");
        if (v) setValue(v);
      }
    }
  };

  return (
    <button
      ref={ref}
      id={id}
      role="tab"
      aria-selected={selected}
      aria-controls={panelId}
      data-tab-value={String(value)}
      tabIndex={selected ? 0 : -1}
      className={cn(
        "inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1 text-sm font-medium transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
        selected ? "bg-background text-foreground shadow" : "text-muted-foreground hover:bg-muted/50",
        className
      )}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      {...props}
    >
      {children}
    </button>
  );
});
TabsTrigger.displayName = "TabsTrigger";

/* TabsContent: panel that shows when its value matches active value */
const TabsContent = React.forwardRef(({ value, className, children, ...props }, ref) => {
  const { activeValue } = React.useContext(TabsContext);
  const selected = String(activeValue) === String(value);
  const panelId = `panel-${sanitize(value)}`;
  const tabId = `tab-${sanitize(value)}`;

  // We hide with `hidden` + not render children if not selected (optional)
  return (
    <div
      ref={ref}
      role="tabpanel"
      id={panelId}
      aria-labelledby={tabId}
      hidden={!selected}
      className={cn(selected ? "block" : "hidden", "mt-2", className)}
      {...props}
    >
      {selected ? children : null}
    </div>
  );
});
TabsContent.displayName = "TabsContent";

/* Exports */
export { Tabs, TabsList, TabsTrigger, TabsContent };
