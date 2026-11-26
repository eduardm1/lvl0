import Link from "next/link";
import { Logo } from "@/components/brand/logo";

/** The header of the inner pages (questionnaire, privacy): the logo, and the way back to the landing. */
export function PageHeader() {
  return (
    <header className="bg-ink text-white">
      <div className="mx-auto flex h-[72px] max-w-[1040px] items-center justify-between gap-4 px-4 sm:px-8">
        <Link href="/" className="flex items-center gap-4">
          <Logo className="text-[34px]" />
          <span className="hidden text-sm leading-tight text-dim sm:block">
            Academie de esports · 7–17&nbsp;ani
            <br />
            Se pregătește în Iași
          </span>
        </Link>
        <Link href="/" className="border-b-2 border-white pb-0.5 text-[15px] font-semibold whitespace-nowrap hover:text-signal">
          Înapoi la pagină
        </Link>
      </div>
    </header>
  );
}
