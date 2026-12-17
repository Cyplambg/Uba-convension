export const MONTHS_FR = [
  "Janvier", "Février", "Mars", "Avril", "Mai", "Juin",
  "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre",
] as const;

export const monthName = (m: number) => MONTHS_FR[m - 1] ?? "—";

// Génère un tableau d'années de 2000 à l'année actuelle + 10 ans
const currentYear = new Date().getFullYear();
export const YEARS = Array.from({ length: (currentYear + 10) - 2000 + 1 }, (_, i) => 2000 + i);
