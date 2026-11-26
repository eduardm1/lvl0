export interface Level {
  number: 1 | 2 | 3 | 4;
  verb: string;
  caption: string;
}

export const LEVEL_ZERO = {
  verb: "Alege",
  caption: "Aici pornește toată lumea, la orice vârstă. Copilul își alege drumul.",
};

export const LEVELS: Level[] = [
  { number: 1, verb: "Explorează", caption: "Încearcă și învață bazele." },
  { number: 2, verb: "Exersează", caption: "Lucrează pe bune, cu antrenorul alături." },
  { number: 3, verb: "Livrează", caption: "Face ceva real, pe care îl văd sau îl folosesc și alții." },
  { number: 4, verb: "Predă", caption: "Îi ajută pe cei care abia încep." },
];

/** Commitments that are already decided, not facts about a running academy. */
export const TRUST_HEADING = "Ce promitem de la prima zi";
export const TRUST_POINTS = [
  { title: "Antrenori verificați", body: "Cazier și cod de conduită." },
  { title: "Grupe mici", body: "Un antrenor la fiecare grupă." },
  { title: "Jocuri potrivite vârstei", body: "După ratingul PEGI." },
  { title: "Raport lunar", body: "Afli ce a învățat copilul." },
];

/** Worries parents raise; only lines that rest on decisions already taken. */
export const WORRIES_HEADING = "Ce ne întreabă părinții";
export const WORRIES = [
  {
    title: "Timpul de ecran",
    body: "Antrenorul conduce fiecare pas, de la încălzire până la discuția de la final. Cât timp stă copilul la ecran te întrebăm în chestionar.",
  },
  {
    title: "Jocurile",
    body: "Alegem jocurile după ratingul PEGI. Un joc peste vârsta copilului, doar cu acordul tău scris.",
  },
  {
    title: "Va fi și after-school?",
    body: "Poate. În chestionar te întrebăm dacă ai prefera antrenament de câteva ori pe săptămână, after-school (teme, apoi antrenament) sau un club la școala copilului.",
  },
  {
    title: "Toxicitatea",
    body: "Zero toleranță la jigniri, în sală și în joc. Antrenorii semnează un cod de conduită.",
  },
];

/** The primary action: the parent questionnaire that shapes the academy. */
export const QUESTIONNAIRE_HREF = "/formular";
export const QUESTIONNAIRE_CTA = "Completează chestionarul";
/** Two different reassurances, each used once. No duration or data claims: the questionnaire is not built yet. */
export const REASSURANCE_HERO = "Fără cont, fără plată.";
export const REASSURANCE_CLOSING = "Din răspunsuri stabilim programul și prețul.";
