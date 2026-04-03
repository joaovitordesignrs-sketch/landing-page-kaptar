import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@radix-ui/react-accordion";
import { ChevronDown, HelpCircle } from "lucide-react";

const faqs = [
  {
    question: "Há garantia de resultado em 30 dias?",
    answer: "Nos 30 dias, o foco é estruturar e colocar a máquina para rodar (tráfego, IA e processo comercial). O resultado final depende de fatores como mercado, investimento em mídia e a qualidade da execução do seu atendimento, mas a estrutura estará pronta para evoluir com previsibilidade.",
  },
  {
    question: "É necessário um alto investimento inicial em anúncios?",
    answer: "Iniciamos com um valor estratégico que permita testes e aprendizado eficiente, sem comprometer o seu caixa. O valor ideal será definido após a análise do seu cenário no diagnóstico.",
  },
  {
    question: "Quais informações devo fornecer para iniciar o projeto?",
    answer: "Precisamos de: Instagram/site (se houver), sua cidade, ticket médio de venda, margem de lucro, histórico de anúncios (se existir) e uma descrição de como é feito seu atendimento atual.",
  },
];

export function FAQ() {
  return (
    <section className="py-24 bg-[#050505]">
      <div className="container mx-auto px-4 lg:px-8 max-w-3xl">
        <div className="flex items-center justify-center gap-3 mb-12">
           <div className="w-10 h-10 rounded-full bg-zinc-900 flex items-center justify-center border border-zinc-800">
              <HelpCircle className="text-[#CCFF00]" />
           </div>
           <h2 className="text-3xl font-bold text-white">
             Esclareça Suas Dúvidas
           </h2>
        </div>

        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="bg-[#121214] border border-zinc-800 rounded-2xl overflow-hidden data-[state=open]:border-[#CCFF00]/50 transition-colors"
            >
              <AccordionTrigger className="flex justify-between items-center w-full p-6 text-left font-semibold text-zinc-200 hover:text-white transition-colors [&[data-state=open]>svg]:rotate-180 [&[data-state=open]]:text-[#CCFF00]">
                {faq.question}
                <ChevronDown className="transition-transform duration-200 text-zinc-500" />
              </AccordionTrigger>
              <AccordionContent className="px-6 pb-6 pt-0 text-zinc-400 leading-relaxed data-[state=closed]:animate-slideUp data-[state=open]:animate-slideDown border-t border-transparent data-[state=open]:border-zinc-800/50">
                <div className="pt-4">
                  {faq.answer}
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
