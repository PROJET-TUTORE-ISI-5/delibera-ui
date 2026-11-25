"use client";

import * as React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Bold, Italic, LayoutGrid, List as ListIcon, Underline } from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { CheckboxTree } from "@/components/ui/checkbox-tree";
import { Chip } from "@/components/ui/chip";
import { Combobox } from "@/components/ui/combobox";
import { CopyButton } from "@/components/ui/copy-button";
import { CountrySelect } from "@/components/ui/country-select";
import { DateField } from "@/components/ui/date-field";
import { DatePicker } from "@/components/ui/date-picker";
import { Field, FieldDescription, FieldError, FieldLabel, FieldSet } from "@/components/ui/field";
import { FileField } from "@/components/ui/file-field";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { InputField } from "@/components/ui/input-field";
import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from "@/components/ui/input-otp";
import { Label } from "@/components/ui/label";
import { MultiSelect } from "@/components/ui/multiselect";
import { NativeSelect } from "@/components/ui/native-select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@/components/ui/select";
import { SelectField } from "@/components/ui/select-field";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/components/ui/toast";
import { Toggle } from "@/components/ui/toggle";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Demo, Section, panel } from "./_ui";

const ECOLES = ["SJI · Saint Jean Ingénieur", "SJM · Saint Jean School of Management"];
const UES = [
  ["ISI1101", "Algorithmique 1"], ["ISI1102", "Architecture des ordinateurs"], ["ISI1103", "Analyse 1"], ["ISI1104", "Algèbre 1"],
  ["ISI1105", "Systèmes d'exploitation"], ["ISI1106", "Bases de données"], ["ISI1107", "Algorithmique 2"], ["ISI1108", "Réseaux 1"],
  ["ISI1109", "Probabilités"], ["ISI1110", "Anglais 1"], ["ISI1111", "Communication"], ["ISI1112", "Projet personnel"],
].map(([value, l]) => ({ value, label: `${value} ${l}` }));

const schema = z.object({
  login: z.string().min(3, "Au moins 3 caractères."),
  motif: z.string().min(10, "Le motif doit faire au moins 10 caractères."),
});

function RuleForm() {
  const form = useForm<z.infer<typeof schema>>({ resolver: zodResolver(schema), defaultValues: { login: "", motif: "" } });
  return (
    <Form {...form}>
      <form className="space-y-4" onSubmit={form.handleSubmit((v) => toast.success("Formulaire valide", { description: v.login }))}>
        <FormField
          control={form.control}
          name="login"
          render={({ field }) => (
            <FormItem>
              <FormLabel required>Identifiant</FormLabel>
              <FormControl><Input placeholder="m.kone" {...field} /></FormControl>
              <FormDescription>Fourni par la scolarité.</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="motif"
          render={({ field }) => (
            <FormItem>
              <FormLabel required>Motif</FormLabel>
              <FormControl><Textarea placeholder="Motif de la réouverture" {...field} /></FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" variant="primary">Valider</Button>
      </form>
    </Form>
  );
}

export function FormsDemo() {
  const [marge, setMarge] = React.useState([3]);
  return (
    <Section id="formulaires" title="Formulaires" description="Charte : contour gris 1 px, bleu au focus, erreur rouge sous le champ, astérisque sur les champs obligatoires, recherche intégrée dès 10 options.">
      <div className="grid gap-4 lg:grid-cols-2">
        <Demo label="Field, Input, InputField, Textarea" className={`${panel} space-y-4`}>
          <FieldSet legend="Saisie d'une note de rattrapage">
            <div className="grid grid-cols-2 gap-3">
              <InputField label="Matricule" required placeholder="SJI24-0157" description="Format SJIaa-nnnn." />
              <InputField label="Note RAT" defaultValue="23" rightItem="/ 20" error="La note doit être comprise entre 0 et 20." />
            </div>
            <Field>
              <FieldLabel htmlFor="obs" required>Motif</FieldLabel>
              <Textarea id="obs" placeholder="Justification de la saisie" />
              <FieldDescription>Visible dans le journal d'audit.</FieldDescription>
            </Field>
            <div className="grid grid-cols-2 gap-3">
              <Input variant="soft" placeholder="Recherche (soft)" />
              <Input defaultValue="Verrouillé" disabled />
            </div>
          </FieldSet>
        </Demo>
        <Demo label="Select, SelectField, NativeSelect, Combobox, MultiSelect, CountrySelect" className={`${panel} grid grid-cols-2 gap-4`}>
          <Field>
            <FieldLabel>École (Select, ≤ 10 options)</FieldLabel>
            <Select defaultValue="sji">
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectLabel>Clients</SelectLabel>
                  <SelectItem value="sji">{ECOLES[0]}</SelectItem>
                  <SelectItem value="sjm">{ECOLES[1]}</SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
          </Field>
          <SelectField label="Cycle (SelectField)" required options={[{ value: "ing", label: "Ingénieur" }, { value: "lic", label: "Licence" }, { value: "mas", label: "Master" }]} defaultValue="ing" />
          <Field>
            <FieldLabel>UE (Combobox, &gt; 10 options)</FieldLabel>
            <Combobox options={UES} placeholder="Choisir une UE" />
          </Field>
          <Field>
            <FieldLabel>UE exigées (MultiSelect)</FieldLabel>
            <MultiSelect options={UES} defaultValue={["ISI1107", "ISI1110"]} />
          </Field>
          <Field>
            <FieldLabel>Niveau (NativeSelect)</FieldLabel>
            <NativeSelect defaultValue="1">{[1, 2, 3, 4, 5].map((n) => <option key={n} value={n}>Niveau {n}</option>)}</NativeSelect>
          </Field>
          <Field>
            <FieldLabel>Nationalité (CountrySelect)</FieldLabel>
            <CountrySelect defaultValue="CM" />
          </Field>
        </Demo>
        <Demo label="Checkbox, RadioGroup, Switch, Slider, Toggle, ToggleGroup, Chip" className={`${panel} space-y-5`}>
          <div className="flex flex-wrap gap-5">
            <div className="flex items-center gap-2"><Checkbox id="c1" defaultChecked /><Label htmlFor="c1">Notes vérifiées</Label></div>
            <div className="flex items-center gap-2"><Checkbox id="c2" checked="indeterminate" /><Label htmlFor="c2">Partiellement saisi</Label></div>
          </div>
          <RadioGroup defaultValue="rem" className="flex gap-5">
            <div className="flex items-center gap-2"><RadioGroupItem value="rem" id="r1" /><Label htmlFor="r1">RAT remplace SN</Label></div>
            <div className="flex items-center gap-2"><RadioGroupItem value="max" id="r2" /><Label htmlFor="r2">Maximum SN / RAT</Label></div>
          </RadioGroup>
          <Field orientation="horizontal">
            <div><FieldLabel htmlFor="sw">Condition dérogeable</FieldLabel><FieldDescription>Dans la marge (entre le seuil limite 42 et le seuil 45), le dossier est proposé À DÉLIBÉRER.</FieldDescription></div>
            <Switch id="sw" defaultChecked />
          </Field>
          <Field>
            <div className="flex justify-between"><FieldLabel>Marge par défaut</FieldLabel><span className="text-sm font-medium tabular-nums">{marge[0]} crédits · seuil limite {45 - marge[0]}</span></div>
            <Slider min={0} max={10} step={1} value={marge} onValueChange={setMarge} />
          </Field>
          <div className="flex flex-wrap items-center gap-3">
            <ToggleGroup type="single" defaultValue="table"><ToggleGroupItem value="table" aria-label="Tableau"><ListIcon /></ToggleGroupItem><ToggleGroupItem value="cards" aria-label="Cartes"><LayoutGrid /></ToggleGroupItem></ToggleGroup>
            <ToggleGroup type="multiple" variant="outline"><ToggleGroupItem value="b" aria-label="Gras"><Bold /></ToggleGroupItem><ToggleGroupItem value="i" aria-label="Italique"><Italic /></ToggleGroupItem><ToggleGroupItem value="u" aria-label="Souligné"><Underline /></ToggleGroupItem></ToggleGroup>
            <Toggle variant="outline">EC non validés seulement</Toggle>
          </div>
          <div className="flex flex-wrap gap-2">
            <Chip>Niveau 1</Chip>
            <Chip selected onClick={() => {}}>SJI</Chip>
            <Chip variant="brand" onRemove={() => {}}>État : À délibérer</Chip>
            <Chip variant="soft">Session 2</Chip>
          </div>
        </Demo>
        <Demo label="DatePicker, DateField, InputOTP, CopyButton, CheckboxTree" className={`${panel} space-y-5`}>
          <div className="grid grid-cols-2 gap-3">
            <Field><FieldLabel>Date de délibération</FieldLabel><DatePicker /></Field>
            <Field><FieldLabel>Date limite (clavier)</FieldLabel><DateField defaultValue={new Date(2026, 11, 15)} /></Field>
          </div>
          <Field>
            <FieldLabel>Code de confirmation</FieldLabel>
            <InputOTP maxLength={6}>
              <InputOTPGroup><InputOTPSlot index={0} /><InputOTPSlot index={1} /><InputOTPSlot index={2} /></InputOTPGroup>
              <InputOTPSeparator />
              <InputOTPGroup><InputOTPSlot index={3} /><InputOTPSlot index={4} /><InputOTPSlot index={5} /></InputOTPGroup>
            </InputOTP>
          </Field>
          <div className="flex items-center gap-2 text-sm">Matricule <code className="rounded bg-bg-inset px-1.5 py-0.5 tabular-nums">SJI24-0157</code><CopyButton value="SJI24-0157" /><CopyButton value="https://ui.ton-domaine.com/pv/42" label="Copier le lien du PV" variant="secondary" /></div>
          <CheckboxTree
            defaultValue={["isi-3", "isi-4"]}
            nodes={[
              { id: "isi", label: "ISI", children: [{ id: "isi-3", label: "Ing 3" }, { id: "isi-4", label: "Ing 4" }, { id: "isi-5", label: "Ing 5" }] },
              { id: "srt", label: "SRT", children: [{ id: "srt-3", label: "Ing 3" }, { id: "srt-4", label: "Ing 4" }] },
            ]}
          />
        </Demo>
        <Demo label="FileField (import des notes)" className={panel}>
          <FileField className="w-full" accept=".xlsx" hint="Modèle : matricule, code EC, type d'évaluation, note · .xlsx · 10 Mo max." />
        </Demo>
        <Demo label="Form (react-hook-form + zod)" className={panel}>
          <div className="w-full"><RuleForm /></div>
        </Demo>
      </div>
      <FieldError />
    </Section>
  );
}
