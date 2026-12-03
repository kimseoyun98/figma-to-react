import * as React from "react";
import { cn } from "../../lib/utils";
import { ChevronDownIcon } from "./icons";

/**
 * NavigationMenu — P.V UI Kit Navigation Menu 컴포넌트 (Page `2047:14828`)
 *
 * Figma 스펙:
 * - `NavigationMenu` (`2078:525`): `h-2xl` (32px), `gap-0`
 * - `NavigationMenuTrigger` (`2078:550` Navigation Menu Button): `h-2xl` (32px), `px-xs` (8px), `gap-xs` (8px), `rounded-radius` (10px), `text-sm font-medium leading-5` (14/20px w500)
 *   - Default (`2078:551`): 투명 배경
 *   - Hover & Active (`2078:556`): `bg-muted` (#f5f5f5)
 *   - Focus (`2078:561`): `bg-muted ring-2 ring-ring` (#d4d4d4)
 * - `NavigationMenuContent` (`2078:622` Dropdown Menu): `p-xs` (8px), `rounded-radius` (10px), `border border-border`, `bg-popover`, `shadow-md`, `mt-xs` (8px)
 * - `NavigationMenuLink` (`2078:589` Navigation Menu Item): `px-xs py-[5.5px]`, `gap-xs` (8px), `rounded-radius` (10px)
 *   - Line 1 (Title): `text-sm font-medium leading-5 text-foreground` (14/20px w500)
 *   - Line 2 (Description): `text-sm font-normal leading-5 text-muted-foreground` (14/20px w400)
 *
 * ### 상태 진리표 (Button / Item Truth Table)
 * | State          | Background  | Ring                  | Text              |
 * |----------------|-------------|-----------------------|-------------------|
 * | Default        | transparent | none                  | `text-foreground` |
 * | Hover & Active | `bg-muted`  | none                  | `text-foreground` |
 * | Focus          | `bg-muted`  | `ring-2 ring-ring`    | `text-foreground` |
 */

export type NavigationMenuVisualState = "default" | "active" | "focus";

interface NavigationMenuContextValue {
  activeValue: string | null;
  setActiveValue: (value: string | null) => void;
}

const NavigationMenuContext = React.createContext<NavigationMenuContextValue | null>(null);

interface NavigationMenuItemContextValue {
  value: string;
}

const NavigationMenuItemContext = React.createContext<NavigationMenuItemContextValue | null>(null);

export interface NavigationMenuProps
  extends Omit<React.HTMLAttributes<HTMLElement>, "defaultValue"> {
  viewport?: boolean;
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (value: string | null) => void;
}

export const NavigationMenu = React.forwardRef<HTMLElement, NavigationMenuProps>(
  ({ className, value, defaultValue = null, onValueChange, children, ...props }, ref) => {
    const [internalValue, setInternalValue] = React.useState<string | null>(defaultValue);
    const navRef = React.useRef<HTMLElement | null>(null);
    React.useImperativeHandle(ref, () => navRef.current as HTMLElement);

    const activeValue = value !== undefined ? value : internalValue;

    const setActiveValue = React.useCallback(
      (next: string | null) => {
        if (value === undefined) {
          setInternalValue(next);
        }
        onValueChange?.(next);
      },
      [value, onValueChange]
    );

    React.useEffect(() => {
      if (activeValue === null) return;
      const onPointerDown = (e: MouseEvent) => {
        if (navRef.current && !navRef.current.contains(e.target as Node)) {
          setActiveValue(null);
        }
      };
      const onKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape") {
          setActiveValue(null);
        }
      };
      document.addEventListener("mousedown", onPointerDown);
      document.addEventListener("keydown", onKeyDown);
      return () => {
        document.removeEventListener("mousedown", onPointerDown);
        document.removeEventListener("keydown", onKeyDown);
      };
    }, [activeValue, setActiveValue]);

    return (
      <NavigationMenuContext.Provider value={{ activeValue, setActiveValue }}>
        <nav
          ref={navRef}
          aria-label="Main Navigation"
          data-slot="navigation-menu"
          data-node-id="2078:525"
          className={cn(
            "relative z-10 inline-flex max-w-max items-center select-none",
            className
          )}
          {...props}
        >
          {children}
        </nav>
      </NavigationMenuContext.Provider>
    );
  }
);
NavigationMenu.displayName = "NavigationMenu";

export const NavigationMenuList = React.forwardRef<
  HTMLUListElement,
  React.HTMLAttributes<HTMLUListElement>
>(({ className, ...props }, ref) => (
  <ul
    ref={ref}
    data-slot="navigation-menu-list"
    className={cn(
      "group flex h-2xl list-none items-center gap-0",
      className
    )}
    {...props}
  />
));
NavigationMenuList.displayName = "NavigationMenuList";

export interface NavigationMenuItemProps
  extends React.LiHTMLAttributes<HTMLLIElement> {
  value?: string;
}

export const NavigationMenuItem = React.forwardRef<
  HTMLLIElement,
  NavigationMenuItemProps
>(({ className, value, children, ...props }, ref) => {
  const generatedId = React.useId();
  const itemValue = value ?? generatedId;

  return (
    <NavigationMenuItemContext.Provider value={{ value: itemValue }}>
      <li
        ref={ref}
        data-slot="navigation-menu-item"
        className={cn("relative", className)}
        {...props}
      >
        {children}
      </li>
    </NavigationMenuItemContext.Provider>
  );
});
NavigationMenuItem.displayName = "NavigationMenuItem";

export interface NavigationMenuTriggerProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  showChevron?: boolean;
  isOpen?: boolean;
  /** 정적 미리보기용 상태 강제 지정 (Figma `State`) */
  visualState?: NavigationMenuVisualState;
}

export const NavigationMenuTrigger = React.forwardRef<
  HTMLButtonElement,
  NavigationMenuTriggerProps
>(
  (
    {
      className,
      children,
      leftIcon,
      rightIcon,
      showChevron = true,
      isOpen: controlledOpen,
      visualState,
      onClick,
      ...props
    },
    ref
  ) => {
    const navCtx = React.useContext(NavigationMenuContext);
    const itemCtx = React.useContext(NavigationMenuItemContext);

    const contextOpen =
      navCtx && itemCtx ? navCtx.activeValue === itemCtx.value : false;
    const isOpen = controlledOpen !== undefined ? controlledOpen : contextOpen;
    const isActiveStyle =
      visualState === "active" || visualState === "focus" || isOpen;

    return (
      <button
        ref={ref}
        type="button"
        aria-expanded={isOpen}
        data-slot="navigation-menu-trigger"
        data-state={isOpen ? "open" : "closed"}
        data-node-id="2078:550"
        className={cn(
          "group inline-flex h-2xl w-max cursor-pointer items-center justify-center gap-xs rounded-radius px-xs text-sm font-medium leading-5 text-foreground outline-none transition-colors duration-150",
          "hover:bg-muted focus-visible:bg-muted focus-visible:ring-2 focus-visible:ring-ring",
          "disabled:pointer-events-none disabled:opacity-50",
          isActiveStyle && "bg-muted",
          visualState === "focus" && "ring-2 ring-ring",
          className
        )}
        onClick={(e) => {
          if (controlledOpen === undefined && navCtx && itemCtx) {
            navCtx.setActiveValue(contextOpen ? null : itemCtx.value);
          }
          onClick?.(e);
        }}
        {...props}
      >
        {leftIcon && (
          <span className="flex size-md shrink-0 items-center justify-center text-foreground">
            {leftIcon}
          </span>
        )}
        <span>{children}</span>
        {rightIcon ? (
          <span className="flex size-md shrink-0 items-center justify-center text-foreground">
            {rightIcon}
          </span>
        ) : showChevron ? (
          <ChevronDownIcon
            size={16}
            aria-hidden="true"
            className={cn(
              "shrink-0 text-foreground transition-transform duration-150",
              isOpen && "rotate-180"
            )}
          />
        ) : null}
      </button>
    );
  }
);
NavigationMenuTrigger.displayName = "NavigationMenuTrigger";

export interface NavigationMenuContentProps
  extends React.HTMLAttributes<HTMLDivElement> {
  isOpen?: boolean;
  align?: "start" | "center" | "end";
  /** 문서/갤러리 정적 미리보기용 흐름 배치 */
  inline?: boolean;
}

export const NavigationMenuContent = React.forwardRef<
  HTMLDivElement,
  NavigationMenuContentProps
>(
  (
    {
      className,
      isOpen: controlledOpen,
      align = "start",
      inline = false,
      children,
      ...props
    },
    ref
  ) => {
    const navCtx = React.useContext(NavigationMenuContext);
    const itemCtx = React.useContext(NavigationMenuItemContext);

    const contextOpen =
      navCtx && itemCtx ? navCtx.activeValue === itemCtx.value : false;
    const isOpen =
      inline || (controlledOpen !== undefined ? controlledOpen : contextOpen);

    if (!isOpen) return null;

    return (
      <div
        ref={ref}
        data-slot="navigation-menu-content"
        data-state={isOpen ? "open" : "closed"}
        data-node-id="2078:622"
        className={cn(
          "rounded-radius border border-border bg-popover p-xs text-popover-foreground shadow-md",
          !inline && [
            "absolute top-full z-50 mt-xs",
            align === "start" && "left-0",
            align === "center" && "left-1/2 -translate-x-1/2",
            align === "end" && "right-0",
          ],
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);
NavigationMenuContent.displayName = "NavigationMenuContent";

export interface NavigationMenuLinkProps
  extends Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "title"> {
  active?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  title?: React.ReactNode;
  description?: React.ReactNode;
  /** 드롭다운 내부 항목(`item`) vs 상단 바 링크(`button`) */
  variant?: "button" | "item";
  /** 정적 미리보기용 상태 강제 지정 (Figma `State`) */
  visualState?: NavigationMenuVisualState;
}

export const NavigationMenuLink = React.forwardRef<
  HTMLAnchorElement,
  NavigationMenuLinkProps
>(
  (
    {
      className,
      active = false,
      leftIcon,
      rightIcon,
      title,
      description,
      variant,
      visualState,
      children,
      ...props
    },
    ref
  ) => {
    const isItem = variant === "item" || Boolean(title || description);
    const isActiveStyle =
      active || visualState === "active" || visualState === "focus";

    if (isItem) {
      return (
        <a
          ref={ref}
          data-slot="navigation-menu-link"
          data-active={active}
          data-node-id="2078:589"
          className={cn(
            "group flex cursor-pointer items-start gap-xs rounded-radius px-xs py-[5.5px] text-sm select-none outline-none transition-colors duration-150",
            "hover:bg-muted focus-visible:bg-muted focus-visible:ring-2 focus-visible:ring-ring",
            isActiveStyle && "bg-muted",
            visualState === "focus" && "ring-2 ring-ring",
            className
          )}
          {...props}
        >
          {leftIcon && (
            <span className="mt-[2px] flex size-md shrink-0 items-center justify-center text-foreground">
              {leftIcon}
            </span>
          )}
          <div className="flex min-w-0 flex-1 flex-col gap-0">
            <span className="text-sm font-medium leading-5 text-foreground">
              {title ?? children}
            </span>
            {description && (
              <span className="text-sm font-normal leading-5 text-muted-foreground">
                {description}
              </span>
            )}
          </div>
          {rightIcon && (
            <span className="mt-[2px] flex size-md shrink-0 items-center justify-center text-foreground">
              {rightIcon}
            </span>
          )}
        </a>
      );
    }

    return (
      <a
        ref={ref}
        data-slot="navigation-menu-link"
        data-active={active}
        data-node-id="2078:550"
        className={cn(
          "group inline-flex h-2xl w-max cursor-pointer items-center justify-center gap-xs rounded-radius px-xs text-sm font-medium leading-5 text-foreground outline-none transition-colors duration-150",
          "hover:bg-muted focus-visible:bg-muted focus-visible:ring-2 focus-visible:ring-ring",
          isActiveStyle && "bg-muted",
          visualState === "focus" && "ring-2 ring-ring",
          className
        )}
        {...props}
      >
        {leftIcon && (
          <span className="flex size-md shrink-0 items-center justify-center text-foreground">
            {leftIcon}
          </span>
        )}
        <span>{children}</span>
        {rightIcon && (
          <span className="flex size-md shrink-0 items-center justify-center text-foreground">
            {rightIcon}
          </span>
        )}
      </a>
    );
  }
);
NavigationMenuLink.displayName = "NavigationMenuLink";
