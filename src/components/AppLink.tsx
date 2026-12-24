interface AppLinkProps {
  href: string;
  onOpen: () => void;
  className?: string;
  style?: React.CSSProperties;
  label?: string;
  children: React.ReactNode;
}

/** A real link which switches view without reloading. */
export function AppLink({ href, onOpen, className, style, label, children }: AppLinkProps) {
  return (
    <a
      href={href}
      onClick={(e) => {
        // Leave new-tab and new-window clicks to the browser.
        if (e.metaKey || e.ctrlKey || e.shiftKey) return;
        e.preventDefault();
        onOpen();
      }}
      className={className}
      style={style}
      aria-label={label}
      title={label}
    >
      {children}
    </a>
  );
}
