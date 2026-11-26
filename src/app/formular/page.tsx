import type { Metadata } from "next";
import { QuestionnaireForm } from "@/components/formular/questionnaire-form";
import { PageHeader } from "@/components/site/page-header";

export const metadata: Metadata = {
  title: "Chestionar pentru părinți",
  alternates: { canonical: "/formular" },
  openGraph: { url: "/formular", title: "Chestionar pentru părinți — LVL 0", images: ["/og.png"] },
  description:
    "Spune-ne ce format, program și preț ar avea sens pentru o academie de esports pentru copii de 7–17 ani, în Iași. Nu cerem date despre copil.",
};

export default function QuestionnairePage() {
  return (
    <div className="min-h-screen bg-white text-ink">
      <PageHeader />
      <main>
        <QuestionnaireForm />
      </main>
    </div>
  );
}
