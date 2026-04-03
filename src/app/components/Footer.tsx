import { Button } from "./ui/Button";
import { Logo } from "./Logo";

export function Footer() {
  const scrollToDiagnosis = () => {
    document.getElementById("diagnosis-form")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-[#050505] border-t border-zinc-900">
      {/* Final CTA Section */}
      <div className="relative py-32 overflow-hidden">
        {/* Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#CCFF00]/10 blur-[100px] rounded-full pointer-events-none" />
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="text-4xl lg:text-6xl font-bold text-white mb-8">
            Pronto Para Montar Sua <br className="hidden md:block"/> <span className="text-[#CCFF00]">Máquina de Vendas?</span>
          </h2>
          <p className="text-xl text-zinc-400 mb-12 max-w-2xl mx-auto">
            Fale conosco no WhatsApp para fazermos um diagnóstico detalhado do seu cenário.
          </p>
          <Button size="lg" onClick={scrollToDiagnosis} className="text-lg px-12 h-16 shadow-[0_0_30px_rgba(204,255,0,0.2)] hover:shadow-[0_0_40px_rgba(204,255,0,0.4)]">
            Fazer o meu diagnóstico
          </Button>
        </div>
      </div>

      {/* Copyright */}
      <div className="py-8 bg-[#020202] text-zinc-500 text-sm border-t border-zinc-900">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3">
            <Logo className="h-6 opacity-70 hover:opacity-100 transition-opacity" />
            <span>© {new Date().getFullYear()} Kaptar. Todos os direitos reservados.</span>
          </div>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Política de Privacidade</a>
            <a href="#" className="hover:text-white transition-colors">Termos de Uso</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
