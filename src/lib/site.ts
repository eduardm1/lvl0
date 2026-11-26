/** Public origin of the site. Set NEXT_PUBLIC_SITE_URL in the deployment; defaults to the planned domain. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://lvl0.ro").replace(/\/$/, "");

export const SITE_NAME = "LVL 0";
export const SITE_TITLE = "LVL 0 — academie de esports pentru copii, în Iași";
export const SITE_DESCRIPTION =
  "Construim în Iași LVL 0, o academie de esports pentru copii de 7–17 ani: antrenori, echipe, reguli clare. Părinți, ajutați-ne cu un chestionar.";
