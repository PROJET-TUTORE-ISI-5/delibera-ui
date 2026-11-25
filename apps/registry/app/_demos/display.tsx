"use client";

import * as React from "react";
import { Bar, BarChart, CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts";
import { BookOpen, Building2, CheckCircle2, ClipboardCheck, FileSpreadsheet, FileText, GraduationCap, Lock, Pencil, Upload } from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge, DecisionBadge, DECISION_STATES, type EtatDecision } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer, ChartLegend, ChartLegendContent, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart";
import { CreditGauge } from "@/components/ui/credit-gauge";
import { EmptyState } from "@/components/ui/empty-state";
import { Item, ItemActions, ItemContent, ItemDescription, ItemGroup, ItemMedia, ItemTitle } from "@/components/ui/item";
import { List, ListItem } from "@/components/ui/list-item";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { StatCard } from "@/components/ui/stat-card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Timeline, TimelineItem } from "@/components/ui/timeline";
import { Tree } from "@/components/ui/tree";
import { Demo, Section, panel } from "./_ui";

const stats = [
  { niveau: "Ing 1", admis: 112, deliberer: 9, ajourne: 14 },
  { niveau: "Ing 2", admis: 98, deliberer: 6, ajourne: 11 },
  { niveau: "Ing 3", admis: 87, deliberer: 4, ajourne: 7 },
  { niveau: "Ing 4", admis: 76, deliberer: 3, ajourne: 5 },
  { niveau: "Ing 5", admis: 70, deliberer: 1, ajourne: 2 },
];
const evolution = [
  { annee: "2022", taux: 78 }, { annee: "2023", taux: 81 }, { annee: "2024", taux: 79 }, { annee: "2025", taux: 84 }, { annee: "2026", taux: 86 },
];
const statsConfig: ChartConfig = {
  admis: { label: "Admis", color: "var(--status-success)" },
  deliberer: { label: "À délibérer", color: "var(--status-warning)" },
  ajourne: { label: "Ajourné", color: "var(--status-danger)" },
};

export function DisplayDemo() {
  const [sel, setSel] = React.useState("isi-3");
  return (
    <Section id="donnees" title="Affichage de données" description="Charte : pastilles d'état arrondies en majuscules, tableaux à lignes alternées et en-têtes fixes, chiffres tabulaires.">
      <Demo label="DecisionBadge (6 états du cahier) et Badge">
        {(Object.keys(DECISION_STATES) as EtatDecision[]).map((e) => <DecisionBadge key={e} etat={e} />)}
        <Badge variant="success-soft">Notes complètes</Badge>
        <Badge variant="warning-soft">Notes manquantes</Badge>
        <Badge variant="violet">Session 2</Badge>
      </Demo>
      <div className="grid gap-3 md:grid-cols-4">
        <StatCard tone="success" value="112" label="Admis" hint="+6 après rattrapage" />
        <StatCard tone="warning" value="9" label="À délibérer" />
        <StatCard tone="warning" value="3" label="Sous condition" />
        <StatCard tone="danger" value="14" label="Ajourné" />
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <Demo label="Chart : décisions par niveau" className={panel}>
          <ChartContainer config={statsConfig} className="h-64 w-full">
            <BarChart data={stats} margin={{ left: -16 }}>
              <CartesianGrid vertical={false} />
              <XAxis dataKey="niveau" tickLine={false} axisLine={false} />
              <YAxis tickLine={false} axisLine={false} />
              <ChartTooltip content={<ChartTooltipContent />} />
              <ChartLegend content={<ChartLegendContent />} />
              <Bar dataKey="admis" stackId="a" fill="var(--color-admis)" radius={[0, 0, 0, 0]} />
              <Bar dataKey="deliberer" stackId="a" fill="var(--color-deliberer)" />
              <Bar dataKey="ajourne" stackId="a" fill="var(--color-ajourne)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ChartContainer>
        </Demo>
        <Demo label="Chart : taux de réussite (%)" className={panel}>
          <ChartContainer config={{ taux: { label: "Taux de réussite", color: "var(--brand-blue)" } }} className="h-64 w-full">
            <LineChart data={evolution} margin={{ left: -16, right: 12 }}>
              <CartesianGrid vertical={false} />
              <XAxis dataKey="annee" tickLine={false} axisLine={false} />
              <YAxis domain={[60, 100]} tickLine={false} axisLine={false} />
              <ChartTooltip content={<ChartTooltipContent formatter={(v) => `${v} %`} />} />
              <Line dataKey="taux" stroke="var(--color-taux)" strokeWidth={2} dot={{ r: 3 }} />
            </LineChart>
          </ChartContainer>
        </Demo>
        <Demo label="Table (lignes alternées, en-tête fixe)" className="">
          <Table stickyHeader containerStyle={{ maxHeight: 240 }}>
            <TableHeader><TableRow><TableHead>Code</TableHead><TableHead>UE</TableHead><TableHead numeric>Crédits</TableHead><TableHead numeric>Note</TableHead><TableHead>Statut</TableHead></TableRow></TableHeader>
            <TableBody>
              {[["ISI1101", "Algorithmique 1", 5, "14,50", true], ["ISI1102", "Architecture", 4, "12,00", true], ["ISI1103", "Analyse 1", 5, "7,00", false], ["ISI1104", "Algèbre 1", 5, "11,25", true], ["ISI1107", "Algorithmique 2", 3, "8,50", false], ["ISI1110", "Anglais 1", 2, "9,00", false], ["ISI1111", "Communication", 2, "13,75", true]].map(([c, l, cr, n, v]) => (
                <TableRow key={c as string}><TableCell className="tabular-nums text-fg-tertiary">{c}</TableCell><TableCell className="font-medium text-fg-primary">{l}</TableCell><TableCell numeric>{cr}</TableCell><TableCell numeric>{n}</TableCell><TableCell>{v ? <Badge variant="green" layout="dot" shape="pill">Validée</Badge> : <Badge variant="red" layout="dot" shape="pill">Non validée</Badge>}</TableCell></TableRow>
              ))}
            </TableBody>
          </Table>
        </Demo>
        <Demo label="CreditGauge, Progress, List" className={`${panel} space-y-4`}>
          <CreditGauge value={42} thresholds={[{ value: 42, label: "seuil limite", tone: "warning" }, { value: 45, label: "seuil" }]} />
          <CreditGauge value={52} label="Crédits annuels (admis)" thresholds={[{ value: 45, label: "seuil" }]} />
          <div className="space-y-1.5"><div className="flex justify-between text-sm"><span>Saisie des notes</span><span className="tabular-nums text-fg-tertiary">82 %</span></div><Progress value={82} /></div>
          <List>
            <ListItem label="Crédits annuels" value="42 / 60" />
            <ListItem label="Crédits cumulés" value="42" />
            <ListItem label="Dette de l'année" description="Niveau 1" value="18 crédits" />
          </List>
        </Demo>
        <Demo label="Card" className="grid gap-4 sm:grid-cols-2">
          {(["default", "outline"] as const).map((v) => (
            <Card key={v} variant={v}>
              <CardHeader><CardTitle>NGONO Paul</CardTitle><CardDescription>SJI24-0157 · Ing 1</CardDescription><CardAction><DecisionBadge etat="A_DELIBERER" /></CardAction></CardHeader>
              <CardContent><p className="text-2xl font-semibold tracking-display tabular-nums">42 / 60</p><p className="text-xs text-fg-tertiary">crédits annuels</p></CardContent>
              <CardFooter><Button variant="primary" size="sm">Statuer</Button><Button variant="ghost" size="sm">Relevé</Button></CardFooter>
            </Card>
          ))}
        </Demo>
        <Demo label="Item, Avatar, Skeleton" className={`${panel} space-y-3`}>
          <ItemGroup className="w-full">
            <Item variant="outline"><ItemMedia variant="icon"><FileSpreadsheet /></ItemMedia><ItemContent><ItemTitle>notes_S1_ING1.xlsx</ItemTitle><ItemDescription>Importé le 12/11 · 1 248 notes · 3 anomalies</ItemDescription></ItemContent><ItemActions><Button size="sm">Rapport</Button></ItemActions></Item>
            <Item variant="outline"><ItemMedia><Avatar><AvatarFallback>MK</AvatarFallback></Avatar></ItemMedia><ItemContent><ItemTitle>M. Koné</ItemTitle><ItemDescription>Président du jury · SJI</ItemDescription></ItemContent><ItemActions><Badge variant="blue" shape="pill">Président</Badge></ItemActions></Item>
          </ItemGroup>
          <div className="flex w-full items-center gap-3"><Skeleton className="size-10 rounded-full" /><div className="flex-1 space-y-2"><Skeleton className="h-3 w-2/3" /><Skeleton className="h-3 w-1/3" /></div></div>
        </Demo>
        <Demo label="Timeline (journal d'audit)" className={panel}>
          <Timeline className="w-full">
            <TimelineItem tone="success" icon={<CheckCircle2 />} title="Décision : SOUS CONDITION" time="24/11 · 14:32">M. Koné · NGONO Paul · « Dans la marge ; UE exigée : ISI1107 »</TimelineItem>
            <TimelineItem tone="warning" icon={<Pencil />} title="Note modifiée : ISI1107-1 SN 7,50 → 8,50" time="24/11 · 10:05">A. Fouda (gestionnaire) · réclamation acceptée</TimelineItem>
            <TimelineItem tone="brand" icon={<Upload />} title="Import Excel : notes_S1_ING1.xlsx" time="12/11 · 09:12">1 248 notes · 3 anomalies</TimelineItem>
            <TimelineItem icon={<Lock />} title="Règle ING-N1-N2 version 1 figée" time="10/11 · 16:40" />
          </Timeline>
        </Demo>
        <Demo label="Tree (référentiel académique)" className={panel}>
          <Tree
            className="w-full"
            selected={sel}
            onSelect={setSel}
            defaultExpanded={["sji", "sji-ing", "sji-ing-isi"]}
            nodes={[
              { id: "sji", label: "SJI", icon: <Building2 />, children: [
                { id: "sji-ing", label: "Cycle Ingénieur", icon: <GraduationCap />, children: [
                  { id: "sji-ing-tc", label: "Tronc commun", meta: "Ing 1–2", icon: <BookOpen /> },
                  { id: "sji-ing-isi", label: "ISI", meta: "Ing 3–5", icon: <BookOpen />, children: [{ id: "isi-3", label: "Ing 3", meta: "12 UE" }, { id: "isi-4", label: "Ing 4", meta: "11 UE" }, { id: "isi-5", label: "Ing 5", meta: "8 UE" }] },
                  { id: "sji-ing-srt", label: "SRT", meta: "Ing 3–5", icon: <BookOpen /> },
                ] },
              ] },
              { id: "sjm", label: "SJM", icon: <Building2 />, children: [{ id: "sjm-lic", label: "Licence", icon: <GraduationCap /> }] },
            ]}
          />
        </Demo>
        <Demo label="EmptyState" className="">
          <EmptyState className="bg-bg-surface" icon={<ClipboardCheck />} title="Aucune note importée" description="Importez le fichier Excel de la session ou synchronisez la base existante." action={<><Button variant="primary" size="sm"><Upload />Importer</Button><Button size="sm"><FileText />Modèle</Button></>} />
        </Demo>
      </div>
    </Section>
  );
}
