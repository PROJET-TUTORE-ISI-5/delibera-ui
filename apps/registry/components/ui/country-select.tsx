"use client";

import * as React from "react";

import { Combobox } from "@/components/ui/combobox";

// Codes ISO 3166-1 alpha-2 ; les noms sont traduits par le navigateur (Intl.DisplayNames).
const CODES =
  "AF ZA AL DZ DE AD AO AG SA AR AM AU AT AZ BS BH BD BB BE BZ BJ BT BY BO BA BW BR BN BG BF BI KH CM CA CV CF CL CN CY CO KM CG CD KR KP CR CI HR CU DK DJ DM EG AE EC ER ES EE SZ US ET FJ FI FR GA GM GE GH GR GD GT GN GQ GW GY HT HN HU IN ID IQ IR IE IS IL IT JM JP JO KZ KE KG KI KW LA LS LV LB LR LY LI LT LU MK MG MY MW MV ML MT MA MH MU MR MX FM MD MC MN ME MZ MM NA NR NP NI NE NG NO NZ OM UG UZ PK PW PS PA PG PY NL PE PH PL PT QA RO GB RU RW KN SM VC LC SB SV WS ST SN RS SC SL SG SK SI SO SD SS LK SE CH SR SY TJ TZ TD CZ TH TL TG TO TT TN TM TR TV UA UY VU VA VE VN YE ZM ZW".split(" ");

function flag(code: string) {
  return String.fromCodePoint(...[...code].map((c) => 0x1f1e6 + c.charCodeAt(0) - 65));
}

/** Choix d'un pays avec recherche (nationalité d'un étudiant). Valeur = code ISO (« CM »). */
function CountrySelect({
  locale = "fr",
  priority = ["CM"],
  ...props
}: Omit<React.ComponentProps<typeof Combobox>, "options"> & { locale?: string; priority?: string[] }) {
  const options = React.useMemo(() => {
    const names = new Intl.DisplayNames([locale], { type: "region" });
    const all = CODES.map((c) => ({ value: c, label: `${flag(c)}  ${names.of(c) ?? c}` }));
    all.sort((a, b) => a.label.slice(4).localeCompare(b.label.slice(4), locale));
    const top = priority.map((p) => all.find((o) => o.value === p)).filter(Boolean) as typeof all;
    return [...top, ...all.filter((o) => !priority.includes(o.value))];
  }, [locale, priority]);
  return <Combobox options={options} placeholder="Choisir un pays" searchPlaceholder="Rechercher un pays…" {...props} />;
}

export { CountrySelect };
