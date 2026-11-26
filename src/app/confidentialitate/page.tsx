import type { Metadata } from "next";
import { PageHeader } from "@/components/site/page-header";
import { FOUNDER } from "@/content/founder";

export const metadata: Metadata = {
  title: "Confidențialitate",
  alternates: { canonical: "/confidentialitate" },
  openGraph: { url: "/confidentialitate", title: "Confidențialitate — LVL 0", images: ["/og.png"] },
  description: "Ce date strânge chestionarul LVL 0, de ce și cât timp le păstrăm.",
};

// CIORNĂ: text de lucru, de verificat de un jurist înainte de lansare (operator de date, temei legal, DPO, cookies).
// TODO(fondator): adresa de contact (FOUNDER.email) și împuternicitul / locul de stocare, după ce alegem store-ul real.

const H2 = "mt-10 mb-3 text-2xl leading-tight font-semibold tracking-[-0.02em]";
const P = "mb-3 text-[17px] leading-relaxed text-pretty text-copy";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-white text-ink">
      <PageHeader />
      <main className="mx-auto max-w-[760px] px-4 pt-10 pb-24 sm:px-8 sm:pt-14">
        <h1 className="font-display text-[44px] leading-[1.05] font-black uppercase sm:text-6xl">Confidențialitate</h1>

        <h2 className={H2}>Cine strânge datele</h2>
        <p className={P}>
          LVL&nbsp;0, o academie de esports pe care o pregătim în Iași. Răspunde de date {FOUNDER.name}, fondator.
          {FOUNDER.email ? (
            <>
              {" "}
              Ne poți scrie la{" "}
              <a href={`mailto:${FOUNDER.email}`} className="border-b-2 border-ink font-semibold text-ink">
                {FOUNDER.email}
              </a>
              .
            </>
          ) : null}
        </p>

        <h2 className={H2}>Ce strângem și de ce</h2>
        <p className={P}>
          Răspunsurile tale la chestionar: ce format, program și preț ți s-ar potrivi, ce te interesează și ce te îngrijorează. Le folosim
          doar agregat, ca să construim oferta academiei.
        </p>
        <p className={P}>
          Răspunsurile se salvează pe măsură ce completezi, sub un identificator anonim, generat la întâmplare. Păstrăm și chestionarele
          neterminate, pentru că și răspunsurile parțiale ne ajută să înțelegem ce contează pentru părinți și unde e chestionarul prea lung.
        </p>
        <p className={P}>Notăm momentul în care ai început și pagina din care ai venit. Nu păstrăm adresa IP și nici date despre dispozitivul tău.</p>

        <h2 className={H2}>Nimic despre copil</h2>
        <p className={P}>
          Nu cerem numele copilului, clasa sau alte date care îl pot identifica. Întrebăm doar vârsta și, opțional, școala, ca să alegem
          locul sălii.
        </p>

        <h2 className={H2}>Emailul, doar cu acordul tău</h2>
        <p className={P}>
          Emailul e opțional. Îl păstrăm numai dacă bifezi acordul separat și îl folosim doar ca să te anunțăm despre deschiderea academiei.
          Fără bifă, adresa nu e trimisă și nu e salvată.
        </p>

        <h2 className={H2}>Cât timp păstrăm datele</h2>
        <p className={P}>Până la lansarea academiei, dar nu mai mult de 12 luni. După aceea le ștergem sau le păstrăm doar ca statistici, fără email.</p>

        <h2 className={H2}>Ștergere la cerere</h2>
        <p className={P}>
          Poți cere oricând să-ți ștergem emailul și răspunsurile legate de el.
          {FOUNDER.email ? " Scrie-ne la adresa de mai sus." : ""}
        </p>
      </main>
    </div>
  );
}
