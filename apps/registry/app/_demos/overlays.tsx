"use client";

import * as React from "react";
import { Calculator, ChevronDown, FileText, Gavel, Info, LogOut, MoreHorizontal, Scale, Search, Settings, Upload, Users } from "lucide-react";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { DecisionBadge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandSeparator, CommandShortcut } from "@/components/ui/command";
import { ConfirmButton } from "@/components/ui/confirm-button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Drawer, DrawerClose, DrawerContent, DrawerDescription, DrawerFooter, DrawerHeader, DrawerTitle, DrawerTrigger } from "@/components/ui/drawer";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuShortcut, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Field, FieldLabel } from "@/components/ui/field";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card";
import { Input } from "@/components/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Sheet, SheetBody, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/components/ui/toast";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { Demo, Section } from "./_ui";

export function OverlaysDemo() {
  const [cmd, setCmd] = React.useState(false);
  React.useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setCmd((o) => !o);
      }
    };
    document.addEventListener("keydown", h);
    return () => document.removeEventListener("keydown", h);
  }, []);
  return (
    <Section id="retours" title="Retours et superpositions" description="Charte : toute action danger (clôture, réouverture) est suivie d'une boîte de confirmation.">
      <div className="grid gap-3 md:grid-cols-2">
        <Alert variant="info"><AlertTitle>Session ouverte</AlertTitle><AlertDescription>La saisie des notes est ouverte jusqu'au 15 décembre.</AlertDescription></Alert>
        <Alert variant="success"><AlertTitle>Délibération clôturée</AlertTitle><AlertDescription>Le PV est disponible dans « Rapports ».</AlertDescription></Alert>
        <Alert variant="warning"><AlertTitle>3 anomalies à l'import</AlertTitle><AlertDescription>Matricules inconnus : la délibération reste possible.</AlertDescription></Alert>
        <Alert variant="danger"><AlertTitle>Base existante injoignable</AlertTitle><AlertDescription>Utilisez l'import Excel en solution de repli.</AlertDescription></Alert>
      </div>
      <Demo label="Toast, ConfirmButton, Dialog, AlertDialog, Sheet, Drawer, CommandDialog (⌘K)">
        <Button onClick={() => toast.success("Notes enregistrées")}>Toast succès</Button>
        <Button onClick={() => toast.error("Import échoué", { description: "La colonne « matricule » est introuvable." })}>Toast erreur</Button>
        <ConfirmButton title="Rouvrir la délibération ?" description="Les décisions redeviennent modifiables. Le motif est journalisé." confirmLabel="Rouvrir" onConfirm={() => toast.warning("Délibération rouverte")}>Rouvrir</ConfirmButton>
        <Dialog>
          <DialogTrigger asChild><Button>Modifier la note</Button></DialogTrigger>
          <DialogContent>
            <DialogHeader><DialogTitle>Modifier la note</DialogTitle><DialogDescription>NGONO Paul · ISI1107 · SN</DialogDescription></DialogHeader>
            <Field><FieldLabel htmlFor="dn">Nouvelle note</FieldLabel><Input id="dn" defaultValue="8,5" rightItem="/ 20" /></Field>
            <Field><FieldLabel htmlFor="dm" required>Motif</FieldLabel><Textarea id="dm" placeholder="Erreur de report, recorrection…" /></Field>
            <DialogFooter><DialogClose asChild><Button>Annuler</Button></DialogClose><DialogClose asChild><Button variant="primary" onClick={() => toast.success("Note modifiée et journalisée")}>Enregistrer</Button></DialogClose></DialogFooter>
          </DialogContent>
        </Dialog>
        <AlertDialog>
          <AlertDialogTrigger asChild><Button variant="primary">Publier les résultats</Button></AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader><AlertDialogTitle>Publier les résultats ?</AlertDialogTitle><AlertDialogDescription>132 étudiants seront notifiés. Les notes seront verrouillées.</AlertDialogDescription></AlertDialogHeader>
            <AlertDialogFooter><AlertDialogCancel>Annuler</AlertDialogCancel><AlertDialogAction onClick={() => toast.success("Résultats publiés")}>Publier</AlertDialogAction></AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
        <Sheet>
          <SheetTrigger asChild><Button>Filtres avancés</Button></SheetTrigger>
          <SheetContent>
            <SheetHeader><SheetTitle>Filtres avancés</SheetTitle><SheetDescription>Affinez la liste des propositions.</SheetDescription></SheetHeader>
            <SheetBody className="space-y-4"><Field><FieldLabel>Crédits annuels minimum</FieldLabel><Input defaultValue="40" /></Field><Field><FieldLabel>Moyenne minimum</FieldLabel><Input defaultValue="9" rightItem="/ 20" /></Field></SheetBody>
            <SheetFooter><Button>Réinitialiser</Button><Button variant="primary">Appliquer</Button></SheetFooter>
          </SheetContent>
        </Sheet>
        <Drawer>
          <DrawerTrigger asChild><Button>Drawer (mobile)</Button></DrawerTrigger>
          <DrawerContent>
            <DrawerHeader><DrawerTitle>NGONO Paul</DrawerTitle><DrawerDescription>42 / 60 crédits · À délibérer</DrawerDescription></DrawerHeader>
            <DrawerFooter><Button variant="primary">Statuer</Button><DrawerClose asChild><Button>Fermer</Button></DrawerClose></DrawerFooter>
          </DrawerContent>
        </Drawer>
        <Button variant="soft" onClick={() => setCmd(true)}><Search />Rechercher<kbd className="ml-2 rounded border border-border-subtle bg-bg-surface px-1 text-[10px]">⌘K</kbd></Button>
        <CommandDialog open={cmd} onOpenChange={setCmd}>
          <CommandInput placeholder="Étudiant, page, action…" />
          <CommandList>
            <CommandEmpty>Aucun résultat.</CommandEmpty>
            <CommandGroup heading="Pages">
              <CommandItem><Gavel />Délibération<CommandShortcut>G D</CommandShortcut></CommandItem>
              <CommandItem><Upload />Import des notes</CommandItem>
              <CommandItem><Scale />Règles de passage</CommandItem>
              <CommandItem><FileText />PV et listes</CommandItem>
            </CommandGroup>
            <CommandSeparator />
            <CommandGroup heading="Étudiants">
              <CommandItem><Users />NGONO Paul · SJI24-0157</CommandItem>
              <CommandItem><Users />MBARGA Aline · SJI24-0162</CommandItem>
            </CommandGroup>
            <CommandGroup heading="Actions">
              <CommandItem><Calculator />Recalculer les propositions</CommandItem>
            </CommandGroup>
          </CommandList>
        </CommandDialog>
      </Demo>
      <Demo label="DropdownMenu, Popover, HoverCard, Tooltip">
        <DropdownMenu>
          <DropdownMenuTrigger asChild><Button>Actions<ChevronDown /></Button></DropdownMenuTrigger>
          <DropdownMenuContent align="start" className="w-56">
            <DropdownMenuLabel>NGONO Paul</DropdownMenuLabel>
            <DropdownMenuItem><FileText />Voir le relevé<DropdownMenuShortcut>⌘R</DropdownMenuShortcut></DropdownMenuItem>
            <DropdownMenuItem><Gavel />Statuer</DropdownMenuItem>
            <DropdownMenuItem><Settings />Historique</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem destructive><LogOut />Retirer de la session</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        <Popover>
          <PopoverTrigger asChild><Button variant="ghost"><Info />Règle ING-N1-N2 version 1</Button></PopoverTrigger>
          <PopoverContent align="start">
            <p className="font-medium">Règle de passage Ing 1 → Ing 2</p>
            <ul className="mt-2 list-disc space-y-1 pl-4 text-fg-tertiary"><li>CREDITS_ANNUELS ≥ 45</li><li>DETTE_NIVEAU(1) ≤ 15 (non dérogeable)</li></ul>
          </PopoverContent>
        </Popover>
        <HoverCard>
          <HoverCardTrigger asChild><a href="#" className="text-sm font-medium text-brand-blue underline-offset-4 hover:underline">SJI24-0157</a></HoverCardTrigger>
          <HoverCardContent>
            <div className="flex gap-3"><Avatar size="lg"><AvatarFallback>NP</AvatarFallback></Avatar><div className="space-y-1"><p className="font-medium">NGONO Paul</p><p className="text-xs text-fg-tertiary">Ing 1 · 42 / 60 crédits</p><DecisionBadge etat="A_DELIBERER" /></div></div>
          </HoverCardContent>
        </HoverCard>
        <Tooltip><TooltipTrigger asChild><Button variant="ghost" size="icon" aria-label="Plus"><MoreHorizontal /></Button></TooltipTrigger><TooltipContent>Plus d'actions</TooltipContent></Tooltip>
      </Demo>
    </Section>
  );
}
