/**
 * The parent questionnaire, as data. Wording comes from 02-piata/to-questionnaire-parinti-lvl0.md
 * (the source of truth): change it there first, then here.
 */

interface Base {
  id: string;
  title: string;
  /** "De ce întrebăm" or a short instruction, shown under the question */
  hint?: string;
  /** show only when this returns true for the current answers */
  when?: (answers: Answers) => boolean;
}

interface Choice extends Base {
  options: string[];
  /** lay the options out as a compact grid (many short options) */
  grid?: boolean;
  /** this option reveals a free-text field, stored under `${id}_alt` */
  alt?: { option: string; label: string };
}

export interface SingleQuestion extends Choice {
  type: "single";
}
export interface MultiQuestion extends Choice {
  type: "multi";
  /** at most this many options */
  max?: number;
  /** choosing this option clears the others, and the other way round */
  exclusive?: string;
}
export interface PairQuestion extends Base {
  type: "pair";
  /** two short single-choice parts under one question; each part is stored under its own id */
  parts: { id: string; label: string; options: string[] }[];
}
export interface LeiQuestion extends Base {
  type: "lei";
}
export interface TextQuestion extends Base {
  type: "text";
  long?: boolean;
}
export interface ScaleQuestion extends Base {
  type: "scale";
  /** each row is stored under `${id}_${row.key}` as a number from 1 to 5 */
  rows: { key: string; label: string }[];
}
export interface AgesQuestion extends Base {
  type: "ages";
}
export interface EmailQuestion extends Base {
  type: "email";
  consentId: string;
  consentLabel: string;
}

export type Question =
  | SingleQuestion
  | MultiQuestion
  | PairQuestion
  | LeiQuestion
  | TextQuestion
  | ScaleQuestion
  | AgesQuestion
  | EmailQuestion;

export interface Section {
  id: string;
  title: string;
  /** short name on the progress track */
  short: string;
  note?: string;
  when?: (answers: Answers) => boolean;
  questions: Question[];
}

export type AnswerValue = string | number | boolean | string[] | number[] | undefined;
export type Answers = Record<string, AnswerValue>;

export const AGES = [7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17];
export const SCREENER_ID = "are_copil";
export const SCREENER_NO = "Nu";
export const AGES_ID = "varste";
export const EMAIL_ID = "email";
export const CONSENT_ID = "acord_email";
export const PRICE_IDS = ["pret_prea_ieftin", "pret_bun", "pret_scump", "pret_prea_scump"];

const FORMAT_AFTER_SCHOOL = "After-school: copilul vine după școală în majoritatea zilelor; își face temele, apoi are antrenament";
const FORMAT_ANY = "Oricare, depinde de preț și program";

const wantsAfterSchool = (answers: Answers) => answers.format === FORMAT_AFTER_SCHOOL || answers.format === FORMAT_ANY;
const hasChildOverTen = (answers: Answers) => Array.isArray(answers[AGES_ID]) && (answers[AGES_ID] as number[]).some((age) => age >= 10);

export const INTRO = {
  title: "Chestionar pentru părinți",
  purpose:
    "Aflăm de la părinți ce format, program și preț ar avea sens pentru o academie de esports pentru copii de 7–17 ani, înainte să o deschidem. Din răspunsuri stabilim durata și frecvența antrenamentelor, intervalul de preț, programul, zona sălii și drumurile cu care începem.",
  context:
    "LVL 0 e o academie de esports pe care o pregătim în Iași. Copiii se antrenează cu un antrenor, în grupe mici, pe jocuri potrivite vârstei (după ratingul PEGI). Antrenamentul înseamnă analiză de meciuri, tactică, lucru în echipă și joc ghidat; nu e joc liber, ca într-un internet café. Pe lângă drumul de Performanță (jucător, echipă), ne gândim la trei drumuri spre meseriile din jurul jocurilor: Tech (date, programare), Media (comentariu, clipuri) și Business (evenimente, organizare). Nimic nu e încă decis: răspunsurile tale chiar contează.",
  how: "Durează câteva minute. Nu există răspunsuri greșite. Dacă nu știi sau nu te-ai gândit încă, alege „Nu știu”: e un răspuns util. Poți sări peste orice întrebare.",
  /** said plainly before the first question */
  saving:
    "Răspunsurile se salvează pe măsură ce completezi, așa că ne ajută și un chestionar neterminat. Nu cerem nimic care să identifice copilul. Emailul e opțional și îl păstrăm doar cu acordul tău.",
  usage: "Folosim răspunsurile doar agregat, ca să construim oferta.",
};

export const SECTIONS: Section[] = [
  {
    id: "despre",
    title: "Despre tine și copil",
    short: "Despre voi",
    questions: [
      {
        id: SCREENER_ID,
        type: "single",
        title: "Ai cel puțin un copil cu vârsta între 7 și 17 ani?",
        hint: "De ce întrebăm: chestionarul e gândit pentru părinții din această categorie; celelalte răspunsuri le analizăm separat.",
        options: ["Da", SCREENER_NO],
      },
      {
        id: AGES_ID,
        type: "ages",
        title: "Câți ani are copilul? (dacă ai mai mulți, alege toate vârstele)",
        hint: "De ce întrebăm: vârsta decide grupa (Start 7–9, Academie 10–13, NXT 14–17).",
      },
      {
        id: "zona",
        type: "single",
        title: "În ce zonă a Iașului locuiți?",
        hint: "De ce întrebăm: alegem locul sălii cât mai aproape de cei mai mulți dintre voi.",
        grid: true,
        options: [
          "Centru",
          "Copou",
          "Tătărași",
          "Nicolina",
          "Păcurari",
          "Podu Roș",
          "Galata",
          "Dacia",
          "Alexandru cel Bun",
          "Bucium",
          "Altă zonă din Iași",
          "În afara Iașului",
        ],
        alt: { option: "În afara Iașului", label: "Localitatea" },
      },
    ],
  },
  {
    id: "format",
    title: "Format și program",
    short: "Format",
    questions: [
      {
        id: "format",
        type: "single",
        title: "Ce variantă ți s-ar potrivi cel mai bine?",
        hint: "De ce întrebăm: e cea mai importantă decizie. Un antrenament de câteva ori pe săptămână și un after-school sunt două lucruri diferite, cu program și preț diferite.",
        options: [
          "Antrenament: copilul vine la sală de 1–2 ori pe săptămână, pentru o sesiune",
          FORMAT_AFTER_SCHOOL,
          "Club la școala copilului: antrenorul vine la școală, după ore",
          FORMAT_ANY,
          "Nu știu",
        ],
      },
      {
        id: "afterschool_include",
        type: "multi",
        title: "Dacă ai alege after-school-ul, ce ar trebui să includă? (mai multe variante)",
        hint: "Răspunde doar dacă te interesează varianta after-school.",
        when: wantsAfterSchool,
        options: [
          "Preluarea copilului de la școală",
          "Timp pentru teme, cu cineva care supraveghează",
          "O gustare sau masa de prânz",
          "Mișcare sau sport, nu doar ecran",
          "Antrenament de esports în fiecare zi",
          "Altceva",
        ],
        alt: { option: "Altceva", label: "Ce anume?" },
      },
      {
        id: "afterschool_program",
        type: "pair",
        title: "Dacă ai alege after-school-ul, în câte zile pe săptămână și până la ce oră?",
        hint: "Răspunde doar dacă te interesează varianta after-school.",
        when: wantsAfterSchool,
        parts: [
          { id: "afterschool_zile", label: "Zile", options: ["2", "3", "4", "5"] },
          { id: "afterschool_ora", label: "Până la ora", options: ["16:00", "17:00", "18:00", "19:00"] },
        ],
      },
      {
        id: "scoala",
        type: "text",
        title: "La ce școală învață copilul? (opțional)",
        hint: "De ce întrebăm: ne ajută să alegem locul sălii și să vedem dacă putem prelua copiii de la școală. Nu cerem clasa sau alte date.",
      },
      {
        id: "durata",
        type: "single",
        title: "Cât de lung ar trebui să fie un antrenament?",
        hint: "De ce întrebăm: un antrenament are încălzire, analiză, tactică, joc ghidat și discuție; vrem să știm ce durată se potrivește cu programul vostru.",
        options: ["60 de minute", "90 de minute", "2 ore", "3 ore", "Nu știu"],
      },
      {
        id: "frecventa",
        type: "single",
        title: "De câte ori pe săptămână ar merge copilul?",
        options: ["O dată pe săptămână", "De două ori pe săptămână", "De trei ori sau mai des", "Nu știu"],
      },
      {
        id: "zile",
        type: "multi",
        title: "Ce zile vă convin? (mai multe variante)",
        options: ["Luni–vineri, după școală", "Sâmbătă", "Duminică"],
      },
      {
        id: "interval",
        type: "single",
        title: "Ce interval orar vă convine în timpul săptămânii?",
        options: ["14:00–16:00", "16:00–18:00", "18:00–20:00", "Nu e cazul (doar weekend)"],
      },
      {
        id: "transport",
        type: "single",
        title: "Cine l-ar aduce și l-ar lua pe copil?",
        hint: "De ce întrebăm: ne ajută să alegem locul și orele (aproape de transport, de școli, cu loc de așteptare pentru părinți).",
        options: [
          "Eu sau alt adult din familie, cu mașina",
          "Eu sau alt adult din familie, cu transportul în comun sau pe jos",
          "Copilul vine singur",
          "Încă nu știu",
        ],
      },
      {
        id: "mod",
        type: "single",
        title: "Ce format ți se pare potrivit?",
        options: [
          "Doar la sală, cu antrenorul",
          "În mare parte la sală, cu câteva sesiuni online",
          "În mare parte online, cu întâlniri la sală din când în când",
          "Nu știu",
        ],
      },
    ],
  },
  {
    id: "pret",
    title: "Preț",
    short: "Preț",
    note: "Te rugăm să te gândești la un abonament lunar pentru varianta aleasă mai sus (antrenament sau after-school). Nu e o ofertă; vrem să înțelegem ce vi se pare corect.",
    questions: [
      { id: PRICE_IDS[0], type: "lei", title: "La ce preț lunar ți s-ar părea atât de ieftin, încât te-ai îndoi de calitate?" },
      { id: PRICE_IDS[1], type: "lei", title: "La ce preț lunar ți s-ar părea un preț bun, avantajos?" },
      { id: PRICE_IDS[2], type: "lei", title: "La ce preț lunar ți s-ar părea scump, dar ai lua totuși în calcul?" },
      { id: PRICE_IDS[3], type: "lei", title: "La ce preț lunar ți s-ar părea prea scump, încât nu l-ai lua în calcul?" },
      {
        id: "afterschool_acum",
        type: "single",
        title: "Copilul merge acum la un after-school? Dacă da, cât plătiți pe lună?",
        options: ["Nu merge la after-school", "Da, sub 500 lei", "Da, 500–800 lei", "Da, 800–1.200 lei", "Da, peste 1.200 lei"],
      },
      {
        id: "alta_activitate",
        type: "single",
        title: "Cât plătiți acum, pe lună, pentru o altă activitate a copilului (sport, limbă străină, robotică etc.)?",
        hint: "De ce întrebăm: ne dă un reper real pentru buget, nu unul imaginat.",
        options: ["Nu are altă activitate plătită", "Sub 150 lei", "150–300 lei", "300–500 lei", "Peste 500 lei"],
      },
      {
        id: "plata",
        type: "multi",
        title: "Ce ți s-ar părea util, legat de plată? (mai multe variante)",
        options: ["Reducere pentru frați", "Reducere la plata pe semestru", "O ședință de probă înainte de abonament", "Fără taxă de înscriere", "Altceva"],
        alt: { option: "Altceva", label: "Ce anume?" },
      },
    ],
  },
  {
    id: "interes",
    title: "Ce vă interesează",
    short: "Interese",
    questions: [
      {
        id: "drumuri",
        type: "multi",
        title: "Ce l-ar atrage pe copil? (mai multe variante)",
        exclusive: "Nu știu încă",
        options: [
          "Performanță: să joace în echipă, cu antrenor, în competiții",
          "Tech: date, statistici, programare, jocuri făcute de el",
          "Media: comentariu, clipuri, transmisii live",
          "Business: organizarea de turnee și evenimente",
          "Nu știu încă",
        ],
      },
      {
        id: "castig",
        type: "multi",
        max: 2,
        title: "Ce ți-ai dori tu, ca părinte, să câștige copilul? (alege cel mult două)",
        hint: "De ce întrebăm: vrem să știm ce contează cel mai mult pentru voi, ca să construim antrenamentul în jurul lui.",
        options: [
          "Să învețe să lucreze în echipă și să piardă fără supărare",
          "Să-și organizeze timpul de joc, cu reguli clare",
          "Să descopere meserii din jurul jocurilor (date, media, evenimente)",
          "Să ajungă la performanță și în competiții",
          "Să-și facă prieteni cu aceleași pasiuni",
          "Altceva",
        ],
        alt: { option: "Altceva", label: "Ce anume?" },
      },
      {
        id: "mesaj",
        type: "single",
        title: "Care dintre aceste două idei te convinge mai mult?",
        hint: "De ce întrebăm: testăm cum vorbim despre academie.",
        options: [
          "„Copilul se dezvoltă: echipă, disciplină, încredere.”",
          "„Copilul face primii pași spre o meserie în industria jocurilor.”",
          "Amândouă la fel",
        ],
      },
      {
        id: "important",
        type: "scale",
        title: "Cât de important e fiecare lucru pentru tine?",
        hint: "Notează de la 1 (deloc important) la 5 (foarte important).",
        rows: [
          { key: "joc", label: "Jocul și tehnica" },
          { key: "gandire", label: "Gândirea: atenție, decizii, strategie" },
          { key: "corp", label: "Corpul: mișcare, postură, pauze de la ecran" },
          { key: "digital", label: "Digitalul: siguranță online, comportament în comunități" },
        ],
      },
      {
        id: "parinti",
        type: "multi",
        title: "Te-ar interesa sesiuni pentru părinți? (mai multe variante)",
        exclusive: "Nu mă interesează",
        options: [
          "Ateliere despre jocuri, timpul la ecran și siguranța online",
          "Sesiuni în care joc alături de copil",
          "Raport lunar despre progresul copilului",
          "Nu mă interesează",
        ],
      },
    ],
  },
  {
    id: "griji",
    title: "Griji",
    short: "Griji",
    questions: [
      {
        id: "grija",
        type: "multi",
        max: 2,
        title: "Care e cea mai mare grijă a ta legată de jocurile video? (alege cel mult două)",
        exclusive: "Nu am griji deosebite",
        options: [
          "Prea mult timp în fața ecranului",
          "Școala și notele",
          "Comportamente toxice, jigniri, voice chat",
          "Persoane necunoscute online",
          "Jocuri nepotrivite vârstei",
          "Cheltuieli în joc",
          "Nu am griji deosebite",
          "Altceva",
        ],
        alt: { option: "Altceva", label: "Ce anume?" },
      },
      { id: "incredere", type: "text", long: true, title: "Ce ar trebui să vezi ca să ai încredere să-ți lași copilul la LVL 0?" },
    ],
  },
  {
    id: "jocuri",
    title: "Ce joacă acum copilul",
    short: "Jocuri",
    questions: [
      {
        id: "jocuri",
        type: "multi",
        grid: true,
        title: "Ce jocuri joacă acum? (mai multe variante)",
        exclusive: "Nu joacă jocuri video",
        options: [
          "Minecraft",
          "Roblox",
          "Fortnite",
          "Rocket League",
          "EA FC / FIFA",
          "Valorant",
          "League of Legends",
          "Counter-Strike",
          "Brawl Stars",
          "Altele",
          "Nu joacă jocuri video",
        ],
        alt: { option: "Altele", label: "Care?" },
      },
      {
        id: "timp_joc",
        type: "single",
        title: "Cât timp joacă, în medie, pe săptămână?",
        options: ["Sub 2 ore", "2–5 ore", "5–10 ore", "Peste 10 ore", "Nu știu"],
      },
    ],
  },
  {
    id: "copil",
    title: "Pentru copil (opțional, doar dacă are cel puțin 10 ani)",
    short: "Copilul",
    note: "Dă-i telefonul copilului pentru aceste întrebări. Nu cerem numele lui și nici alte date despre el.",
    when: hasChildOverTen,
    questions: [
      { id: "copil_joc", type: "text", title: "Ce joc ți-ar plăcea să joci la antrenament?" },
      {
        id: "copil_interes",
        type: "single",
        title: "Ce ți se pare cel mai interesant? (alege unul)",
        options: [
          "Să joc într-o echipă care intră în competiții",
          "Să fac statistici sau programe pentru jocuri",
          "Să comentez meciuri sau să fac clipuri",
          "Să organizez turnee",
        ],
      },
      { id: "copil_invata", type: "text", long: true, title: "Ce ți-ar plăcea să înveți de la un antrenor?" },
      { id: "copil_proba", type: "single", title: "Ai merge la o ședință de probă?", options: ["Da", "Poate", "Nu"] },
    ],
  },
  {
    id: "asteptare",
    title: "Lista de așteptare",
    short: "La final",
    questions: [
      {
        id: EMAIL_ID,
        type: "email",
        title: "Vrei să te anunțăm când deschidem?",
        hint: "Opțional. Folosim emailul doar pentru anunțul de deschidere și pentru o eventuală ședință de probă; te poți dezabona oricând.",
        consentId: CONSENT_ID,
        consentLabel: "Sunt de acord ca LVL 0 să-mi folosească emailul doar pentru a mă anunța despre deschiderea academiei.",
      },
      { id: "altceva", type: "text", long: true, title: "Mai e ceva ce ar trebui să știm sau ce nu te-am întrebat?" },
    ],
  },
];

/** Every id under which an answer can be stored. */
export function fieldIds(question: Question): string[] {
  switch (question.type) {
    case "pair":
      return question.parts.map((part) => part.id);
    case "scale":
      return question.rows.map((row) => `${question.id}_${row.key}`);
    case "email":
      return [question.id, question.consentId];
    case "single":
    case "multi":
      return question.alt ? [question.id, `${question.id}_alt`] : [question.id];
    default:
      return [question.id];
  }
}
