"use client";
/* eslint-disable @next/next/no-img-element */

import React, { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { RadialScrollGallery } from "@/components/ui/portfolio-and-image-gallery";
import eflowHubImage from "../../../eflowhub.png";
import eflowSiteImage from "../../../eflowsite.png";
import famegImage from "../../../fameg.png";
import bancoQuestoesImage from "../../../fp.png";
import humanizeImage from "../../../humanize.png";

type ProjectCardData = {
  id: number;
  title: string;
  cat: string;
  img: string;
  href: string;
};

const projects: ProjectCardData[] = [
  {
    id: 1,
    title: "e-Flow Web",
    cat: "IA",
    img: eflowSiteImage.src,
    href: "https://eflow.net.br",
  },
  {
    id: 2,
    title: "e-Flow Hub",
    cat: "Tech",
    img: eflowHubImage.src,
    href: "https://lead-hub-eflow.vercel.app",
  },
  {
    id: 3,
    title: "Banco de Questoes",
    cat: "IA",
    img: bancoQuestoesImage.src,
    href: "https://bancodequestoes.com.br",
  },
  {
    id: 4,
    title: "Humanize",
    cat: "Tech",
    img: humanizeImage.src,
    href: "https://humanize.eflow.net.br",
  },
  {
    id: 5,
    title: "Fameg",
    cat: "IA",
    img: famegImage.src,
    href: "https://bomman.eflow.net.br/login",
  },
];

function useDesktopProjectsMode() {
  const [isDesktop, setIsDesktop] = useState<boolean | null>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 1024px)");
    const syncViewport = () => {
      setIsDesktop(mediaQuery.matches);
    };

    syncViewport();
    mediaQuery.addEventListener("change", syncViewport);

    return () => {
      mediaQuery.removeEventListener("change", syncViewport);
    };
  }, []);

  return isDesktop;
}

type ProjectCardProps = {
  project: ProjectCardData;
  isActive?: boolean;
  staticLayout?: boolean;
  className?: string;
};

function ProjectCard({
  project,
  isActive = false,
  staticLayout = false,
  className = "",
}: ProjectCardProps) {
  const isHighlighted = staticLayout || isActive;
  const imageStateClass = staticLayout
    ? "scale-100 blur-0 grayscale-0"
    : isActive
      ? "scale-110 blur-0"
      : "scale-100 blur-[1px] grayscale-[30%]";

  return (
    <div
      className={`group relative overflow-hidden rounded-xl border border-border bg-card shadow-lg ${className}`}
    >
      <div className="absolute inset-0 overflow-hidden">
        <img
          src={project.img}
          alt={project.title}
          className={`h-full w-full object-cover transition-transform duration-700 ease-out ${imageStateClass}`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/10 to-transparent opacity-60" />
      </div>

      <div className="absolute inset-0 flex flex-col justify-between p-4">
        <div className="flex items-start justify-between">
          <Badge
            variant="secondary"
            className="text-[10px] px-2 py-0 bg-background/80 backdrop-blur"
          >
            {project.cat}
          </Badge>
          <div
            className={`flex h-6 w-6 items-center justify-center rounded-full bg-primary text-primary-foreground transition-all duration-500 ${
              isHighlighted ? "opacity-100 rotate-0" : "opacity-0 -rotate-45"
            }`}
          >
            <ArrowUpRight size={12} />
          </div>
        </div>

        <div
          className={`transition-transform duration-500 ${
            isHighlighted ? "translate-y-0" : "translate-y-2"
          }`}
        >
          <h3 className="text-xl font-bold leading-tight text-foreground">
            {project.title}
          </h3>
          <div
            className={`mt-2 h-0.5 bg-primary transition-all duration-500 ${
              isHighlighted ? "w-full opacity-100" : "w-0 opacity-0"
            }`}
          />
        </div>
      </div>
    </div>
  );
}

export function ProjectsShowcase() {
  const isDesktop = useDesktopProjectsMode();

  const handleProjectOpen = (project: ProjectCardData) => {
    window.open(project.href, "_blank", "noopener,noreferrer");
  };

  const handleItemSelect = (index: number) => {
    const project = projects[index];

    if (!project) return;

    handleProjectOpen(project);
  };

  return (
    <section id="projetos" className="relative z-0 pt-24">
      <div className="bg-background min-h-[600px] w-full overflow-hidden rounded-lg border text-foreground">
        <div className="flex h-[300px] flex-col items-center justify-center space-y-4 pt-8">
          <div className="space-y-1 text-center">
            <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
              Portfolio
            </span>
            <h1 className="text-4xl font-bold tracking-tighter">Projetos</h1>
          </div>
          <div className="animate-bounce text-xs text-muted-foreground">
            <span className="hidden lg:inline">Scroll</span>
            <span className="lg:hidden">Arraste</span>
          </div>
        </div>

        {isDesktop === null ? (
          <div
            aria-hidden="true"
            className="min-h-[420px] w-full lg:min-h-[600px]"
          />
        ) : isDesktop ? (
          <RadialScrollGallery
            className="!min-h-[600px] !z-0"
            baseRadius={400}
            mobileRadius={250}
            visiblePercentage={50}
            scrollDuration={2000}
            onItemSelect={handleItemSelect}
          >
            {(hoveredIndex) =>
              projects.map((project, index) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  isActive={hoveredIndex === index}
                  className="h-[280px] w-[200px] sm:h-[320px] sm:w-[240px]"
                />
              ))
            }
          </RadialScrollGallery>
        ) : (
          <div className="px-4 pb-8 sm:px-6 md:px-8">
            <div
              aria-label="Carrossel de projetos"
              className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-1 pb-4 pt-2 touch-pan-x sm:gap-5"
              style={{ scrollbarWidth: "none" }}
            >
              {projects.map((project) => (
                <a
                  key={project.id}
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Abrir projeto ${project.title}`}
                  className="block shrink-0 snap-center rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  <ProjectCard
                    project={project}
                    staticLayout
                    className="h-[320px] w-[78vw] max-w-[18rem] sm:h-[360px] sm:w-[20rem] md:h-[380px] md:w-[21rem]"
                  />
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
