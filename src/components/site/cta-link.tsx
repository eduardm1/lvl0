"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useQuestionnaireHref } from "@/components/home/path-selection";
import { QUESTIONNAIRE_CTA } from "@/content/levels";
import { cn } from "@/lib/utils";

interface CtaLinkProps extends Omit<React.ComponentProps<typeof Link>, "href"> {
  size?: "default" | "compact";
}

/** The yellow signal button: the one primary style. It always leads to the parent questionnaire. */
export function CtaLink({ children = QUESTIONNAIRE_CTA, size = "default", className, ...props }: CtaLinkProps) {
  const href = useQuestionnaireHref();
  return (
    <Link
      href={href}
      {...props}
      className={cn(
        "group inline-flex items-center gap-2 bg-signal font-semibold whitespace-nowrap text-ink transition-[background-color,transform] hover:bg-[#ffd76b] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-white active:translate-y-px",
        size === "default" ? "px-5 py-4 text-[17px] sm:px-6 sm:py-[18px] sm:text-lg" : "px-5 py-2.5 text-base",
        className,
      )}
    >
      {children}
      <ArrowRight aria-hidden className={cn("cta-arrow", size === "default" ? "size-5" : "size-4")} />
    </Link>
  );
}
