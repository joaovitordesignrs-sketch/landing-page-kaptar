import { motion } from "motion/react";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";

export function Definition() {
  return (
    <section className="py-24 bg-[#050505]">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            className="relative rounded-3xl overflow-hidden shadow-2xl border border-zinc-800"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
             <ImageWithFallback
                src="https://images.unsplash.com/photo-1758873269035-aae0e1fd3422?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjBtYXJrZXRpbmclMjB0ZWFtJTIwbWVldGluZ3xlbnwxfHx8fDE3Njg1OTI3NzF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Marketing Team Meeting"
                className="w-full h-auto object-cover opacity-80"
              />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent flex items-end p-8">
              <div className="bg-zinc-900/80 backdrop-blur-md p-4 rounded-2xl border border-zinc-700">
                <p className="text-white font-medium text-lg">
                  <span className="text-[#CCFF00]">Previsibilidade</span> e Escala para o seu Negócio
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-white">
              O Conceito de <br/>
              <span className="text-[#CCFF00]">Máquina de Vendas</span>
            </h2>
            
            <div className="space-y-6">
              <p className="text-xl text-zinc-400 leading-relaxed">
                É um sistema contínuo que integra <span className="text-white font-semibold">tráfego</span>, <span className="text-white font-semibold">inteligência artificial</span> e <span className="text-white font-semibold">processos comerciais</span>.
              </p>
              
              <div className="p-6 rounded-2xl bg-[#121214] border border-zinc-800">
                 <p className="text-zinc-300">
                   O propósito é eliminar o improviso e estabelecer <span className="text-[#CCFF00] font-bold">previsibilidade</span> nas suas vendas.
                 </p>
              </div>

              <div className="flex flex-wrap gap-2">
                 {['Entrada de Leads', 'Qualificação com IA', 'Atendimento Processual', 'Follow-up', 'Análise de Métricas'].map((tag, i) => (
                    <span key={i} className="px-3 py-1 rounded-full border border-zinc-700 text-zinc-400 text-xs uppercase tracking-wider">
                       {tag}
                    </span>
                 ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
