export type PathKey = "p" | "t" | "m" | "b";

export interface AgeRow {
  ages: string;
  group: string;
  tools?: string;
  description: string;
  selection?: boolean;
}

export interface SessionSegment {
  label: string;
  /** what happens in this step, in one line; no durations: they are not decided yet */
  note: string;
}

export interface Path {
  key: PathKey;
  letter: string;
  name: string;
  summary: string;
  stations: [string, string, string, string];
  format: "Antrenament" | "Atelier";
  lead: string;
  groups: [AgeRow, AgeRow, AgeRow, AgeRow];
  session: SessionSegment[];
}

const WORKSHOP_LEAD = "Ateliere separate de antrenament, pe grupe de vârstă. Un copil poate merge pe mai multe drumuri.";

/** The same three groups on every path: age decides the group, the path decides what the group does. */
const GROUP = { start: "Start", academy: "Academie", nxt: "NXT" } as const;

export const PATHS: Record<PathKey, Path> = {
  p: {
    key: "p",
    letter: "P",
    name: "Performanță",
    summary: "Pentru copiii care vor să joace în echipă, cu antrenor.",
    stations: [
      "Bazele jocului și comunicarea în echipă",
      "Meciuri amicale, analizate cu antrenorul",
      "Primul meci oficial, într-o competiție",
      "Îi ajută pe cei mici la antrenament",
    ],
    format: "Antrenament",
    lead: "Antrenament în echipă, condus de un antrenor.",
    groups: [
      { ages: "7–9", group: GROUP.start, tools: "Minecraft · Rocket League", description: "Aceeași metodă, mai simplă. Învață să joace în echipă și să piardă fără supărare." },
      { ages: "10–13", group: GROUP.academy, tools: "Rocket League · Fortnite de la 12 ani", description: "Aici se formează primele echipe. Ținta lor e o ligă între școlile din Iași, pe care vrem s-o pornim." },
      { ages: "14–17", group: GROUP.nxt, tools: "Valorant · League of Legends", description: "Valorant și League of Legends au PEGI 16: le jucăm doar cu acordul tău scris. Echipele NXT intră în competiții." },
      { ages: "Prin selecție", group: "Reprezentativa", description: "Echipa de top a academiei. Locul se câștigă la antrenamente, prin felul în care copilul joacă în echipă.", selection: true },
    ],
    session: [
      { label: "Încălzire", note: "Mișcare la început, ca la orice sport." },
      { label: "Analiză", note: "Ne uităm împreună la un meci înregistrat și alegem ce reparăm." },
      { label: "Tactică", note: "Un singur lucru de exersat azi, explicat clar." },
      { label: "Joc ghidat", note: "Antrenorul oprește jocul și explică pe loc." },
      { label: "Discuție", note: "Ce a mers și ce nu. Copilul pleacă știind la ce lucrează." },
    ],
  },
  t: {
    key: "t",
    letter: "T",
    name: "Tech",
    summary: "Programare și statistici din meciuri.",
    stations: [
      "Primul script, primele statistici",
      "Un program mic, folosit de echipa lui",
      "Statistici pe care echipele chiar le folosesc",
      "Îi ajută pe cei mici la atelierul de programare",
    ],
    format: "Atelier",
    lead: WORKSHOP_LEAD,
    groups: [
      { ages: "7–9", group: GROUP.start, tools: "Redstone în Minecraft", description: "Construiește mecanisme care merg singure." },
      { ages: "10–13", group: GROUP.academy, tools: "Scratch · Python", description: "Primele programe, cu date din propriile meciuri." },
      { ages: "14–17", group: GROUP.nxt, tools: "Python · analiză de date", description: "Analizează date din meciuri și face un joc mic, de la zero." },
      { ages: "Prin selecție", group: "Echipa de date", description: "Face statisticile pe care le folosesc echipele academiei.", selection: true },
    ],
    session: [
      { label: "Problema zilei", note: "O întrebare concretă, pornită de obicei din meciurile echipelor." },
      { label: "Construim", note: "Fiecare lucrează la calculatorul lui, cu trainerul alături." },
      { label: "Testăm", note: "Vedem ce nu merge și reparăm." },
      { label: "Arătăm ce am făcut", note: "Fiecare arată grupei ce a făcut." },
    ],
  },
  m: {
    key: "m",
    letter: "M",
    name: "Media",
    summary: "Comentariu și clipuri despre meciuri.",
    stations: [
      "Primele încercări la microfon",
      "Primul clip montat, primul meci comentat",
      "Comentariu live la un meci al academiei",
      "Îi învață pe cei noi să comenteze",
    ],
    format: "Atelier",
    lead: WORKSHOP_LEAD,
    groups: [
      { ages: "7–9", group: GROUP.start, tools: "Microfon · clip scurt", description: "Povestește la microfon un meci pe care l-a jucat." },
      { ages: "10–13", group: GROUP.academy, tools: "Montaj · comentariu", description: "Montează primul clip și comentează primul meci." },
      { ages: "14–17", group: GROUP.nxt, tools: "Comentariu · producție", description: "Comentariu și producție pentru meciuri transmise live." },
      { ages: "Prin selecție", group: "Echipa de transmisie", description: "Transmite live meciurile echipelor academiei.", selection: true },
    ],
    session: [
      { label: "Ascultăm un comentator", note: "Un fragment scurt de comentariu bun, apoi discutăm de ce sună bine." },
      { label: "Pregătim", note: "Ne împărțim rolurile și stabilim ce spunem." },
      { label: "Înregistrăm", note: "Comentariu sau clip, pe un meci din academie." },
      { label: "Revedem împreună", note: "Ne ascultăm și alegem un lucru de îmbunătățit." },
    ],
  },
  b: {
    key: "b",
    letter: "B",
    name: "Business",
    summary: "Turnee și evenimente, văzute din culise.",
    stations: [
      "Cum se organizează un turneu",
      "Un meci amical, organizat de el",
      "Ajută la organizarea unui turneu adevărat",
      "Îi învață pe cei noi cum se face un turneu",
    ],
    format: "Atelier",
    lead: WORKSHOP_LEAD,
    groups: [
      { ages: "7–9", group: GROUP.start, tools: "Mini-turneu în grupă", description: "Inventează regulile și premiile unui mini-turneu." },
      { ages: "10–13", group: GROUP.academy, tools: "Program · reguli · afiș", description: "Pregătește un turneu adevărat, cu jucători din academie." },
      { ages: "14–17", group: GROUP.nxt, tools: "Promovare · organizare de evenimente", description: "Se ocupă de o echipă: program, deplasări, comunicare." },
      { ages: "Prin selecție", group: "Staff-ul turneelor", description: "Ajută echipa academiei să organizeze turneele mari.", selection: true },
    ],
    session: [
      { label: "Tema zilei", note: "Ce avem de organizat și pentru cine." },
      { label: "Planificăm", note: "Împărțim sarcinile și stabilim termenele." },
      { label: "Proiectul", note: "Afișe și programe de turneu, care chiar se folosesc." },
      { label: "Prezentăm", note: "Fiecare echipă arată ce a făcut și răspunde la întrebări." },
    ],
  },
};

export const PATH_ORDER: PathKey[] = ["p", "t", "m", "b"];

/** Path colours as plain hex, for animations that interpolate colour (CSS variables cannot be tweened). */
export const PATH_HEX: Record<PathKey, string> = { p: "#e3262f", t: "#1e5bff", m: "#f2a100", b: "#0f9a5f" };

/** The three age groups, as the ages that fall into each. */
export const AGE_BANDS = [
  [7, 8, 9],
  [10, 11, 12, 13],
  [14, 15, 16, 17],
];

/** How each age group is written out, e.g. in "grupa Academie (10–13 ani)". */
export const AGE_RANGES = ["7–9", "10–13", "14–17"];

export function ageGroupIndex(age: number): number {
  return AGE_BANDS.findIndex((band) => band.includes(age));
}

export function isPathKey(value: string): value is PathKey {
  return value in PATHS;
}
