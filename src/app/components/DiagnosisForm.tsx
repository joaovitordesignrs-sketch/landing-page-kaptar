import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { Button } from "./ui/Button";

interface FormData {
  name: string;
  whatsapp: string;
  instagram: string;
  obstacle: string;
}

const WEBHOOK_URL =
  "https://grupokaptar-n8n.pqk4py.easypanel.host/webhook/site";

/**
 * Envia os dados via sendBeacon para o webhook n8n — método resiliente.
 * - Não é bloqueado por CORS
 * - Sobrevive à navegação de página
 */
function submitViaBeacon(payload: Record<string, string>): void {
  try {
    const blob = new Blob([new URLSearchParams(payload).toString()], {
      type: "application/x-www-form-urlencoded",
    });
    const ok = navigator.sendBeacon(WEBHOOK_URL, blob);
    console.log("[Lead → n8n] sendBeacon:", ok ? "✅ enviado" : "❌ falhou");
  } catch (e) {
    console.warn("[Lead → n8n] sendBeacon erro:", e);
  }
}

export function DiagnosisForm() {
  const navigate = useNavigate();
  const [isSending, setIsSending] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>();

  const onSubmit = async (data: FormData) => {
    if (isSending) return;
    setIsSending(true);

    const payload: Record<string, string> = {
      name: data.name,
      whatsapp: data.whatsapp,
      instagram: data.instagram,
      obstacle: data.obstacle || "",
      source: "landing-page",
      createdAt: new Date().toISOString(),
    };

    console.log("[Lead] Enviando:", JSON.stringify(payload));

    // Salva no localStorage para o dashboard
    try {
      const cachedLeads = localStorage.getItem("leads_cache");
      const leads = cachedLeads ? JSON.parse(cachedLeads) : [];
      const leadId = `${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      leads.push({ id: leadId, ...payload });
      localStorage.setItem("leads_cache", JSON.stringify(leads));
      console.log("[Lead → localStorage] ✅ salvo localmente");
    } catch (e) {
      console.warn("[Lead → localStorage] erro:", e);
    }

    // Envia para n8n webhook
    submitViaBeacon(payload);

    console.log("[Lead] Enviado. Redirecionando...");
    navigate("/obrigado");
  };

  return (
    <div className="bg-[#121214]/60 backdrop-blur-2xl p-8 rounded-[2rem] border border-zinc-800 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.5)] relative overflow-hidden group">
      {/* Inner Glow Border effect */}
      <div className="absolute inset-0 border border-[#CCFF00]/10 rounded-[2rem] pointer-events-none" />

      {/* Background Animated Gradient */}
      <div className="absolute -top-[150px] -right-[150px] w-[300px] h-[300px] bg-[#CCFF00]/20 rounded-full blur-[80px] pointer-events-none opacity-50 group-hover:opacity-70 transition-opacity duration-700" />

      <div className="relative z-10">
        <div className="mb-8">
          <div className="inline-block px-3 py-1 rounded-full bg-[#CCFF00]/10 border border-[#CCFF00]/20 text-[#CCFF00] text-xs font-bold uppercase tracking-wider mb-4">
            Vagas Limitadas
          </div>
          <h3 className="text-2xl lg:text-3xl font-bold text-white mb-2 tracking-tight">
            Diagnóstico Gratuito
          </h3>
          <p className="text-zinc-400 text-sm">
            Receba um plano de ação personalizado para sua empresa.
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <div className="group/input">
            <label className="block text-xs font-bold text-zinc-500 uppercase tracking-wider mb-2 group-focus-within/input:text-[#CCFF00] transition-colors">
              Seu Nome
            </label>
            <input
              {...register("name", { required: "Nome é obrigatório" })}
              className="w-full px-5 py-4 rounded-xl bg-zinc-900/50 border border-zinc-800 text-white placeholder-zinc-700 focus:ring-1 focus:ring-[#CCFF00] focus:border-[#CCFF00] focus:bg-zinc-900 outline-none transition-all duration-300"
              placeholder="Digite seu nome completo"
            />
            {errors.name && (
              <span className="text-red-400 text-xs mt-1 font-medium animate-pulse block">
                {errors.name.message}
              </span>
            )}
          </div>

          <div className="group/input">
            <label className="block text-xs font-bold text-zinc-500 uppercase tracking-wider mb-2 group-focus-within/input:text-[#CCFF00] transition-colors">
              WhatsApp
            </label>
            <input
              {...register("whatsapp", {
                required: "WhatsApp é obrigatório",
              })}
              className="w-full px-5 py-4 rounded-xl bg-zinc-900/50 border border-zinc-800 text-white placeholder-zinc-700 focus:ring-1 focus:ring-[#CCFF00] focus:border-[#CCFF00] focus:bg-zinc-900 outline-none transition-all duration-300"
              placeholder="(00) 00000-0000"
            />
            {errors.whatsapp && (
              <span className="text-red-400 text-xs mt-1 font-medium animate-pulse block">
                {errors.whatsapp.message}
              </span>
            )}
          </div>

          <div className="group/input">
            <label className="block text-xs font-bold text-zinc-500 uppercase tracking-wider mb-2 group-focus-within/input:text-[#CCFF00] transition-colors">
              Instagram
            </label>
            <input
              {...register("instagram", {
                required: "Instagram é obrigatório",
              })}
              className="w-full px-5 py-4 rounded-xl bg-zinc-900/50 border border-zinc-800 text-white placeholder-zinc-700 focus:ring-1 focus:ring-[#CCFF00] focus:border-[#CCFF00] focus:bg-zinc-900 outline-none transition-all duration-300"
              placeholder="@seu.negocio"
            />
            {errors.instagram && (
              <span className="text-red-400 text-xs mt-1 font-medium animate-pulse block">
                {errors.instagram.message}
              </span>
            )}
          </div>

          <div className="group/input">
            <label className="block text-xs font-bold text-zinc-500 uppercase tracking-wider mb-2 group-focus-within/input:text-[#CCFF00] transition-colors">
              Desafio Atual
            </label>
            <textarea
              {...register("obstacle")}
              className="w-full px-5 py-4 rounded-xl bg-zinc-900/50 border border-zinc-800 text-white placeholder-zinc-700 focus:ring-1 focus:ring-[#CCFF00] focus:border-[#CCFF00] focus:bg-zinc-900 outline-none transition-all duration-300 resize-none h-24"
              placeholder="O que impede suas vendas de crescerem hoje?"
            />
          </div>

          <Button
            type="submit"
            disabled={isSending}
            className="w-full text-lg mt-4 font-extrabold h-14 bg-[#CCFF00] hover:bg-[#c2f200] text-black shadow-lg shadow-[#CCFF00]/10 hover:shadow-[#CCFF00]/30 transition-all duration-300 transform hover:-translate-y-1"
            size="lg"
          >
            {isSending ? "Enviando..." : "Receber Diagnóstico Gratuito"}
          </Button>

          <p className="text-center text-zinc-600 text-xs mt-4">
            🔒 Seus dados estão seguros. Não enviamos spam.
          </p>
        </form>
      </div>
    </div>
  );
}