"use client";

import * as React from "react";
import { BarChart3, FileText, Gavel, Scale, ShieldCheck, Upload } from "lucide-react";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { BentoCard, BentoGrid } from "@/components/ui/bento-grid";
import { BrandLogo } from "@/components/ui/brand-logo";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Cropper } from "@/components/ui/cropper";
import { InputField } from "@/components/ui/input-field";
import { LinearBackground } from "@/components/ui/linear-background";
import { Marquee } from "@/components/ui/marquee";
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { SettingsPanel, SettingsRow, SettingsSection } from "@/components/ui/settings-panel";
import { SelectField } from "@/components/ui/select-field";
import { Switch } from "@/components/ui/switch";
import { Demo, Section, panel } from "./_ui";

const PHOTO =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="480" height="360"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#597eff"/><stop offset="1" stop-color="#1745e8"/></linearGradient></defs><rect width="480" height="360" fill="url(#g)"/><circle cx="240" cy="150" r="70" fill="#f2f4ff"/><rect x="120" y="240" width="240" height="140" rx="70" fill="#f2f4ff"/></svg>',
  );

export function LayoutDemo() {
  return (
    <Section id="mise-en-page" title="Structure, médias et décor" description="Composants de structure, de recadrage et décoratifs repris d'Adxens.">
      <Demo label="LinearBackground (page de connexion)" className="overflow-hidden rounded-(--radius-card-lg) shadow-(--shadow-card)">
        <LinearBackground className="flex w-full justify-center px-6 py-12">
          <Card variant="elevated" className="w-full max-w-sm">
            <CardHeader><BrandLogo /><CardTitle className="mt-3">Connexion</CardTitle><CardDescription>Accès réservé aux membres de la scolarité et du jury.</CardDescription></CardHeader>
            <CardContent className="space-y-3">
              <InputField label="Identifiant" placeholder="m.kone" />
              <InputField label="Mot de passe" type="password" placeholder="••••••••" />
              <Button variant="primary" className="w-full">Se connecter</Button>
            </CardContent>
          </Card>
        </LinearBackground>
      </Demo>
      <div className="grid gap-4 lg:grid-cols-2">
        <Demo label="Accordion" className={panel}>
          <Accordion type="single" collapsible defaultValue="s1" className="w-full">
            <AccordionItem value="s1"><AccordionTrigger>Semestre 1 · 30 crédits</AccordionTrigger><AccordionContent>ISI1101 Algorithmique 1 (5) · ISI1102 Architecture (4) · ISI1103 Analyse 1 (5) …</AccordionContent></AccordionItem>
            <AccordionItem value="s2"><AccordionTrigger>Semestre 2 · 30 crédits</AccordionTrigger><AccordionContent>ISI1107 Algorithmique 2 (3) · ISI1108 Réseaux 1 (4) …</AccordionContent></AccordionItem>
            <AccordionItem value="regles"><AccordionTrigger>Comment est calculée la note retenue ?</AccordionTrigger><AccordionContent>Moyenne des EC pondérée par leurs crédits ; la note de rattrapage remplace la SN ou retient le maximum, selon la règle de l'école.</AccordionContent></AccordionItem>
          </Accordion>
        </Demo>
        <Demo label="SettingsPanel" className="">
          <SettingsPanel className="w-full">
            <SettingsSection title="Règle de validation d'une UE" description="Propre à chaque école (cahier §2.1).">
              <SettingsRow label="Note de validation" description="Note minimale pour valider un EC."><span className="text-sm font-medium tabular-nums">10 / 20</span></SettingsRow>
              <SettingsRow label="Rattrapage" description="Remplace la SN ou retient le maximum."><SelectField label="" className="w-40 [&_label]:hidden" options={[{ value: "rem", label: "Remplace SN" }, { value: "max", label: "Maximum" }]} defaultValue="rem" /></SettingsRow>
              <SettingsRow label="Notifications au jury" htmlFor="notif"><Switch id="notif" defaultChecked /></SettingsRow>
            </SettingsSection>
          </SettingsPanel>
        </Demo>
        <Demo label="ResizablePanelGroup" className="h-56 overflow-hidden rounded-(--radius-card) bg-bg-surface shadow-(--shadow-card)">
          <ResizablePanelGroup direction="horizontal">
            <ResizablePanel defaultSize={40} minSize={25}><div className="flex h-full items-center justify-center p-4 text-sm text-fg-tertiary">Liste des étudiants</div></ResizablePanel>
            <ResizableHandle withHandle />
            <ResizablePanel defaultSize={60}><div className="flex h-full items-center justify-center p-4 text-sm text-fg-tertiary">Dossier de l'étudiant</div></ResizablePanel>
          </ResizablePanelGroup>
        </Demo>
        <Demo label="ScrollArea, Separator" className={panel}>
          <ScrollArea className="h-40 w-full rounded-md border border-border-subtle">
            <div className="p-3 text-sm">
              {Array.from({ length: 20 }, (_, i) => (
                <React.Fragment key={i}>
                  <div className="py-1.5 tabular-nums">SJI24-{String(157 + i * 5).padStart(4, "0")}</div>
                  {i < 19 ? <Separator /> : null}
                </React.Fragment>
              ))}
            </div>
          </ScrollArea>
        </Demo>
        <Demo label="Cropper, AspectRatio" className={`${panel} grid grid-cols-2 gap-4`}>
          <Cropper image={PHOTO} />
          <AspectRatio ratio={3 / 4} className="overflow-hidden rounded-(--radius-row) bg-bg-inset">
            <img src={PHOTO} alt="Photo d'identité (exemple)" className="size-full object-cover" />
          </AspectRatio>
        </Demo>
        <Demo label="Carousel" className={`${panel} px-14`}>
          <Carousel className="w-full">
            <CarouselContent>
              {[["SJI", "Taux de réussite 86 %"], ["SJM", "Taux de réussite 81 %"], ["Ing 1", "112 admis sur 138"]].map(([t, d]) => (
                <CarouselItem key={t}><div className="flex h-32 flex-col items-center justify-center rounded-(--radius-row) bg-bg-inset"><p className="text-2xl font-semibold">{t}</p><p className="text-sm text-fg-tertiary">{d}</p></div></CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </Demo>
      </div>
      <Demo label="BentoGrid" className="">
        <BentoGrid className="w-full">
          <BentoCard colSpan={2} icon={<Gavel />} title="Délibération assistée" description="Propositions calculées à partir des règles de passage versionnées ; le jury statue sur les cas limites." />
          <BentoCard icon={<Upload />} title="Import des notes" description="Base existante en lecture seule ou fichier Excel." />
          <BentoCard icon={<Scale />} title="Règles paramétrables" description="Aucune règle codée en dur." />
          <BentoCard icon={<FileText />} title="PV officiels" description="Au format des modèles existants." />
          <BentoCard icon={<ShieldCheck />} title="Journal d'audit" description="Notes, règles et décisions tracées." />
        </BentoGrid>
      </Demo>
      <Demo label="Marquee" className={`${panel} block`}>
        <Marquee duration={25}>
          {["Session 1 ouverte jusqu'au 15/12", "Délibération Ing 1 le 18/12", "Rattrapages du 5 au 9 janvier", "Publication des résultats le 20/12"].map((t) => (
            <span key={t} className="flex items-center gap-2 text-sm text-fg-secondary"><BarChart3 className="size-4 text-brand-blue" />{t}</span>
          ))}
        </Marquee>
      </Demo>
    </Section>
  );
}
