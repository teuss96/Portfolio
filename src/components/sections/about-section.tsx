import Image from "next/image";

import { ContainerScroll } from "@/components/ui/container-scroll-animation";
import { TheInfiniteGrid } from "@/components/ui/the-infinite-grid";
import aboutPhoto from "../../../foto-eu.jpg";

const aboutHighlights = [
  "Inteligência artificial aplicada a processos e vendas",
  "Automação de processos com Typescript e integrações via API",
  "Estruturação de dados, dashboards e insights com Data Analytics",
  "Sistemas sob medida com foco em performance, valor e escalabilidade",
];

export function AboutSection() {
  return (
    <section id="about" className="relative overflow-hidden">
      <TheInfiniteGrid>
        <ContainerScroll
          titleComponent={
            <div className="space-y-4 px-6">
              <span className="text-xs font-semibold uppercase tracking-[0.34em] text-foreground/48">
                Quem sou eu
              </span>
              <h2 className="font-display text-4xl font-semibold tracking-[-0.05em] text-white sm:text-5xl md:text-[5.5rem]">
                About Me
              </h2>
            </div>
          }
        >
          <div className="grid h-full grid-rows-[0.88fr_1.12fr] bg-[linear-gradient(135deg,#090d16_0%,#0f1320_46%,#141723_100%)] text-white md:grid-cols-[0.82fr_1.18fr] md:grid-rows-1">
            <div className="relative min-h-[14rem] overflow-hidden border-b border-white/8 md:min-h-0 md:border-b-0 md:border-r">
              <Image
                src={aboutPhoto}
                alt="Mateus Reinaux em retrato com os braços cruzados"
                fill
                sizes="(max-width: 768px) 100vw, 42vw"
                className="object-cover object-top"
                priority={false}
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,10,18,0.04)_0%,rgba(8,10,18,0.22)_34%,rgba(8,10,18,0.9)_100%)] md:bg-[linear-gradient(90deg,rgba(8,10,18,0.02)_0%,rgba(8,10,18,0.2)_34%,rgba(8,10,18,0.9)_100%)]" />
              <div className="absolute left-4 top-4 rounded-full border border-white/14 bg-white/8 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.26em] text-white/74 backdrop-blur-md md:left-6 md:top-6">
                Frontend + IA
              </div>
            </div>

            <div className="flex h-full flex-col justify-between p-4 sm:p-6 md:p-7 lg:p-8">
              <div className="space-y-3 md:space-y-4">
                <h3 className="max-w-2xl font-display text-[1.7rem] font-semibold leading-[0.98] tracking-[-0.05em] text-white sm:text-3xl md:text-[2.8rem]">
                  <span className="lg:hidden">
                    Desenvolvo soluções com IA, dados e automação
                  </span>
                  <span className="hidden lg:inline">
                    Desenvolvo soluções com IA, dados e automação para negócios
                    que querem crescer com inteligência.
                  </span>
                </h3>

                <p className="max-w-2xl text-[13px] leading-5 text-white/70 sm:text-[15px] sm:leading-7 md:text-[15px]">
                  Trabalho criando soluções digitais personalizadas que
                  conectam inteligência artificial, automação e dados para
                  gerar eficiência e vantagem competitiva. Tenho uma abordagem
                  estratégica e prática, sempre focada em transformar desafios
                  operacionais e comerciais em sistemas mais inteligentes,
                  organizados e escaláveis. Meu objetivo é construir projetos
                  que não apenas funcionem bem, mas que entreguem valor real
                  para a operação e o crescimento do negócio.
                </p>
              </div>

              <div className="mt-3.5 space-y-2.5 md:mt-4 md:space-y-3 lg:hidden">
                <span className="block text-xs font-semibold uppercase tracking-[0.28em] text-primary/78">
                  Principais habilidades técnicas
                </span>

                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-2.5">
                  {aboutHighlights.slice(0, 2).map((item) => (
                    <div
                      key={item}
                      className="rounded-xl border border-white/8 bg-white/[0.04] px-2.5 py-2 text-left text-[10px] leading-[1.05rem] text-white/76 backdrop-blur-sm sm:px-3 sm:py-2.5 sm:text-[12.5px] sm:leading-5"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-3.5 hidden space-y-2.5 md:mt-4 md:space-y-3 lg:block">
                <span className="block text-xs font-semibold uppercase tracking-[0.28em] text-primary/78">
                  Principais habilidades técnicas
                </span>

                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-2.5">
                  {aboutHighlights.map((item) => (
                    <div
                      key={item}
                      className="rounded-xl border border-white/8 bg-white/[0.04] px-2.5 py-2 text-left text-[10px] leading-[1.05rem] text-white/76 backdrop-blur-sm sm:px-3 sm:py-2.5 sm:text-[12.5px] sm:leading-5"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </ContainerScroll>
      </TheInfiniteGrid>
    </section>
  );
}
