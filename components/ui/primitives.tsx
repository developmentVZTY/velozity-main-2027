import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Solid north-east arrow used on every call to action in the reference. */
export function ArrowUpRight({ className, size = 14 }: { className?: string; size?: number }) {
  return (
    <svg className={cn("btn-arrow shrink-0", className)} width={size} height={size} viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path d="M1.5 12.5 11 3M3.2 2.2h8.6v8.6" stroke="currentColor" strokeWidth="1.9" strokeLinecap="square" />
    </svg>
  );
}

const variants = {
  primary: "bg-brand text-white hover:bg-brand-deep",
  outline: "border border-brand/50 text-brand hover:border-brand hover:bg-brand hover:text-white",
  white: "bg-white text-night hover:bg-blush",
  whiteBrand: "bg-white text-brand hover:bg-blush",
  ghost: "border border-white/60 text-white hover:bg-white hover:text-brand",
} as const;

type ButtonProps = Omit<ComponentProps<typeof Link>, "children"> & {
  variant?: keyof typeof variants;
  size?: "md" | "lg";
  arrow?: boolean;
  children: ReactNode;
};

export function Button({ variant = "primary", size = "md", arrow, className, children, ...rest }: ButtonProps) {
  return (
    <Link
      {...rest}
      data-track="cta_click"
      className={cn("btn-base", variants[variant], size === "md" ? "h-10 px-6 text-[14px] font-medium" : "h-12 px-7 text-[16px] font-semibold", className)}
    >
      {children}
      {arrow && <ArrowUpRight />}
    </Link>
  );
}

export function Pill({ children, dark, className }: { children: ReactNode; dark?: boolean; className?: string }) {
  return <span className={cn("pill", dark && "pill-on-dark", className)}>{children}</span>;
}

type HeadingProps = {
  label: string;
  title: ReactNode;
  text?: ReactNode;
  tone?: "light" | "brand" | "dark";
  className?: string;
  textWidth?: string;
  id?: string;
};

/** Centred pill + heading + lead, the opening of most sections. */
export function SectionHeading({ label, title, text, tone = "light", className, textWidth = "max-w-[700px]", id }: HeadingProps) {
  return (
    <div className={cn("flex flex-col items-center text-center", className)} data-reveal>
      <Pill dark={tone === "dark"}>{label}</Pill>
      <h2 id={id} className={cn("type-section mt-5", tone === "light" ? "text-ink" : "text-white")}>{title}</h2>
      {text && <p className={cn("type-lead mt-5", textWidth, tone === "light" ? "text-muted" : "text-white")}>{text}</p>}
    </div>
  );
}
