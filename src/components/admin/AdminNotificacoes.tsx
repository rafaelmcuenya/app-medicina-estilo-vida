"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

export default function AdminNotificacoes() {
  const supabase = createClient();
  const [titulo, setTitulo] = useState("");
  const [mensagem, setMensagem] = useState("");
  const [tipo, setTipo] = useState<"modulo" | "prazo" | "geral">("geral");
  const [msg, setMsg] = useState("");

  async function criar(e: React.FormEvent) {
    e.preventDefault();
    setMsg("");

    const { error } = await supabase.from("notificacoes").insert({
      titulo,
      mensagem,
      tipo,
    });

    if (error) {
      setMsg("Erro: " + error.message);
    } else {
      setMsg("Notificação criada!");
      setTitulo("");
      setMensagem("");
    }
  }

  return (
    <div className="mb-8">
      <h2 className="mb-3 font-bold text-primary-dark">Nova Notificação</h2>
      <form onSubmit={criar} className="space-y-3">
        <input
          type="text"
          placeholder="Título"
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
          required
          className="w-full rounded-xl border border-medium-gray px-4 py-3"
        />
        <textarea
          placeholder="Mensagem"
          value={mensagem}
          onChange={(e) => setMensagem(e.target.value)}
          required
          className="w-full rounded-xl border border-medium-gray px-4 py-3"
        />
        <select
          value={tipo}
          onChange={(e) => setTipo(e.target.value as "modulo" | "prazo" | "geral")}
          className="w-full rounded-xl border border-medium-gray px-4 py-3"
        >
          <option value="geral">Geral</option>
          <option value="modulo">Módulo</option>
          <option value="prazo">Prazo</option>
        </select>
        <button
          type="submit"
          className="rounded-xl bg-primary px-4 py-2 font-semibold text-white"
        >
          Criar notificação
        </button>
        {msg && <p className="text-sm text-text-gray">{msg}</p>}
      </form>
    </div>
  );
}