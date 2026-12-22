import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Variant = "brand" | "accent" | "ghost" | "light";
type Common = {
  variant?: Variant;
  size?: "md" | "sm";
  /** the round arrow at the end of the button */
  arrow?: boolean;
  className?: string;
  children: ReactNode;
};

const variants: Record<Variant, string> = { brand: "", accent: "btn--accent", ghost: "btn--ghost", light: "btn--light" };

const classes = ({ variant = "brand", size = "md", arrow = true, className }: Omit<Common, "children">) =>
  cn("btn", variants[variant], size === "sm" && "btn--sm", !arrow && "btn--plain", className);

function Inner({ arrow, children }: { arrow: boolean; children: ReactNode }) {
  return (
    <>
      <span>{children}</span>
      {arrow && (
        <span aria-hidden className="btn__dot">
          <ArrowUpRight strokeWidth={2} className="size-[1.05em] rtl:-scale-x-100" />
        </span>
      )}
    </>
  );
}

type LinkProps = Common & { href: string; external?: boolean } & Omit<ComponentProps<"a">, "href" | "className" | "children">;

/** Internal routes use next/link; tel:, mailto:, files and external addresses use a plain anchor. */
export function ButtonLink({ href, variant, size, arrow = true, className, children, external, ...rest }: LinkProps) {
  const cls = classes({ variant, size, arrow, className });
  const plain = external || /^(https?:|mailto:|tel:)/.test(href) || /\.[a-z0-9]+$/i.test(href);
  if (plain) {
    const newTab = external || href.startsWith("http");
    return (
      <a href={href} className={cls} {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...rest}>
        <Inner arrow={arrow}>{children}</Inner>
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...rest}>
      <Inner arrow={arrow}>{children}</Inner>
    </Link>
  );
}

type ButtonProps = Common & Omit<ComponentProps<"button">, "className" | "children">;

export function Button({ variant, size, arrow = true, className, children, type = "button", ...rest }: ButtonProps) {
  return (
    <button type={type} className={classes({ variant, size, arrow, className })} {...rest}>
      <Inner arrow={arrow}>{children}</Inner>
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
  const cls = cn("group/link inline-flex items-center gap-2 text-[0.92rem] font-semibold text-ink", className);
  const body = (
    <>
      <span className="link-underline pb-0.5">{children}</span>
      <ArrowUpRight
        aria-hidden
        strokeWidth={2}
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
