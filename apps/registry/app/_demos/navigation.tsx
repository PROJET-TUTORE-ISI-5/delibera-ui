"use client";

import * as React from "react";
import { BookOpen, ClipboardCheck, FileText, Gavel, LayoutDashboard, Scale, Settings, ShieldCheck, Upload, Users } from "lucide-react";

import { AppShell, PageContainer, Topbar } from "@/components/ui/app-shell";
import { BrandLogo } from "@/components/ui/brand-logo";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger, navigationMenuTriggerStyle } from "@/components/ui/navigation-menu";
import { NavUser } from "@/components/ui/nav-user";
import { PageHeader } from "@/components/ui/page-header";
import { Pagination, PaginationContent, PaginationEllipsis, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "@/components/ui/pagination";
import { Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarHeader, SidebarMenu, SidebarMenuBadge, SidebarMenuButton, SidebarMenuItem } from "@/components/ui/sidebar";
import { Stepper } from "@/components/ui/stepper";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Demo, Section, panel } from "./_ui";

export function NavigationDemo() {
  return (
    <Section id="navigation" title="Navigation et mise en page" description="Charte : barre supérieure bleue, fil d'Ariane, filtres en tête, tableau central, actions principales en bas à droite.">
      <Demo label="AppShell, Topbar, Sidebar, NavUser, PageHeader" className="h-[420px] overflow-hidden rounded-(--radius-card-lg) shadow-(--shadow-card) [&_[data-slot=app-shell]]:h-full">
        <AppShell
          topbar={
            <Topbar
              start={<BrandLogo inverse />}
              center={
                <NavigationMenu className="hidden md:flex">
                  <NavigationMenuList>
                    <NavigationMenuItem><NavigationMenuLink className={`${navigationMenuTriggerStyle} text-white/80 hover:bg-white/10 hover:text-white`} href="#">Délibérations</NavigationMenuLink></NavigationMenuItem>
                    <NavigationMenuItem><NavigationMenuLink className={`${navigationMenuTriggerStyle} text-white/80 hover:bg-white/10 hover:text-white`} href="#">Rapports</NavigationMenuLink></NavigationMenuItem>
                  </NavigationMenuList>
                </NavigationMenu>
              }
              end={<NavUser compact inverse name="Marie Koné" role="Gestionnaire" onLogout={() => {}} />}
            />
          }
          sidebar={
            <Sidebar className="hidden sm:flex">
              <SidebarContent>
                <SidebarGroup label="Session 1 · 2026-2027">
                  <SidebarMenu>
                    <SidebarMenuItem><SidebarMenuButton><LayoutDashboard /><span>Tableau de bord</span></SidebarMenuButton></SidebarMenuItem>
                    <SidebarMenuItem><SidebarMenuButton><Upload /><span>Import des notes</span></SidebarMenuButton><SidebarMenuBadge>3</SidebarMenuBadge></SidebarMenuItem>
                    <SidebarMenuItem><SidebarMenuButton isActive><Gavel /><span>Délibération</span></SidebarMenuButton></SidebarMenuItem>
                    <SidebarMenuItem><SidebarMenuButton><ClipboardCheck /><span>Rattrapages</span></SidebarMenuButton></SidebarMenuItem>
                    <SidebarMenuItem><SidebarMenuButton><FileText /><span>PV et listes</span></SidebarMenuButton></SidebarMenuItem>
                  </SidebarMenu>
                </SidebarGroup>
                <SidebarGroup label="Paramétrage">
                  <SidebarMenu>
                    <SidebarMenuItem><SidebarMenuButton><BookOpen /><span>Référentiel</span></SidebarMenuButton></SidebarMenuItem>
                    <SidebarMenuItem><SidebarMenuButton><Scale /><span>Règles de passage</span></SidebarMenuButton></SidebarMenuItem>
                    <SidebarMenuItem><SidebarMenuButton><Users /><span>Utilisateurs</span></SidebarMenuButton></SidebarMenuItem>
                    <SidebarMenuItem><SidebarMenuButton><ShieldCheck /><span>Journal d'audit</span></SidebarMenuButton></SidebarMenuItem>
                  </SidebarMenu>
                </SidebarGroup>
              </SidebarContent>
            </Sidebar>
          }
        >
          <PageContainer>
            <PageHeader
              breadcrumb={<Breadcrumb><BreadcrumbList><BreadcrumbItem><BreadcrumbLink href="#">SJI</BreadcrumbLink></BreadcrumbItem><BreadcrumbSeparator /><BreadcrumbItem><BreadcrumbLink href="#">2026-2027</BreadcrumbLink></BreadcrumbItem><BreadcrumbSeparator /><BreadcrumbItem><BreadcrumbPage>Délibération</BreadcrumbPage></BreadcrumbItem></BreadcrumbList></Breadcrumb>}
              title="Délibération Ing 1"
              description="Règle ING-N1-N2 version 1 · 132 étudiants"
              actions={<Button variant="primary"><Gavel />Lancer la pré-délibération</Button>}
            />
            <Stepper current={2} steps={[{ title: "Import", description: "Notes CC, SN, TP" }, { title: "Calcul", description: "Crédits et dettes" }, { title: "Délibération", description: "Décisions du jury" }, { title: "Clôture", description: "PV et listes" }]} />
          </PageContainer>
        </AppShell>
      </Demo>
      <div className="grid gap-4 lg:grid-cols-2">
        <Demo label="Tabs" className={`${panel} space-y-5`}>
          <Tabs defaultValue="s1"><TabsList><TabsTrigger value="s1">Semestre 1</TabsTrigger><TabsTrigger value="s2">Semestre 2</TabsTrigger><TabsTrigger value="an">Année</TabsTrigger></TabsList><TabsContent value="s1" className="text-sm text-fg-tertiary">132 étudiants · 12 UE</TabsContent><TabsContent value="s2" className="text-sm text-fg-tertiary">130 étudiants · 11 UE</TabsContent><TabsContent value="an" className="text-sm text-fg-tertiary">Bilan annuel</TabsContent></Tabs>
          <Tabs defaultValue="notes"><TabsList variant="underline"><TabsTrigger value="notes">Notes</TabsTrigger><TabsTrigger value="dec">Décisions</TabsTrigger><TabsTrigger value="pv">Procès-verbal</TabsTrigger><TabsTrigger value="audit">Audit</TabsTrigger></TabsList></Tabs>
        </Demo>
        <Demo label="NavigationMenu, Pagination, BrandLogo" className={`${panel} space-y-5`}>
          <NavigationMenu>
            <NavigationMenuList>
              <NavigationMenuItem>
                <NavigationMenuTrigger>Délibérations</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-80 gap-1">
                    <li><NavigationMenuLink href="#"><span className="font-medium">Tableau de bord</span><span className="text-xs text-fg-tertiary">Indicateurs et propositions</span></NavigationMenuLink></li>
                    <li><NavigationMenuLink href="#"><span className="font-medium">Rattrapages</span><span className="text-xs text-fg-tertiary">Saisie des notes RAT et recalcul</span></NavigationMenuLink></li>
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>
              <NavigationMenuItem><NavigationMenuLink className={navigationMenuTriggerStyle} href="#">Rapports</NavigationMenuLink></NavigationMenuItem>
              <NavigationMenuItem><NavigationMenuLink className={navigationMenuTriggerStyle} href="#"><Settings className="size-4" /></NavigationMenuLink></NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
          <Pagination className="justify-start"><PaginationContent><PaginationItem><PaginationPrevious href="#" /></PaginationItem><PaginationItem><PaginationLink href="#">1</PaginationLink></PaginationItem><PaginationItem><PaginationLink href="#" isActive>2</PaginationLink></PaginationItem><PaginationItem><PaginationLink href="#">3</PaginationLink></PaginationItem><PaginationItem><PaginationEllipsis /></PaginationItem><PaginationItem><PaginationNext href="#" /></PaginationItem></PaginationContent></Pagination>
          <div className="flex items-center gap-4"><BrandLogo size="sm" /><BrandLogo /><BrandLogo size="lg" /><BrandLogo variant="mark" /></div>
        </Demo>
      </div>
    </Section>
  );
}
