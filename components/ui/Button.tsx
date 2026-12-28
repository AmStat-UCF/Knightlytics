import Link from "next/link";
import type { ReactNode } from "react";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "outline";
  size?: "md" | "lg";
  className?: string;
  /** Open the link in a new browser tab (use for outside sites like the Google Forms) */
  newTab?: boolean;
};

/** A link styled as a button. "primary" = filled with the accent color, "outline" = bordered. */
export default function Button({
  href,
  children,
  variant = "primary",
  size = "md",
  className = "",
  newTab = false,
}: ButtonProps) {
  const base = "inline-flex min-h-11 items-center justify-center whitespace-nowrap rounded-lg font-bold transition-colors";
  const sizes = { md: "px-5 py-2.5 text-[15px]", lg: "px-7 py-4 text-base" };
  const variants = {
    primary: "bg-accent text-accent-ink hover:bg-accent-hover",
    outline: "border border-muted/40 text-text hover:border-accent hover:text-accent",
  };
  const classes = `${base} ${sizes[size]} ${variants[variant]} ${className}`;

  // Links to pages on this site (start with "/") use Next's <Link> for fast page changes.
  // Everything else (#sections, mailto:, other websites) is a normal <a>.
  if (href.startsWith("/") && !newTab) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }
  // rel="noopener noreferrer": the new tab can't reach back and control this page
  // (window.opener), and the other site isn't told which page sent the visitor.
  const tabProps = newTab ? { target: "_blank", rel: "noopener noreferrer" } : {};
  return (
    <a href={href} className={classes} {...tabProps}>
      {children}
    </a>
  );
}
