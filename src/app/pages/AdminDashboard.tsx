import React, { useEffect, useState } from "react";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import {
  Loader2,
  Lock,
  RefreshCw,
  Download,
  ExternalLink,
  Users,
  LogOut,
  Search,
  Filter,
  ChevronDown,
  MessageSquare,
  Phone,
  Instagram as InstagramIcon,
  Calendar,
} from "lucide-react";
import { Button } from "@/app/components/ui/Button";
import { toast, Toaster } from "sonner";
import { motion, AnimatePresence } from "motion/react";

interface Lead {
  id: string;
  name: string;
  whatsapp: string;
  instagram: string;
  obstacle: string;
  createdAt: string;
  source?: string;
}

export default function AdminDashboard() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");

  const fetchLeads = async () => {
    setIsLoading(true);
    try {
      // Busca do localStorage
      const cachedLeads = localStorage.getItem("leads_cache");
      if (cachedLeads) {
        const parsed = JSON.parse(cachedLeads);
        const sortedLeads = parsed.sort(
          (a: Lead, b: Lead) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
        setLeads(sortedLeads);
        toast.success(`${sortedLeads.length} leads carregados`);
      } else {
        setLeads([]);
        toast.info("Nenhum lead encontrado ainda");
      }
    } catch (error) {
      console.error("Error loading leads:", error);
      toast.error("Erro ao carregar leads do cache");
      setLeads([]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      fetchLeads();
    }
  }, [isAuthenticated]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === "kaptar2025") {
      setIsAuthenticated(true);
      toast.success("🚀 Bem-vindo ao Dashboard");
    } else {
      toast.error("❌ Senha incorreta");
      setPassword("");
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setPassword("");
    setLeads([]);
    toast.info("Logout realizado");
  };

  const filteredLeads = leads.filter(
    (lead) =>
      lead.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lead.whatsapp.includes(searchTerm) ||
      lead.instagram.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const sortedFilteredLeads = [...filteredLeads].sort((a, b) => {
    const dateA = new Date(a.createdAt).getTime();
    const dateB = new Date(b.createdAt).getTime();
    return sortOrder === "desc" ? dateB - dateA : dateA - dateB;
  });

  const exportToCSV = () => {
    const headers = ["Data", "Nome", "WhatsApp", "Instagram", "Desafio"];
    const rows = sortedFilteredLeads.map((lead) => [
      format(new Date(lead.createdAt), "dd/MM/yyyy HH:mm", { locale: ptBR }),
      lead.name,
      lead.whatsapp,
      lead.instagram,
      lead.obstacle || "-",
    ]);

    const csvContent = [
      headers.join(","),
      ...rows.map((row) => row.map((cell) => `"${cell}"`).join(",")),
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `leads_${format(new Date(), "dd-MM-yyyy_HH-mm")}.csv`;
    link.click();
    toast.success("CSV exportado!");
  };

  // ====== LOGIN SCREEN ======
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#050505] flex items-center justify-center p-4">
        <Toaster position="top-right" theme="dark" />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md"
        >
          <div className="bg-[#121214]/80 backdrop-blur-xl border border-zinc-800 rounded-3xl p-8 shadow-2xl">
            {/* Logo/Icon */}
            <div className="flex justify-center mb-6">
              <div className="w-16 h-16 bg-[#CCFF00]/10 rounded-2xl flex items-center justify-center border border-[#CCFF00]/20">
                <Lock className="w-8 h-8 text-[#CCFF00]" />
              </div>
            </div>

            {/* Title */}
            <h1 className="text-2xl font-bold text-white text-center mb-2">
              Dashboard de Leads
            </h1>
            <p className="text-zinc-500 text-center text-sm mb-8">
              Acesso restrito
            </p>

            {/* Form */}
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-zinc-500 uppercase tracking-wider mb-2">
                  Senha
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-zinc-900/50 border border-zinc-800 text-white placeholder-zinc-700 focus:ring-1 focus:ring-[#CCFF00] focus:border-[#CCFF00] outline-none transition-all"
                  placeholder="Digite a senha"
                  autoFocus
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-[#CCFF00] hover:bg-[#b8e600] text-black font-bold"
                size="lg"
              >
                Entrar
              </Button>
            </form>
          </div>
        </motion.div>
      </div>
    );
  }

  // ====== DASHBOARD SCREEN ======
  return (
    <div className="min-h-screen bg-[#050505] text-white">
      <Toaster position="top-right" theme="dark" />

      {/* Header */}
      <div className="border-b border-zinc-800 bg-[#121214]/50 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#CCFF00]/10 rounded-xl flex items-center justify-center border border-[#CCFF00]/20">
                <Users className="w-5 h-5 text-[#CCFF00]" />
              </div>
              <div>
                <h1 className="text-xl font-bold">Leads Capturados</h1>
                <p className="text-xs text-zinc-500">
                  {leads.length} lead{leads.length !== 1 ? "s" : ""} total
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Button
                onClick={fetchLeads}
                disabled={isLoading}
                variant="ghost"
                size="sm"
                className="text-zinc-400 hover:text-white"
              >
                <RefreshCw
                  className={`w-4 h-4 ${isLoading ? "animate-spin" : ""}`}
                />
                <span className="hidden sm:inline ml-2">Atualizar</span>
              </Button>

              <Button
                onClick={handleLogout}
                variant="ghost"
                size="sm"
                className="text-zinc-400 hover:text-red-400"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden sm:inline ml-2">Sair</span>
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-[#121214]/60 backdrop-blur-xl border border-zinc-800 rounded-2xl p-6"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-zinc-500 uppercase tracking-wider mb-1">
                  Total de Leads
                </p>
                <p className="text-3xl font-bold text-white">{leads.length}</p>
              </div>
              <div className="w-12 h-12 bg-[#CCFF00]/10 rounded-xl flex items-center justify-center">
                <Users className="w-6 h-6 text-[#CCFF00]" />
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-[#121214]/60 backdrop-blur-xl border border-zinc-800 rounded-2xl p-6"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-zinc-500 uppercase tracking-wider mb-1">
                  Hoje
                </p>
                <p className="text-3xl font-bold text-white">
                  {
                    leads.filter((lead) => {
                      const today = new Date();
                      const leadDate = new Date(lead.createdAt);
                      return leadDate.toDateString() === today.toDateString();
                    }).length
                  }
                </p>
              </div>
              <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center">
                <Calendar className="w-6 h-6 text-blue-400" />
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-[#121214]/60 backdrop-blur-xl border border-zinc-800 rounded-2xl p-6"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-zinc-500 uppercase tracking-wider mb-1">
                  Esta Semana
                </p>
                <p className="text-3xl font-bold text-white">
                  {
                    leads.filter((lead) => {
                      const weekAgo = new Date();
                      weekAgo.setDate(weekAgo.getDate() - 7);
                      return new Date(lead.createdAt) >= weekAgo;
                    }).length
                  }
                </p>
              </div>
              <div className="w-12 h-12 bg-green-500/10 rounded-xl flex items-center justify-center">
                <MessageSquare className="w-6 h-6 text-green-400" />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Filters & Actions */}
        <div className="bg-[#121214]/60 backdrop-blur-xl border border-zinc-800 rounded-2xl p-6 mb-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            {/* Search */}
            <div className="relative flex-1 w-full sm:max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Buscar por nome, WhatsApp ou Instagram..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-zinc-900/50 border border-zinc-800 text-white placeholder-zinc-600 focus:ring-1 focus:ring-[#CCFF00] focus:border-[#CCFF00] outline-none transition-all text-sm"
              />
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <Button
                onClick={() => setSortOrder(sortOrder === "asc" ? "desc" : "asc")}
                variant="outline"
                size="sm"
                className="flex-1 sm:flex-none border-zinc-800 text-zinc-400 hover:text-white"
              >
                <Filter className="w-4 h-4 mr-2" />
                {sortOrder === "desc" ? "Mais Recentes" : "Mais Antigos"}
                <ChevronDown className="w-4 h-4 ml-1" />
              </Button>

              <Button
                onClick={exportToCSV}
                disabled={sortedFilteredLeads.length === 0}
                size="sm"
                className="flex-1 sm:flex-none bg-[#CCFF00] hover:bg-[#b8e600] text-black font-bold"
              >
                <Download className="w-4 h-4 mr-2" />
                Exportar CSV
              </Button>
            </div>
          </div>

          {searchTerm && (
            <p className="text-xs text-zinc-500 mt-3">
              Mostrando {sortedFilteredLeads.length} de {leads.length} leads
            </p>
          )}
        </div>

        {/* Leads Table */}
        {isLoading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-8 h-8 text-[#CCFF00] animate-spin" />
          </div>
        ) : sortedFilteredLeads.length === 0 ? (
          <div className="bg-[#121214]/60 backdrop-blur-xl border border-zinc-800 rounded-2xl p-12 text-center">
            <Users className="w-12 h-12 text-zinc-700 mx-auto mb-4" />
            <p className="text-zinc-500">
              {searchTerm
                ? "Nenhum lead encontrado com este filtro"
                : "Nenhum lead capturado ainda"}
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            <AnimatePresence>
              {sortedFilteredLeads.map((lead, index) => (
                <motion.div
                  key={lead.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ delay: index * 0.05 }}
                  className="bg-[#121214]/60 backdrop-blur-xl border border-zinc-800 rounded-2xl p-6 hover:border-[#CCFF00]/30 transition-all group"
                >
                  <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
                    {/* Lead Info */}
                    <div className="flex-1 space-y-3">
                      {/* Name & Date */}
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="text-lg font-bold text-white group-hover:text-[#CCFF00] transition-colors">
                            {lead.name}
                          </h3>
                          <p className="text-xs text-zinc-500 mt-1">
                            {format(new Date(lead.createdAt), "dd 'de' MMMM 'de' yyyy 'às' HH:mm", {
                              locale: ptBR,
                            })}
                          </p>
                        </div>
                      </div>

                      {/* Contact Info */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 bg-green-500/10 rounded-lg flex items-center justify-center">
                            <Phone className="w-4 h-4 text-green-400" />
                          </div>
                          <div>
                            <p className="text-xs text-zinc-500">WhatsApp</p>
                            <p className="text-sm text-white font-medium">
                              {lead.whatsapp}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 bg-pink-500/10 rounded-lg flex items-center justify-center">
                            <InstagramIcon className="w-4 h-4 text-pink-400" />
                          </div>
                          <div>
                            <p className="text-xs text-zinc-500">Instagram</p>
                            <p className="text-sm text-white font-medium">
                              {lead.instagram}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Obstacle */}
                      {lead.obstacle && (
                        <div className="bg-zinc-900/50 rounded-xl p-3 border border-zinc-800">
                          <p className="text-xs text-zinc-500 mb-1 uppercase tracking-wider">
                            Desafio Atual
                          </p>
                          <p className="text-sm text-zinc-300 leading-relaxed">
                            {lead.obstacle}
                          </p>
                        </div>
                      )}
                    </div>

                    {/* Actions */}
                    <div className="flex lg:flex-col gap-2">
                      <a
                        href={`https://wa.me/${lead.whatsapp.replace(/\D/g, "")}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 lg:flex-none"
                      >
                        <Button
                          size="sm"
                          className="w-full bg-green-600 hover:bg-green-700 text-white"
                        >
                          <Phone className="w-4 h-4 mr-2" />
                          WhatsApp
                          <ExternalLink className="w-3 h-3 ml-2" />
                        </Button>
                      </a>

                      <a
                        href={`https://instagram.com/${lead.instagram.replace("@", "")}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 lg:flex-none"
                      >
                        <Button
                          size="sm"
                          variant="outline"
                          className="w-full border-zinc-800 text-zinc-400 hover:text-white hover:border-pink-500/50"
                        >
                          <InstagramIcon className="w-4 h-4 mr-2" />
                          Instagram
                          <ExternalLink className="w-3 h-3 ml-2" />
                        </Button>
                      </a>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
}