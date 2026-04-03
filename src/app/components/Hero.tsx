import { motion } from "motion/react";
import { CheckCircle2, Bot, Users, TrendingUp } from "lucide-react";
import { DiagnosisForm } from "./DiagnosisForm";
import { Button } from "./ui/Button";
import { Logo } from "./Logo";

export function Hero() {
  const scrollToDiagnosis = () => {
    document.getElementById("diagnosis-form")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative w-full bg-[#050505] overflow-hidden pt-6 pb-20 lg:pt-10 lg:pb-32 selection:bg-[#CCFF00] selection:text-black">
      {/* Dynamic Background Effects */}
      <div className="absolute inset-0 bg-grid-pattern opacity-[0.15] pointer-events-none" />
      
      {/* Animated Blobs */}
      <motion.div 
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
          rotate: [0, 45, 0]
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-[20%] -left-[10%] w-[800px] h-[800px] bg-[#CCFF00]/10 rounded-full blur-[120px] pointer-events-none" 
      />
      <motion.div 
        animate={{ 
          scale: [1, 1.3, 1],
          x: [0, 50, 0],
          y: [0, -50, 0]
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[20%] right-[-10%] w-[600px] h-[600px] bg-green-500/10 rounded-full blur-[100px] pointer-events-none" 
      />

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        {/* Header/Nav */}
        <nav className="flex justify-between items-center mb-16 lg:mb-24">
          <div className="flex items-center gap-2 group cursor-pointer">
            <div className="relative">
              <div className="absolute -inset-4 bg-[#CCFF00]/20 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <Logo className="h-10 lg:h-12 transition-transform duration-300 group-hover:scale-105" />
            </div>
          </div>
          <Button 
            variant="outline" 
            size="sm" 
            onClick={scrollToDiagnosis} 
            className="hidden sm:inline-flex rounded-full border-zinc-700/50 backdrop-blur-md hover:bg-[#CCFF00] hover:text-black hover:border-[#CCFF00] transition-all duration-300"
          >
            Falar com Consultor
          </Button>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          {/* Text Content */}
          <div className="lg:col-span-7 space-y-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-zinc-900/50 border border-zinc-800 backdrop-blur-sm mb-8"
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#CCFF00] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#CCFF00]"></span>
                </span>
                <span className="text-zinc-300 text-xs font-medium tracking-widest uppercase">Sistema Validado</span>
              </motion.div>
              
              <h1 className="text-5xl lg:text-7xl font-bold text-white leading-[1.1] tracking-tight">
                Estruturamos Sua <br />
                <span className="relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-[#CCFF00] via-[#eeff99] to-green-400">
                  Máquina de Vendas
                  <motion.svg 
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ delay: 1, duration: 1.5, ease: "easeInOut" }}
                    className="absolute -bottom-2 left-0 w-full" 
                    viewBox="0 0 300 12" 
                    fill="none" 
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M2.5 9.5C53 3.5 156.5 -2.5 297.5 9.5" stroke="#CCFF00" strokeWidth="3" strokeLinecap="round"/>
                  </motion.svg>
                </span>
              </h1>
              <p className="mt-8 text-xl text-zinc-400 max-w-2xl leading-relaxed border-l-2 border-[#CCFF00]/30 pl-6">
                Combinamos <strong>Tráfego Pago</strong>, <strong>IA</strong> e <strong>Rotina Comercial</strong> para gerar leads qualificados e aumentar suas vendas com previsibilidade.
              </p>
            </motion.div>

            {/* Animated Pillars */}
            <div className="flex flex-wrap gap-4">
              {[
                { label: "Tráfego Pago", icon: TrendingUp },
                { label: "Inteligência Artificial", icon: Bot },
                { label: "Time Comercial", icon: Users },
              ].map((item, idx) => (
                <motion.div
                  key={idx}
                  className="flex items-center gap-3 px-6 py-3 bg-zinc-900/40 border border-zinc-800/60 rounded-full backdrop-blur-md group hover:border-[#CCFF00]/50 transition-colors cursor-default"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + idx * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="w-8 h-8 rounded-full bg-[#CCFF00]/10 flex items-center justify-center group-hover:bg-[#CCFF00] transition-colors duration-300">
                    <item.icon className="text-[#CCFF00] group-hover:text-black transition-colors duration-300" size={16} />
                  </div>
                  <span className="text-zinc-300 group-hover:text-white font-medium text-sm transition-colors">{item.label}</span>
                </motion.div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-5 pt-6">
              <Button 
                size="lg" 
                onClick={scrollToDiagnosis} 
                className="text-black font-extrabold px-10 relative overflow-hidden group bg-[#CCFF00] hover:bg-[#b3e600]"
              >
                <span className="relative z-10">Quero Estruturar Minha Máquina</span>
                <div className="absolute top-0 -left-[100%] w-[50%] h-full bg-white/30 -skew-x-[20deg] group-hover:animate-shine" />
              </Button>
              <Button variant="ghost" size="lg" onClick={scrollToDiagnosis} className="text-zinc-400 hover:text-white group border border-transparent hover:border-zinc-800">
                Verificar Se É Para Mim <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
              </Button>
            </div>
          </div>

          {/* Diagnosis Box with 3D Float Effect */}
          <motion.div
            id="diagnosis-form"
            className="lg:col-span-5 relative"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
             <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
             >
                <div className="absolute -inset-1 bg-gradient-to-r from-[#CCFF00] to-green-600 rounded-[2rem] blur opacity-30 animate-pulse" />
                <DiagnosisForm />
             </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
