"use client";

import type { MouseEvent } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import {
  AVAILABLE_TALLERES,
  TALLER_COUNT,
  TALLER_SHORT_LABELS,
} from "@/lib/talleres";
import { nombres } from "@/lib/catalogo";
import { AVAILABLE_PROYECTO } from "@/lib/proyecto";

const TALLERES = Array.from({ length: TALLER_COUNT }, (_, i) => i + 1);
const AVAILABLE = new Set(AVAILABLE_TALLERES);

const PLANTILLA_LABELS: Record<string, string> = {
  "product-brief": "Product Brief",
  prd: "PRD",
  adr: "ADR",
  "diseno-tecnico": "Diseño técnico",
  "agents-md": "AGENTS.md",
};

const PROYECTO_LABELS: Record<string, string> = {
  brief: "Brief",
  backlog: "Backlog",
  "decision-producto": "Decisión de producto",
  priorizacion: "Priorización",
  "hallazgos-taller-02": "Hallazgos del spike",
};

const CRITERIO_LABELS: Record<string, string> = {
  "que-probar": "Qué probar primero",
  "revisar-prd": "Revisar un PRD",
  "revisar-diseno": "Revisar un diseño técnico",
  "revisar-agents-md": "Revisar un AGENTS.md",
};

export function TallerSidebar() {
  const pathname = usePathname();
  const { setOpenMobile } = useSidebar();

  // En el móvil el menú es un panel encima del contenido: se cierra al tocar cualquier enlace,
  // también el de la página actual (ahí la ruta no cambia).
  function cerrarAlNavegar(e: MouseEvent<HTMLDivElement>) {
    if ((e.target as HTMLElement).closest("a")) setOpenMobile(false);
  }

  return (
    <Sidebar>
      <SidebarHeader onClick={cerrarAlNavegar}>
        <Link href="/" className="px-2 py-1 text-xl font-bold">
          BuildWise
        </Link>
      </SidebarHeader>
      <SidebarContent onClick={cerrarAlNavegar}>
        <SidebarGroup>
          <SidebarGroupLabel>Talleres</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {TALLERES.map((n) => {
                const href = `/taller/${n}`;
                const available = AVAILABLE.has(n);
                const label = `Taller ${n}`;
                const shortLabel = TALLER_SHORT_LABELS[n];
                const content = (
                  <>
                    <span>{label}</span>
                    <span className="truncate text-sidebar-foreground/70">
                      {shortLabel}
                    </span>
                  </>
                );
                return (
                  <SidebarMenuItem key={n}>
                    <SidebarMenuButton
                      isActive={pathname === href}
                      disabled={!available}
                      render={
                        available ? <Link href={href}>{content}</Link> : undefined
                      }
                    >
                      {!available && content}
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        <SidebarGroup>
          <SidebarGroupLabel>Proyecto</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {AVAILABLE_PROYECTO.map((slug) => {
                const href = `/proyecto/${slug}`;
                return (
                  <SidebarMenuItem key={slug}>
                    <SidebarMenuButton
                      isActive={pathname === href}
                      render={<Link href={href}>{PROYECTO_LABELS[slug] ?? slug}</Link>}
                    />
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        <SidebarGroup>
          <SidebarGroupLabel>Criterios</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {nombres("criterios").map((slug) => {
                const href = `/criterios/${slug}`;
                return (
                  <SidebarMenuItem key={slug}>
                    <SidebarMenuButton
                      isActive={pathname === href}
                      render={<Link href={href}>{CRITERIO_LABELS[slug] ?? slug}</Link>}
                    />
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        <SidebarGroup>
          <SidebarGroupLabel>Plantillas</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {nombres("plantilla").map((slug) => {
                const href = `/plantillas/${slug}`;
                return (
                  <SidebarMenuItem key={slug}>
                    <SidebarMenuButton
                      isActive={pathname === href}
                      render={<Link href={href}>{PLANTILLA_LABELS[slug] ?? slug}</Link>}
                    />
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
