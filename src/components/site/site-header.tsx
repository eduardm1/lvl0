import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { QuestionnaireTextLink } from "./questionnaire-text-link";

const NAV = [
  { href: "#drumuri", label: "Cele patru drumuri" },
  { href: "#grupe", label: "Grupe și antrenamente" },
];

export function SiteHeader() {
  return (
    <header className="flex h-[84px] items-center gap-3 px-4 text-white sm:px-14 lg:px-[calc(56*var(--hu2))]">
      <Link href="/" className="flex items-center gap-3 sm:gap-[18px] xl:mr-12">
        <Logo className="text-[34px] sm:text-[40px]" />
        <span className="hidden text-xs leading-tight whitespace-nowrap text-dim min-[430px]:block sm:text-sm">
          Academie de esports · 7–17&nbsp;ani
          <br />
          Se pregătește în Iași
        </span>
      </Link>
      <nav aria-label="Meniu principal" className="hidden items-center gap-7 font-medium xl:flex">
        {NAV.map((item) => (
          <a key={item.href} href={item.href} className="hover:text-signal">
            {item.label}
          </a>
        ))}
      </nav>
      <QuestionnaireTextLink className="ml-auto border-b-0 pb-0 underline decoration-2 underline-offset-[6px] hover:text-signal">
        Chestionarul
      </QuestionnaireTextLink>
    </header>
  );
}
