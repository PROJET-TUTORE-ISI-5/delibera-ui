import type { EtatDecision } from "@/components/ui/badge";

export type Proposition = { matricule: string; nom: string; annuels: number; cumules: number; moyenne: number; etat: EtatDecision };

const NOMS = [
  "NGONO Paul", "MBARGA Aline", "FOUDA Ivan", "ESSOMBA Clara", "TCHOUA Brice", "NKOULOU Sandra", "ABENA Marc", "OWONA Linda",
  "ATANGANA Yves", "BELLA Carine", "EKANI Joël", "MANGA Estelle", "NDZIE Hervé", "ONANA Mireille", "BIYA Kevin", "ZANGA Laure",
];
const ETATS: EtatDecision[] = ["A_DELIBERER", "A_DELIBERER", "ADMIS", "AJOURNE", "ADMIS", "SOUS_CONDITION", "ADMIS_APRES_RATTRAPAGE", "ADMIS", "BLOQUE_POUR_DETTE", "ADMIS", "SOUS_CONDITION", "ADMIS", "AJOURNE", "ADMIS", "ADMIS", "A_DELIBERER"];
const CRED = [42, 43, 50, 36, 60, 44, 55, 58, 39, 52, 44, 60, 30, 57, 49, 42];

/** Données fictives (comme les maquettes du cahier de conception). */
export const PROPOSITIONS: Proposition[] = Array.from({ length: 132 }, (_, i) => {
  const k = i % 16;
  const annuels = CRED[k] - (i >= 16 ? (i * 7) % 5 : 0);
  return {
    matricule: `SJI24-${String(157 + i * 5).padStart(4, "0")}`,
    nom: i < 16 ? NOMS[k] : `${NOMS[k].split(" ")[0]} ${["Alain", "Grâce", "Steve", "Inès", "Paul", "Rita"][i % 6]}`,
    annuels: Math.max(0, annuels),
    cumules: Math.max(0, annuels),
    moyenne: Math.round((8 + ((i * 37) % 70) / 10) * 100) / 100,
    etat: ETATS[k],
  };
});
