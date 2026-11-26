"use client";

import Link from "next/link";
import { useQuestionnaireHref } from "@/components/home/path-selection";
import { cn } from "@/lib/utils";

/** Secondary, text-only link to the questionnaire (the yellow button stays the one primary style). */
export function QuestionnaireTextLink({ className, ...props }: Omit<React.ComponentProps<typeof Link>, "href">) {
  const href = useQuestionnaireHref();
  return <Link href={href} {...props} className={cn("border-b-2 border-current pb-0.5 font-semibold whitespace-nowrap", className)} />;
}
