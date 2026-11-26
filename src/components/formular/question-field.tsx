"use client";

import Link from "next/link";
import { useId } from "react";
import { Controller, useFormContext } from "react-hook-form";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from "@/components/ui/textarea";
import { AGES, type Answers, type MultiQuestion, type Question } from "@/content/questionnaire";
import { cn } from "@/lib/utils";

/** A big tap target: the whole row is the label. */
const ROW =
  "flex min-h-[52px] cursor-pointer items-center gap-3.5 border-2 border-border bg-white px-4 py-3 text-[17px] leading-snug transition-colors hover:border-ink has-data-checked:border-ink has-data-checked:bg-muted has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-path-t";
const RADIO = "size-6 border-2 border-ink data-checked:border-ink data-checked:bg-ink";
const CHECK = "size-6 rounded-none border-2 border-ink data-checked:border-ink data-checked:bg-ink data-checked:text-white [&_svg]:size-4";
/** A round chip (ages, 1–5 scale, short options). */
const CHIP =
  "grid h-12 min-w-12 cursor-pointer place-items-center rounded-full border-2 border-ink bg-white px-3 pt-px font-display text-xl leading-none font-black transition-colors hover:bg-muted has-data-checked:bg-ink has-data-checked:text-white has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-path-t";
const FIELD =
  "h-[52px] rounded-none border-2 border-ink bg-white px-4 text-[17px] md:text-[17px] focus-visible:border-ink focus-visible:ring-3 focus-visible:ring-path-t/40";
const ERROR = "text-[15px] font-semibold text-destructive";

function toggled(list: string[], option: string, question: MultiQuestion): string[] {
  if (list.includes(option)) return list.filter((item) => item !== option);
  if (option === question.exclusive) return [option];
  const next = [...list.filter((item) => item !== question.exclusive), option];
  return question.max && next.length > question.max ? list : next;
}

function AltText({ name, label }: { name: string; label: string }) {
  const { register } = useFormContext<Answers>();
  return <Input {...register(name)} aria-label={label} placeholder={label} autoComplete="off" maxLength={200} className={cn(FIELD, "mt-2")} />;
}

/** One question, rendered from its data. Every control is optional unless the data says otherwise. */
export function QuestionField({ question }: { question: Question }) {
  const { control, register, watch, formState } = useFormContext<Answers>();
  const legendId = useId();
  const errors = formState.errors;

  let body: React.ReactNode;
  switch (question.type) {
    case "single": {
      const value = watch(question.id);
      body = (
        <>
          <Controller
            control={control}
            name={question.id}
            render={({ field }) => (
              <RadioGroup
                aria-labelledby={legendId}
                value={(field.value as string | undefined) ?? null}
                onValueChange={(next) => field.onChange(next)}
                className={cn("gap-2", question.grid && "grid-cols-2 sm:grid-cols-3")}
              >
                {question.options.map((option) => (
                  <label key={option} className={ROW}>
                    <RadioGroupItem value={option} className={RADIO} />
                    <span>{option}</span>
                  </label>
                ))}
              </RadioGroup>
            )}
          />
          {question.alt && value === question.alt.option ? <AltText name={`${question.id}_alt`} label={question.alt.label} /> : null}
        </>
      );
      break;
    }
    case "multi": {
      const picked = (watch(question.id) as string[] | undefined) ?? [];
      const full = question.max !== undefined && picked.length >= question.max;
      body = (
        <>
          <Controller
            control={control}
            name={question.id}
            render={({ field }) => {
              const list = (field.value as string[] | undefined) ?? [];
              return (
                <div role="group" aria-labelledby={legendId} className={cn("grid gap-2", question.grid && "grid-cols-2 sm:grid-cols-3")}>
                  {question.options.map((option) => {
                    const checked = list.includes(option);
                    return (
                      <label key={option} className={cn(ROW, full && !checked && option !== question.exclusive && "cursor-not-allowed opacity-50 hover:border-border")}>
                        <Checkbox checked={checked} onCheckedChange={() => field.onChange(toggled(list, option, question))} className={CHECK} />
                        <span>{option}</span>
                      </label>
                    );
                  })}
                </div>
              );
            }}
          />
          {question.alt && picked.includes(question.alt.option) ? <AltText name={`${question.id}_alt`} label={question.alt.label} /> : null}
        </>
      );
      break;
    }
    case "pair":
      body = (
        <div className="flex flex-col gap-5">
          {question.parts.map((part) => (
            <Controller
              key={part.id}
              control={control}
              name={part.id}
              render={({ field }) => (
                <div>
                  <p id={`${legendId}-${part.id}`} className="mb-2 text-[15px] font-semibold">
                    {part.label}
                  </p>
                  <RadioGroup
                    aria-labelledby={`${legendId}-${part.id}`}
                    value={(field.value as string | undefined) ?? null}
                    onValueChange={(next) => field.onChange(next)}
                    className="flex w-auto flex-wrap gap-2"
                  >
                    {part.options.map((option) => (
                      <label key={option} className={CHIP}>
                        <span className="sr-only">
                          <RadioGroupItem value={option} />
                        </span>
                        {option}
                      </label>
                    ))}
                  </RadioGroup>
                </div>
              )}
            />
          ))}
        </div>
      );
      break;
    case "lei":
      body = (
        <div className="flex items-center gap-3">
          <Input
            {...register(question.id, { setValueAs: (raw) => (raw === "" || raw === null || raw === undefined || Number.isNaN(Number(raw)) ? undefined : Math.round(Number(raw))) })}
            type="number"
            inputMode="numeric"
            min={0}
            step={10}
            aria-labelledby={legendId}
            className={cn(FIELD, "w-40 font-semibold")}
          />
          <span className="text-[17px] text-copy">lei / lună</span>
        </div>
      );
      break;
    case "text":
      body = question.long ? (
        <Textarea {...register(question.id)} aria-labelledby={legendId} rows={4} maxLength={1500} className={cn(FIELD, "h-auto min-h-[120px] py-3")} />
      ) : (
        <Input {...register(question.id)} aria-labelledby={legendId} autoComplete="off" maxLength={200} className={FIELD} />
      );
      break;
    case "scale":
      body = (
        <div className="flex flex-col gap-5">
          {question.rows.map((row) => (
            <Controller
              key={row.key}
              control={control}
              name={`${question.id}_${row.key}`}
              render={({ field }) => (
                <div>
                  <p id={`${legendId}-${row.key}`} className="mb-2 text-[17px] leading-snug font-semibold">
                    {row.label}
                  </p>
                  <RadioGroup
                    aria-labelledby={`${legendId}-${row.key}`}
                    value={field.value === undefined ? null : String(field.value)}
                    onValueChange={(next) => field.onChange(Number(next))}
                    className="flex w-auto flex-wrap gap-2"
                  >
                    {[1, 2, 3, 4, 5].map((grade) => (
                      <label key={grade} className={CHIP}>
                        <span className="sr-only">
                          <RadioGroupItem value={String(grade)} />
                        </span>
                        {grade}
                      </label>
                    ))}
                  </RadioGroup>
                </div>
              )}
            />
          ))}
        </div>
      );
      break;
    case "ages":
      body = (
        <Controller
          control={control}
          name={question.id}
          render={({ field }) => {
            const list = (field.value as number[] | undefined) ?? [];
            return (
              <div role="group" aria-labelledby={legendId} className="flex flex-wrap gap-2">
                {AGES.map((age) => {
                  const on = list.includes(age);
                  return (
                    <button
                      key={age}
                      type="button"
                      aria-pressed={on}
                      onClick={() => field.onChange(on ? list.filter((item) => item !== age) : [...list, age].sort((a, b) => a - b))}
                      className={cn(
                        "grid size-12 cursor-pointer place-items-center rounded-full border-2 border-ink pt-px font-display text-xl leading-none font-black transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-path-t",
                        on ? "bg-signal shadow-[0_0_0_2px_#fff,0_0_0_4px_var(--ink)]" : "bg-white hover:bg-muted",
                      )}
                    >
                      {age}
                      <span className="sr-only"> ani</span>
                    </button>
                  );
                })}
              </div>
            );
          }}
        />
      );
      break;
    case "email": {
      const emailError = errors[question.id]?.message as string | undefined;
      const consentError = errors[question.consentId]?.message as string | undefined;
      body = (
        <div className="flex flex-col gap-3">
          <Input
            {...register(question.id)}
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="adresa ta de email (opțional)"
            aria-labelledby={legendId}
            aria-invalid={emailError ? true : undefined}
            className={FIELD}
          />
          {emailError ? <p className={ERROR}>{emailError}</p> : null}
          <Controller
            control={control}
            name={question.consentId}
            render={({ field }) => (
              <label className={cn(ROW, "items-start text-base", consentError && "border-destructive")}>
                <Checkbox checked={field.value === true} onCheckedChange={(checked) => field.onChange(checked === true)} className={cn(CHECK, "mt-0.5")} />
                <span>{question.consentLabel}</span>
              </label>
            )}
          />
          {consentError ? <p className={ERROR}>{consentError}</p> : null}
          <p className="text-[15px] leading-normal text-muted-foreground">
            Fără bifă, nu păstrăm emailul. Detalii în{" "}
            <Link href="/confidentialitate" className="border-b border-current font-semibold text-ink">
              nota de confidențialitate
            </Link>
            .
          </p>
        </div>
      );
      break;
    }
  }

  return (
    <fieldset className="min-w-0">
      <legend id={legendId} className="mb-1.5 text-[22px] leading-[1.25] font-semibold tracking-[-0.015em] text-balance">
        {question.title}
      </legend>
      {question.hint ? <p className="mb-4 max-w-[640px] text-[15px] leading-normal text-muted-foreground">{question.hint}</p> : <div className="mb-4" />}
      {body}
    </fieldset>
  );
}
