export interface ProjectCardData {
  id: number;
  title: string;
  category: string;
  summary: string;
  image: string;
  stack: string[];
  href: string;
}

export const projects: ProjectCardData[] = [
  {
    id: 1,
    title: "Aurora Control",
    category: "Dashboard IA",
    summary: "Painel operacional com visão de funil, automações e leitura em tempo real.",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80",
    stack: ["Next.js", "TypeScript", "OpenAI"],
    href: "#contato",
  },
  {
    id: 2,
    title: "Pulse CX",
    category: "Produto SaaS",
    summary: "Experiência frontend para times de atendimento com foco em clareza e velocidade.",
    image:
      "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=900&q=80",
    stack: ["React", "Tailwind", "Supabase"],
    href: "#contato",
  },
  {
    id: 3,
    title: "Atlas Copilot",
    category: "Assistente IA",
    summary: "Interface conversacional para agentes, prompts e automações orientadas a tarefa.",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80",
    stack: ["AI UX", "GSAP", "Node"],
    href: "#contato",
  },
  {
    id: 4,
    title: "Signal Commerce",
    category: "E-commerce UX",
    summary: "Camada visual premium para catálogo, jornada de compra e experimentos de conversão.",
    image:
      "https://images.unsplash.com/photo-1522542550221-31fd19575a2d?auto=format&fit=crop&w=900&q=80",
    stack: ["Design System", "Analytics", "Stripe"],
    href: "#contato",
  },
  {
    id: 5,
    title: "Loom Sense",
    category: "Visualização",
    summary: "Narrativas visuais com dados e motion para produtos que precisam parecer vivos.",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80",
    stack: ["Framer Motion", "D3", "APIs"],
    href: "#contato",
  },
  {
    id: 6,
    title: "Echo Studio",
    category: "Automação",
    summary: "Pipelines de IA, formulários inteligentes e interface de monitoramento para times.",
    image:
      "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=900&q=80",
    stack: ["Agents", "Workflows", "UI"],
    href: "#contato",
  },
];
