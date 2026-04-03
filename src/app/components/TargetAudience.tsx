import { motion, useMotionTemplate, useMotionValue } from "motion/react";
import { TrendingUp, MousePointerClick, FileCog, ArrowRight } from "lucide-react";
import { cn } from "@/app/components/ui/Button";
import React from "react";

const cards = [
  {
    number: "01",
    icon: TrendingUp,
    title: "Busca um Fluxo Constante",
    desc: "Quer parar de depender apenas de indicações ou da sazonalidade do mercado.",
    highlight: false,
  },
  {
    number: "02",
    icon: MousePointerClick,
    title: "Anuncia, Mas Não Converte",
    desc: "Precisa de ajustes em criativos, oferta, público e, principalmente, no processo de atendimento.",
    highlight: true,
  },
  {
    number: "03",
    icon: FileCog,
    title: "Necessita de Processos Claros",
    desc: "Precisa de script de vendas, CRM, rotina de follow-up e um time comercial funcionando de forma organizada.",
    highlight: false,
  },
];

function Card({ card, index }: { card: any, index: number }) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function onMouseMove({ currentTarget, clientX, clientY }: React.MouseEvent) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  return (
    <motion.div
      className={cn(
        "group relative rounded-3xl border transition-all duration-500 overflow-hidden flex flex-col justify-between min-h-[360px]",
        card.highlight
          ? "bg-[#CCFF00] border-[#CCFF00] text-black"
          : "bg-[#0e0e10] border-zinc-800/50 text-white hover:border-zinc-600"
      )}
      onMouseMove={onMouseMove}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      whileHover={{ y: -5 }}
    >
      {/* Spotlight Effect for Dark Cards */}
      {!card.highlight && (
        <motion.div
          className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 transition duration-300 group-hover:opacity-100"
          style={{
            background: useMotionTemplate`
              radial-gradient(
                650px circle at ${mouseX}px ${mouseY}px,
                rgba(204, 255, 0, 0.15),
                transparent 80%
              )
            `,
          }}
        />
      )}

      <div className="relative p-8 z-10 h-full flex flex-col justify-between">
        <div>
          <div className="flex justify-between items-start mb-8">
            <span className={cn(
              "text-sm font-mono tracking-widest",
              card.highlight ? "text-black/60 font-bold" : "text-[#CCFF00]"
            )}>
              /{card.number}
            </span>
            <div className={cn(
               "w-12 h-12 rounded-full flex items-center justify-center transition-transform duration-500 group-hover:rotate-12",
               card.highlight ? "bg-black text-[#CCFF00]" : "bg-zinc-800 text-[#CCFF00] group-hover:bg-[#CCFF00] group-hover:text-black"
            )}>
              <card.icon size={24} />
            </div>
          </div>
          
          <h3 className="text-2xl font-bold mb-4 leading-tight tracking-tight">{card.title}</h3>
          <p className={cn(
            "text-base leading-relaxed",
            card.highlight ? "text-black/80 font-medium" : "text-zinc-400 group-hover:text-zinc-300 transition-colors"
          )}>
            {card.desc}
          </p>
        </div>

        <div className="mt-8 pt-8 border-t border-dashed border-current/20">
          <div className="flex items-center gap-2 font-bold text-sm tracking-wide uppercase cursor-pointer">
            {card.highlight ? "Começar Agora" : "Saber Mais"}
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function TargetAudience() {
  return (
    <section className="py-32 bg-[#050505] relative overflow-hidden">
      {/* Background Noise/Grid */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150 pointer-events-none mix-blend-overlay"></div>
      
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-3xl">
            <motion.h2 
              className="text-4xl lg:text-6xl font-bold text-white mb-6 tracking-tight"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              Essa Solução é <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#CCFF00] to-green-500">
                Ideal Para Você?
              </span>
            </motion.h2>
            <p className="text-zinc-400 text-lg max-w-xl border-l border-zinc-800 pl-6">
              Identifique se o seu negócio está no momento certo para escalar com nossa metodologia de previsibilidade.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cards.map((card, index) => (
            <Card key={index} card={card} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
