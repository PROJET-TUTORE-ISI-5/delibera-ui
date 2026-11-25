"use client";

import * as React from "react";
import { ChevronRight, FileText } from "lucide-react";

import { Alert, AlertDescription } from "@/components/ui/alert";
import { Topbar } from "@/components/ui/app-shell";
import { DecisionBadge, type EtatDecision } from "@/components/ui/badge";
import { BrandLogo } from "@/components/ui/brand-logo";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { ConfirmButton } from "@/components/ui/confirm-button";
import { CreditGauge } from "@/components/ui/credit-gauge";
import { DataGrid, type DataGridColumn } from "@/components/ui/data-grid";
import { DecisionRadioGroup } from "@/components/ui/decision-radio-group";
import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field";
import { FilterBar, FilterSearch } from "@/components/ui/filter";
import { Input } from "@/components/ui/input";
import { List, ListItem } from "@/components/ui/list-item";
import { MultiSelect } from "@/components/ui/multiselect";
import { NavUser } from "@/components/ui/nav-user";
import { PageActions, PageHeader } from "@/components/ui/page-header";
import { SearchHighlight } from "@/components/ui/search-highlight";
import { SelectMenu } from "@/components/ui/select-menu";
import { Sheet, SheetBody, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { StatCard } from "@/components/ui/stat-card";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/components/ui/toast";
import { PROPOSITIONS, type Proposition } from "./data";
import { Section } from "./_ui";

/** EC non validés du niveau (ResultatEC non acquis), notes sur 20 avec deux décimales. */
const EC_NON_VALIDES = [
  { code: "ISI1107-1", libelle: "Algorithmique 2", ue: "ISI1107", credits: 3, note: "8,50" },
  { code: "ISI1110-1", libelle: "Anglais 1", ue: "ISI1110", credits: 2, note: "9,00" },
  { code: "ISI1103-2", libelle: "Analyse 1", ue: "ISI1103", credits: 5, note: "7,00" },
  { code: "ISI1112-1", libelle: "Projet personnel", ue: "ISI1112", credits: 4, note: "6,50" },
  { code: "ISI1114-1", libelle: "Électronique", ue: "ISI1114", credits: 4, note: "5,00" },
];

/** UE non validées, candidates aux UE exigées et aux UE prioritaires (A7). */
const UE_NON_VALIDEES = [
  { code: "ISI1107", libelle: "Algorithmique et programmation 2" },
  { code: "ISI1110", libelle: "Langues 1" },
  { code: "ISI1103", libelle: "Mathématiques 1" },
  { code: "ISI1112", libelle: "Projet personnel et professionnel" },
  { code: "ISI1114", libelle: "Électronique" },
];

const SEUIL = 45;

function Dossier({ p, marge, onClose }: { p: Proposition; marge: number; onClose: () => void }) {
  const seuilLimite = SEUIL - marge;
  const [etat, setEtat] = React.useState<EtatDecision>("SOUS_CONDITION");
  const [ues, setUes] = React.useState<string[]>(["ISI1107"]);
  const [motif, setMotif] = React.useState("Dans la marge (42 crédits pour un seuil de 45) ; passage si l'UE ISI1107 est validée au rattrapage.");
  const [tried, setTried] = React.useState(false);
  return (
    <>
      <SheetHeader>
        <div className="flex items-center justify-between gap-3 pr-2">
          <SheetTitle>
            {p.nom} · <span className="tabular-nums">{p.matricule}</span>
          </SheetTitle>
          <DecisionBadge etat={p.etat} />
        </div>
        <SheetDescription>SJI · Ingénieur, niveau 1, tronc commun · Session normale 2026-2027</SheetDescription>
      </SheetHeader>
      <SheetBody className="space-y-5">
        <div className="space-y-3">
          <p className="text-sm font-semibold">Situation académique</p>
          <List>
            <ListItem label="Crédits annuels" value={`${p.annuels} / 60`} />
            <ListItem label="Crédits cumulés" value={p.cumules} />
            <ListItem label="Dette de l'année" value={`${60 - p.annuels} crédits`} />
          </List>
          <CreditGauge value={p.annuels} thresholds={[{ value: seuilLimite, label: "seuil limite", tone: "warning" }, { value: SEUIL, label: "seuil" }]} />
          <p className="text-xs text-fg-tertiary">
            Proposition : crédits annuels {p.annuels} {p.annuels < SEUIL ? "<" : "≥"} {SEUIL} ; seuil limite {seuilLimite} ; règle ING-N1-N2 version 1
          </p>
        </div>
        <Collapsible>
          <p className="mb-1 text-sm font-semibold">EC non validés</p>
          <List>
            {EC_NON_VALIDES.slice(0, 3).map((e) => (
              <ListItem key={e.code} label={`${e.code} ${e.libelle}`} description={`UE ${e.ue} · ${e.credits} crédits`} value={`${e.note} / 20`} />
            ))}
          </List>
          <CollapsibleContent>
            <List>
              {EC_NON_VALIDES.slice(3).map((e) => (
                <ListItem key={e.code} label={`${e.code} ${e.libelle}`} description={`UE ${e.ue} · ${e.credits} crédits`} value={`${e.note} / 20`} />
              ))}
            </List>
          </CollapsibleContent>
          <CollapsibleTrigger asChild>
            <Button variant="link" size="sm" className="px-0">… et 2 autres EC (8 crédits)</Button>
          </CollapsibleTrigger>
        </Collapsible>
        <Alert variant="info" icon={false} className="border-brand-blue/30 bg-brand-blue-soft">
          <p className="font-medium text-fg-primary">Options de relèvement</p>
          <AlertDescription>
            <ol className="mt-1 space-y-1">
              <li><span className="tabular-nums">1.</span> Algorithmique 2 : 8,50 → 10,00 (+1,50 point) · {p.annuels + 3} crédits</li>
              <li><span className="tabular-nums">2.</span> Analyse 1 : 7,00 → 10,00 (+3,00 points) · {p.annuels + 5} crédits</li>
            </ol>
            <p className="mt-2 font-medium text-fg-primary">UE prioritaires pour le rattrapage</p>
            ISI1107 Algorithmique et programmation 2 · 3 crédits apportés (manque {Math.max(0, SEUIL - p.annuels)})
          </AlertDescription>
        </Alert>
        <div className="space-y-3">
          <p className="text-sm font-semibold">Décision du jury</p>
          <DecisionRadioGroup value={etat} onValueChange={setEtat} />
          {etat === "SOUS_CONDITION" ? (
            <Field>
              <FieldLabel>UE exigées</FieldLabel>
              <MultiSelect value={ues} onValueChange={setUes} placeholder="UE à valider au rattrapage" options={UE_NON_VALIDEES.map((u) => ({ value: u.code, label: `${u.code} ${u.libelle}` }))} />
              <FieldDescription>Le passage n'est acquis que si ces UE sont validées au rattrapage.</FieldDescription>
            </Field>
          ) : null}
          <Field invalid={tried && !motif.trim()}>
            <FieldLabel htmlFor="motif" required>Motif</FieldLabel>
            <Textarea id="motif" value={motif} onChange={(e) => setMotif(e.target.value)} aria-invalid={tried && !motif.trim()} />
            <FieldError>{tried && !motif.trim() ? "Le motif est obligatoire." : null}</FieldError>
            <FieldDescription>Décision journalisée avec son auteur, sa date et la proposition d'origine.</FieldDescription>
          </Field>
        </div>
      </SheetBody>
      <SheetFooter>
        <Button onClick={onClose}>Annuler</Button>
        <Button
          variant="primary"
          onClick={() => {
            setTried(true);
            if (!motif.trim()) return;
            toast.success("Décision enregistrée", { description: `${p.nom} · ${etat.replaceAll("_", " ")}` });
            onClose();
          }}
        >
          Enregistrer la décision
        </Button>
      </SheetFooter>
    </>
  );
}

export function DeliberationDemo() {
  const [q, setQ] = React.useState("");
  const [etat, setEtat] = React.useState("");
  const [filiere, setFiliere] = React.useState("tc");
  const [marge, setMarge] = React.useState("3");
  const m = Math.max(0, Number(marge) || 0);
  const [open, setOpen] = React.useState<Proposition | null>(null);

  const rows = PROPOSITIONS.filter((p) => (!etat || p.etat === etat) && (!q || `${p.matricule} ${p.nom}`.toLowerCase().includes(q.toLowerCase())));
  const count = (e: string[]) => PROPOSITIONS.filter((p) => e.includes(p.etat)).length;

  const columns: DataGridColumn<Proposition>[] = [
    { id: "matricule", header: "Matricule", accessor: (r) => r.matricule, filterable: true, cell: (r) => <span className="tabular-nums text-fg-tertiary"><SearchHighlight text={r.matricule} query={q} /></span> },
    { id: "nom", header: "Nom et prénom", accessor: (r) => r.nom, filterable: true, cell: (r) => <span className="font-medium text-fg-primary"><SearchHighlight text={r.nom} query={q} /></span> },
    { id: "annuels", header: "Crédits an.", accessor: (r) => r.annuels, numeric: true },
    { id: "cumules", header: "Cumulés", accessor: (r) => r.cumules, numeric: true },
    { id: "moyenne", header: "Moyenne", accessor: (r) => r.moyenne, numeric: true, cell: (r) => r.moyenne.toLocaleString("fr-FR", { minimumFractionDigits: 2 }) },
    { id: "etat", header: "Proposition", accessor: (r) => r.etat, cell: (r) => <DecisionBadge etat={r.etat} /> },
    {
      id: "action",
      header: "Action",
      accessor: () => "",
      sortable: false,
      cell: (r) => (
        <Button variant="link" size="sm" className="px-0" onClick={(e) => (e.stopPropagation(), setOpen(r))}>
          {r.etat === "A_DELIBERER" || r.etat === "SOUS_CONDITION" ? "Statuer" : "Voir"}
          <ChevronRight />
        </Button>
      ),
    },
  ];

  return (
    <Section id="maquettes" title="Maquettes du cahier de conception" description="Maquette 1 (tableau de bord de la délibération) et maquette 2 (dossier étudiant et décision du jury), construites avec les composants. Cliquez sur « Statuer ».">
      <div className="overflow-hidden rounded-(--radius-card-lg) bg-bg-app shadow-(--shadow-card)">
        <Topbar
          start={<><BrandLogo inverse size="sm" /><span className="hidden text-sm text-white/80 sm:inline">Saint Jean Ingénieur (SJI)</span></>}
          end={<NavUser compact inverse name="M. Koné" role="Président du jury" onLogout={() => {}} />}
        />
        <div className="space-y-5 p-5">
          <PageHeader
            breadcrumb={
              <Breadcrumb>
                <BreadcrumbList>
                  <BreadcrumbItem><BreadcrumbLink href="#">SJI</BreadcrumbLink></BreadcrumbItem>
                  <BreadcrumbSeparator />
                  <BreadcrumbItem><BreadcrumbLink href="#">2026-2027</BreadcrumbLink></BreadcrumbItem>
                  <BreadcrumbSeparator />
                  <BreadcrumbItem><BreadcrumbPage>Ingénieur, niveau 1 · session normale</BreadcrumbPage></BreadcrumbItem>
                </BreadcrumbList>
              </Breadcrumb>
            }
            title="Tableau de bord de la délibération"
            description={`${PROPOSITIONS.length} étudiants · pré-délibérée · règle ING-N1-N2 version 1 (figée)`}
          />
          <FilterBar>
            <SelectMenu label="Filière" value={filiere} onValueChange={setFiliere} options={[{ value: "tc", label: "Tronc commun" }, { value: "gl", label: "Génie logiciel" }, { value: "rt", label: "Réseaux et télécoms" }]} />
            <SelectMenu
              label="État"
              allLabel="tous"
              value={etat}
              onValueChange={setEtat}
              options={[
                { value: "ADMIS", label: "Admis" },
                { value: "ADMIS_APRES_RATTRAPAGE", label: "Admis après rattrapage" },
                { value: "SOUS_CONDITION", label: "Sous condition" },
                { value: "A_DELIBERER", label: "À délibérer" },
                { value: "AJOURNE", label: "Ajourné" },
                { value: "BLOQUE_POUR_DETTE", label: "Bloqué pour dette" },
              ]}
            />
            <FilterSearch value={q} onValueChange={setQ} placeholder="Matricule ou nom…" className="ml-auto" />
          </FilterBar>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            <StatCard tone="success" value={count(["ADMIS", "ADMIS_APRES_RATTRAPAGE"])} label="Admis" active={etat === "ADMIS"} onClick={() => setEtat(etat === "ADMIS" ? "" : "ADMIS")} />
            <StatCard tone="warning" value={count(["A_DELIBERER"])} label="À délibérer" active={etat === "A_DELIBERER"} onClick={() => setEtat(etat === "A_DELIBERER" ? "" : "A_DELIBERER")} />
            <StatCard tone="warning" value={count(["SOUS_CONDITION"])} label="Sous condition" active={etat === "SOUS_CONDITION"} onClick={() => setEtat(etat === "SOUS_CONDITION" ? "" : "SOUS_CONDITION")} />
            <StatCard tone="danger" value={count(["AJOURNE", "BLOQUE_POUR_DETTE"])} label="Ajourné" active={etat === "AJOURNE"} onClick={() => setEtat(etat === "AJOURNE" ? "" : "AJOURNE")} />
          </div>
          <div className="flex flex-wrap items-center gap-3 text-sm">
            <span className="text-fg-secondary">Seuil : <strong className="tabular-nums">{SEUIL} crédits</strong></span>
            <span className="text-fg-secondary">Marge :</span>
            <Input size="sm" className="w-16" value={marge} onChange={(e) => setMarge(e.target.value)} aria-label="Marge en crédits" />
            <span className="text-fg-secondary">Seuil limite : <strong className="tabular-nums">{SEUIL - m} crédits</strong></span>
            <Button variant="primary" size="sm" onClick={() => toast.success(`Marge fixée à ${m} crédits`, { description: `Seuil limite ${SEUIL - m} : les propositions ont été recalculées.` })}>Fixer la marge</Button>
          </div>
          <DataGrid data={rows} columns={columns} getRowId={(r) => r.matricule} onRowClick={setOpen} maxHeight={420} emptyTitle="Aucun étudiant" emptyDescription="Modifiez les filtres." />
          <PageActions start="Données fictives">
            <Button><FileText />Générer le PV</Button>
            <ConfirmButton
              variant="primary"
              title="Valider et clôturer la délibération ?"
              description="Les notes et les décisions seront figées. Seul le président pourra rouvrir la délibération, sur réclamation et avec un motif."
              confirmLabel="Clôturer"
              onConfirm={() => toast.success("Délibération clôturée", { description: "PV disponible dans « Rapports »." })}
            >
              Valider et clôturer
            </ConfirmButton>
          </PageActions>
        </div>
      </div>
      <Sheet open={!!open} onOpenChange={(o) => !o && setOpen(null)}>
        <SheetContent className="sm:max-w-lg">{open ? <Dossier p={open} marge={m} onClose={() => setOpen(null)} /> : null}</SheetContent>
      </Sheet>
    </Section>
  );
}
