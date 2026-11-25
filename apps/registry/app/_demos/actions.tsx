"use client";

import { FileText, Gavel, Plus, Upload } from "lucide-react";

import { Button } from "@/components/ui/button";
import { ConfirmButton } from "@/components/ui/confirm-button";
import { CopyButton } from "@/components/ui/copy-button";
import { toast } from "@/components/ui/toast";
import { Demo, Section } from "./_ui";

export function ActionsDemo() {
  return (
    <Section id="actions" title="Boutons" description="Charte : hauteur 36 px, coins 6 px ; principal = fond bleu ; secondaire = fond blanc ; danger toujours suivi d'une confirmation.">
      <Demo label="Variantes">
        <Button variant="primary"><Gavel />Lancer la pré-délibération</Button>
        <Button><FileText />Générer le PV</Button>
        <Button variant="ghost">Annuler</Button>
        <Button variant="ghost-muted">Passer</Button>
        <Button variant="soft">Filtrer</Button>
        <Button variant="dashed"><Plus />Ajouter une condition</Button>
        <Button variant="blue-soft"><Upload />Importer les notes</Button>
        <Button variant="success">Valider</Button>
        <Button variant="warning">À vérifier</Button>
        <Button variant="brand">Publier</Button>
        <Button variant="neutral-solid">Continuer</Button>
        <Button variant="link">En savoir plus</Button>
        <ConfirmButton title="Clôturer la délibération ?" description="Les données seront gelées." confirmLabel="Clôturer" onConfirm={() => toast.success("Délibération clôturée")}>Clôturer</ConfirmButton>
      </Demo>
      <Demo label="Tailles et états">
        <Button variant="primary" size="xs">xs</Button>
        <Button variant="primary" size="sm">sm</Button>
        <Button variant="primary">md (36 px)</Button>
        <Button variant="primary" size="lg">lg</Button>
        <Button size="icon" aria-label="Ajouter"><Plus /></Button>
        <Button variant="primary" shape="pill">Pilule</Button>
        <Button variant="primary" loading>Enregistrement</Button>
        <Button variant="primary" disabled>Désactivé</Button>
        <CopyButton value="SJI24-0157" label="Copier le matricule" variant="secondary" />
      </Demo>
    </Section>
  );
}
