import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { ArrowUpRight, Download } from "lucide-react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "solid" | "outline";

const base =
  "group/btn btn-fill inline-flex h-13 shrink-0 items-center justify-center gap-3 rounded-full px-7 text-[0.74rem] font-medium uppercase tracking-[0.17em] whitespace-nowrap transition-colors duration-500 ease-expo lang-ar:text-[0.95rem] lang-ar:font-medium disabled:pointer-events-none disabled:opacity-50";

const variants: Record<Variant, string> = {
  primary: "bg-accent text-on-accent [--btn-fill:var(--ink)] hover:text-bg focus-visible:text-bg",
  solid: "bg-ink text-bg [--btn-fill:var(--accent)] hover:text-on-accent focus-visible:text-on-accent",
  outline:
    "border border-line-strong text-ink [--btn-fill:var(--ink)] hover:border-ink hover:text-bg focus-visible:border-ink focus-visible:text-bg",
};

type Common = {
  variant?: Variant;
  icon?: "arrow" | "download" | "none";
  className?: string;
  children: ReactNode;
};

function Inner({ icon, children }: { icon: Common["icon"]; children: ReactNode }) {
  return (
    <>
      <span>{children}</span>
      {icon === "arrow" && (
        <ArrowUpRight
          aria-hidden
          strokeWidth={1.6}
          className="size-4 transition-transform duration-500 ease-expo group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 rtl:-scale-x-100 rtl:group-hover/btn:-translate-x-0.5"
        />
      )}
      {icon === "download" && <Download aria-hidden strokeWidth={1.6} className="size-4" />}
    </>
  );
}

type LinkProps = Common & { href: string; external?: boolean } & Omit<ComponentProps<"a">, "href" | "className" | "children">;

/** Internal routes use next/link; tel:, mailto:, files and external URLs use a plain anchor. */
export function ButtonLink({ href, variant = "primary", icon = "arrow", className, children, external, ...rest }: LinkProps) {
  const cls = cn(base, variants[variant], className);
  const plain = external || /^(https?:|mailto:|tel:)/.test(href) || /\.[a-z0-9]+$/i.test(href);
  if (plain) {
    const newTab = external || href.startsWith("http");
    return (
      <a href={href} className={cls} {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...rest}>
        <Inner icon={icon}>{children}</Inner>
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...rest}>
      <Inner icon={icon}>{children}</Inner>
    </Link>
  );
}

type ButtonProps = Common & Omit<ComponentProps<"button">, "className" | "children">;

export function Button({ variant = "primary", icon = "arrow", className, children, type = "button", ...rest }: ButtonProps) {
  return (
    <button type={type} className={cn(base, variants[variant], className)} {...rest}>
      <Inner icon={icon}>{children}</Inner>
    </button>
  );
}

/** Quiet text link with an animated underline and arrow. */
export function TextLink({
  href,
  children,
  className,
  ...rest
}: { href: string; children: ReactNode; className?: string } & Omit<ComponentProps<"a">, "href" | "className" | "children">) {
  const cls = cn(
    "group/link inline-flex items-center gap-2 text-[0.78rem] font-medium uppercase tracking-[0.16em] text-ink lang-ar:text-[0.95rem]",
    className,
  );
  const body = (
    <>
      <span className="link-underline pb-1">{children}</span>
      <ArrowUpRight
        aria-hidden
        strokeWidth={1.6}
        className="size-4 text-accent transition-transform duration-500 ease-expo group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 rtl:-scale-x-100 rtl:group-hover/link:-translate-x-0.5"
      />
    </>
  );
  if (/^(https?:|mailto:|tel:)/.test(href)) {
    return (
      <a href={href} className={cls} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...rest}>
        {body}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...rest}>
      {body}
    </Link>
  );
}
