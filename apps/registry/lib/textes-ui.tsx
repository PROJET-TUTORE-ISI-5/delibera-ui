"use client";

import * as React from "react";

/**
 * Textes des composants (fr par défaut, en fourni) : placer <TextesUiProvider langue="en"> autour
 * de l'application pour changer de langue, ou passer `traduire` pour brancher sa propre
 * bibliothèque (next-intl, i18next…) : `traduire={(cle, valeurs) => t(cle, valeurs)}`. Sans
 * fournisseur, tout reste en français. Les props de texte d'un composant (placeholder, emptyText…)
 * priment toujours.
 */

export type LangueUi = "fr" | "en";
type Valeurs = Record<string, string | number>;

export const TEXTES_UI = {
  fr: {
    "annuler": "Annuler",
    "aucunResultat": "Aucun résultat.",
    "aucuneLigne": "Aucune ligne",
    "choisir": "Choisir…",
    "choisirDate": "Choisir une date",
    "confirmer": "Confirmer",
    "contient": "Contient…",
    "copie": "Copié",
    "copier": "Copier",
    "credits": "Crédits",
    "creditsAnnuels": "Crédits annuels",
    "deplier": "Déplier",
    "deposerFichier": "Glissez votre fichier ici ou cliquez pour parcourir",
    "fermer": "Fermer",
    "filAriane": "Fil d’Ariane",
    "filtrer": "Filtrer {colonne}",
    "ko": "{taille} Ko",
    "mauvaisFormat": "« {nom} » n’est pas au bon format ({formats}).",
    "pagePrecedente": "Page précédente",
    "pageSuivante": "Page suivante",
    "plage": "{debut}–{fin} sur {total}",
    "plus": "Plus",
    "plusDePages": "Plus de pages",
    "precedent": "Précédent",
    "recherche": "Recherche",
    "rechercheCommande": "Rechercher une commande ou une page",
    "rechercheMatricule": "Matricule ou nom…",
    "rechercher": "Rechercher…",
    "replier": "Replier",
    "retirer": "Retirer",
    "selectionner": "Sélectionner {id}",
    "selectionnerPage": "Sélectionner la page",
    "selectionnes_one": " · {nombre} sélectionné",
    "selectionnes_other": " · {nombre} sélectionnés",
    "suivant": "Suivant",
    "toutEffacer": "Tout effacer",
    "tropLourd": "« {nom} » dépasse {max} Mo.",
    "zeroLigne": "0 ligne",
    "decisions.ADMIS": "Admis",
    "decisions.ADMIS_APRES_RATTRAPAGE": "Admis après rattrapage",
    "decisions.SOUS_CONDITION": "Sous condition",
    "decisions.A_DELIBERER": "À délibérer",
    "decisions.AJOURNE": "Ajourné",
    "decisions.BLOQUE_POUR_DETTE": "Bloqué pour dette",
    "monProfil": "Mon profil",
    "changerTheme": "Changer de thème",
    "seDeconnecter": "Se déconnecter",
  },
  en: {
    "annuler": "Cancel",
    "aucunResultat": "No results.",
    "aucuneLigne": "No rows",
    "choisir": "Choose…",
    "choisirDate": "Choose a date",
    "confirmer": "Confirm",
    "contient": "Contains…",
    "copie": "Copied",
    "copier": "Copy",
    "credits": "Credits",
    "creditsAnnuels": "Annual credits",
    "deplier": "Expand",
    "deposerFichier": "Drop your file here or click to browse",
    "fermer": "Close",
    "filAriane": "Breadcrumb",
    "filtrer": "Filter {colonne}",
    "ko": "{taille} KB",
    "mauvaisFormat": "“{nom}” is not in the right format ({formats}).",
    "pagePrecedente": "Previous page",
    "pageSuivante": "Next page",
    "plage": "{debut}–{fin} of {total}",
    "plus": "More",
    "plusDePages": "More pages",
    "precedent": "Previous",
    "recherche": "Search",
    "rechercheCommande": "Search for a command or a page",
    "rechercheMatricule": "Student ID or name…",
    "rechercher": "Search…",
    "replier": "Collapse",
    "retirer": "Remove",
    "selectionner": "Select {id}",
    "selectionnerPage": "Select the page",
    "selectionnes_one": " · {nombre} selected",
    "selectionnes_other": " · {nombre} selected",
    "suivant": "Next",
    "toutEffacer": "Clear all",
    "tropLourd": "“{nom}” exceeds {max} MB.",
    "zeroLigne": "0 rows",
    "decisions.ADMIS": "Passed",
    "decisions.ADMIS_APRES_RATTRAPAGE": "Passed after resit",
    "decisions.SOUS_CONDITION": "Conditional",
    "decisions.A_DELIBERER": "To deliberate",
    "decisions.AJOURNE": "Failed",
    "decisions.BLOQUE_POUR_DETTE": "Blocked for debt",
    "monProfil": "My profile",
    "changerTheme": "Change theme",
    "seDeconnecter": "Sign out",
  },
} as const;

/** Clé d'un texte ; un pluriel a deux formes, `cle_one` et `cle_other`, choisies par `valeurs.nombre`. */
export type CleUi = keyof (typeof TEXTES_UI)["fr"] extends infer K
  ? K extends `${infer B}_${"one" | "other"}`
    ? B
    : K
  : never;

type ContexteTextes = { langue: LangueUi; traduire?: (cle: CleUi, valeurs?: Valeurs) => string | undefined };

const Contexte = React.createContext<ContexteTextes>({ langue: "fr" });

function TextesUiProvider({
  langue = "fr",
  traduire,
  children,
}: {
  langue?: LangueUi;
  traduire?: (cle: CleUi, valeurs?: Valeurs) => string | undefined;
  children: React.ReactNode;
}) {
  const valeur = React.useMemo(() => ({ langue, traduire }), [langue, traduire]);
  return <Contexte.Provider value={valeur}>{children}</Contexte.Provider>;
}

/** Remplace `{nom}` par sa valeur. */
function remplir(texte: string, valeurs?: Valeurs): string {
  return valeurs ? texte.replace(/\{(\w+)\}/g, (m, nom: string) => (nom in valeurs ? String(valeurs[nom]) : m)) : texte;
}

/** `t(cle, valeurs)` dans la langue du fournisseur, et cette langue (formats de dates et nombres). */
function useTextesUi(): { t: (cle: CleUi, valeurs?: Valeurs) => string; langue: LangueUi } {
  const { langue, traduire } = React.useContext(Contexte);
  const t = React.useCallback(
    (cle: CleUi, valeurs?: Valeurs) => {
      const externe = traduire?.(cle, valeurs);
      if (externe !== undefined) return externe;
      const textes: Record<string, string> = TEXTES_UI[langue];
      const brut =
        textes[cle] ??
        (typeof valeurs?.nombre === "number"
          ? textes[`${cle}_${new Intl.PluralRules(langue).select(valeurs.nombre) === "one" ? "one" : "other"}`]
          : undefined) ??
        cle;
      return remplir(brut, valeurs);
    },
    [langue, traduire],
  );
  return { t, langue };
}

export { TextesUiProvider, useTextesUi };
