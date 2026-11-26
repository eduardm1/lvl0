"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { FormProvider, useForm, useWatch, type Resolver } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { AGES, AGES_ID, fieldIds, INTRO, PRICE_IDS, SCREENER_ID, SCREENER_NO, SECTIONS, type Answers } from "@/content/questionnaire";
import { cleanAnswers, formSchema, type Payload } from "@/lib/questionnaire-schema";
import { ProgressTrack } from "./progress-track";
import { QuestionField } from "./question-field";

const ANSWERS_KEY = "lvl0-chestionar";
const SESSION_KEY = "lvl0-chestionar-sesiune";
const ENDPOINT = "/api/raspuns";

type View = "intro" | "screened" | "done" | (string & {});

const PRIMARY = "h-14 rounded-none bg-signal px-7 text-lg font-semibold text-ink hover:bg-[#ffd76b] focus-visible:ring-0 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-path-t";
const QUIET = "h-14 rounded-none px-4 text-[17px] font-semibold text-ink underline decoration-2 underline-offset-4 hover:bg-muted";
const H1 = "font-display text-[44px] leading-[1.05] font-black uppercase sm:text-6xl";

/** A soft nudge, never a block: the four prices usually go up from the first question to the fourth. */
function PriceOrderHint({ values }: { values: Answers }) {
  const prices = PRICE_IDS.map((id) => values[id]).filter((value): value is number => typeof value === "number");
  const ascending = prices.every((price, i) => i === 0 || price >= prices[i - 1]);
  if (prices.length < 2 || ascending) return null;
  return (
    <p role="status" className="-mt-4 border-l-4 border-path-m pl-3 text-[15px] leading-normal text-copy">
      De obicei, prețurile cresc de la prima întrebare la a patra. Dacă așa ai vrut să le treci, mergi mai departe.
    </p>
  );
}

function ShareLanding() {
  const [copied, setCopied] = useState(false);
  const share = async () => {
    const url = window.location.origin;
    if (navigator.share) {
      await navigator.share({ title: "LVL 0", url }).catch(() => undefined);
      return;
    }
    await navigator.clipboard.writeText(url).catch(() => undefined);
    setCopied(true);
  };
  return (
    <div className="flex flex-wrap items-center gap-4">
      <Button type="button" onClick={share} className={PRIMARY}>
        Trimite pagina altui părinte
      </Button>
      <p aria-live="polite" className="text-[15px] text-muted-foreground">
        {copied ? "Linkul a fost copiat." : ""}
      </p>
    </div>
  );
}

/** The whole questionnaire: one form, one section per step, saved as it is filled in. */
export function QuestionnaireForm() {
  const form = useForm<Answers>({ resolver: zodResolver(formSchema) as unknown as Resolver<Answers>, defaultValues: {} });
  const values = useWatch({ control: form.control }) as Answers;
  const [view, setView] = useState<View>("intro");
  const [failed, setFailed] = useState(false);
  const [resumed, setResumed] = useState(false);
  const sessionId = useRef("");
  const lastStep = useRef(0);
  const finished = useRef(false);
  const top = useRef<HTMLDivElement>(null);

  const sections = SECTIONS.filter((section) => !section.when || section.when(values));
  const currentIndex = sections.findIndex((section) => section.id === view);
  const current = currentIndex === -1 ? null : sections[currentIndex];

  const body = useCallback(
    (event: Payload["event"], extra: Partial<Payload> = {}) =>
      JSON.stringify({ id: sessionId.current, event, lastStep: lastStep.current, answers: cleanAnswers(form.getValues()), ...extra }),
    [form],
  );
  const save = useCallback(
    (event: Payload["event"], extra?: Partial<Payload>) =>
      fetch(ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json" }, body: body(event, extra), keepalive: true }).catch(() => null),
    [body],
  );

  // Restore a refreshed session, open a new anonymous one otherwise, and prefill the age from ?varsta=.
  useEffect(() => {
    const restore = () => {
      const saved = window.sessionStorage.getItem(ANSWERS_KEY);
      if (saved) {
        try {
          const state = JSON.parse(saved) as { answers: Answers; view: View; lastStep: number };
          form.reset(state.answers);
          lastStep.current = state.lastStep ?? 0;
          setResumed(lastStep.current > 0);
          setView(state.view === "done" ? "intro" : state.view);
        } catch {
          window.sessionStorage.removeItem(ANSWERS_KEY);
        }
      }
      const age = Number(new URLSearchParams(window.location.search).get("varsta"));
      const prefill = AGES.includes(age) ? age : undefined;
      if (prefill !== undefined && !Array.isArray(form.getValues(AGES_ID))) form.setValue(AGES_ID, [prefill]);

      const known = window.sessionStorage.getItem(SESSION_KEY);
      if (known) {
        sessionId.current = known;
        return;
      }
      sessionId.current = window.crypto.randomUUID();
      window.sessionStorage.setItem(SESSION_KEY, sessionId.current);
      let referrer: string | undefined;
      try {
        referrer = document.referrer ? new URL(document.referrer).pathname.slice(0, 200) : undefined;
      } catch {
        referrer = undefined;
      }
      void save("start", { varsta: prefill, referrer });
    };
    restore();
  }, [form, save]);

  // Keep answers across a refresh, and save them to the server about two seconds after the last change.
  useEffect(() => {
    let timer = 0;
    const unsubscribe = form.subscribe({
      formState: { values: true },
      callback: ({ values: latest }) => {
        if (finished.current) return;
        window.sessionStorage.setItem(ANSWERS_KEY, JSON.stringify({ answers: latest, view, lastStep: lastStep.current }));
        window.clearTimeout(timer);
        timer = window.setTimeout(() => void save("save"), 2000);
      },
    });
    return () => {
      window.clearTimeout(timer);
      unsubscribe();
    };
  }, [form, save, view]);

  // A last save when the page is closed or hidden; sendBeacon survives the unload.
  useEffect(() => {
    const flush = () => {
      if (finished.current || !sessionId.current) return;
      navigator.sendBeacon(ENDPOINT, new Blob([body("save")], { type: "application/json" }));
    };
    const onVisibility = () => {
      if (document.visibilityState === "hidden") flush();
    };
    window.addEventListener("pagehide", flush);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      window.removeEventListener("pagehide", flush);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [body]);

  const go = (next: View) => {
    setView(next);
    window.sessionStorage.setItem(ANSWERS_KEY, JSON.stringify({ answers: form.getValues(), view: next, lastStep: lastStep.current }));
    top.current?.scrollIntoView({ block: "start" });
  };

  const next = async () => {
    if (!current) return;
    const valid = await form.trigger(current.questions.flatMap(fieldIds));
    if (!valid) return;
    lastStep.current = Math.max(lastStep.current, SECTIONS.indexOf(current) + 1);

    if (currentIndex === 0 && form.getValues(SCREENER_ID) === SCREENER_NO) {
      void save("save");
      go("screened");
      return;
    }
    // conditions may have changed with this step's answers
    const visible = SECTIONS.filter((section) => !section.when || section.when(form.getValues()));
    const following = visible[visible.findIndex((section) => section.id === current.id) + 1];
    if (following) {
      void save("save");
      go(following.id);
      return;
    }
    setFailed(false);
    const response = await save("complete");
    if (!response || !response.ok) {
      setFailed(true);
      return;
    }
    finished.current = true;
    window.sessionStorage.removeItem(ANSWERS_KEY);
    window.sessionStorage.removeItem(SESSION_KEY);
    go("done");
  };

  const back = () => {
    if (currentIndex > 0) go(sections[currentIndex - 1].id);
    else go("intro");
  };

  const screenerUnanswered = currentIndex === 0 && values[SCREENER_ID] === undefined;

  return (
    <div ref={top} className="mx-auto max-w-[760px] scroll-mt-4 px-4 pt-10 pb-24 sm:px-8 sm:pt-14">
      {view === "intro" ? (
        <div className="flex flex-col gap-6">
          <h1 className={H1}>{INTRO.title}</h1>
          <p className="text-xl leading-[1.45] font-semibold text-pretty">{INTRO.purpose}</p>
          <p className="text-[17px] leading-relaxed text-pretty text-copy">{INTRO.context}</p>
          <p className="text-[17px] leading-relaxed text-pretty text-copy">{INTRO.how}</p>
          <div className="border-l-4 border-ink pl-4 text-[17px] leading-relaxed text-pretty">
            <p>{INTRO.saving}</p>
            <p className="mt-2 text-copy">
              {INTRO.usage} Detalii în{" "}
              <Link href="/confidentialitate" className="border-b-2 border-ink font-semibold text-ink">
                nota de confidențialitate
              </Link>
              .
            </p>
          </div>
          <div>
            <Button type="button" onClick={() => go(sections[0].id)} className={PRIMARY}>
              {resumed ? "Continuă chestionarul" : "Începe chestionarul"}
            </Button>
          </div>
        </div>
      ) : null}

      {view === "screened" ? (
        <div className="flex flex-col gap-6">
          <h1 className={H1}>Mulțumim!</h1>
          <p className="text-xl leading-[1.45] text-pretty">
            Chestionarul e gândit pentru părinții cu cel puțin un copil între 7 și 17 ani. Poți să te oprești aici sau să continui, dacă
            vrei: răspunsurile tale le analizăm separat.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Button type="button" onClick={() => go(sections[1].id)} className={PRIMARY}>
              Continuă oricum
            </Button>
            <Link href="/" className={`${QUIET} inline-flex items-center`}>
              Înapoi la pagina LVL&nbsp;0
            </Link>
          </div>
        </div>
      ) : null}

      {view === "done" ? (
        <div className="flex flex-col gap-6">
          <h1 className={H1}>Mulțumim!</h1>
          <p className="text-xl leading-[1.45] text-pretty">Am primit răspunsurile tale. Dacă știi alți părinți din Iași, trimite-le și lor pagina.</p>
          <ShareLanding />
        </div>
      ) : null}

      {current ? (
        <FormProvider {...form}>
          <form
            noValidate
            onSubmit={(event) => {
              event.preventDefault();
              void next();
            }}
            className="flex flex-col gap-10"
          >
            <ProgressTrack stops={sections.map((section) => section.short)} current={currentIndex} />
            <div className="flex flex-col gap-3">
              <h1 className="font-display text-[40px] leading-[1.05] font-black uppercase sm:text-5xl">{current.title}</h1>
              {current.note ? <p className="max-w-[640px] text-[17px] leading-relaxed text-copy">{current.note}</p> : null}
            </div>
            {current.questions
              .filter((question) => !question.when || question.when(values))
              .map((question) => (
                <div key={question.id} className="flex flex-col gap-10">
                  <QuestionField question={question} />
                  {question.id === PRICE_IDS[3] ? <PriceOrderHint values={values} /> : null}
                </div>
              ))}

            <div className="flex flex-col gap-3 border-t-2 border-ink pt-6">
              {screenerUnanswered ? <p className="text-[15px] text-muted-foreground">Răspunde la prima întrebare ca să mergi mai departe.</p> : null}
              {failed ? (
                <p role="alert" className="text-[15px] font-semibold text-destructive">
                  Nu am putut salva răspunsurile. Verifică legătura la internet și încearcă din nou.
                </p>
              ) : null}
              <div className="flex flex-wrap items-center gap-2">
                <Button type="submit" disabled={screenerUnanswered} className={PRIMARY}>
                  {currentIndex === sections.length - 1 ? "Trimite răspunsurile" : "Mai departe"}
                </Button>
                <Button type="button" variant="ghost" onClick={back} className={QUIET}>
                  Înapoi
                </Button>
              </div>
            </div>
          </form>
        </FormProvider>
      ) : null}
    </div>
  );
}
