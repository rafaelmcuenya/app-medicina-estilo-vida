"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Container from "@/components/layout/Container";
import BottomNavigation from "@/components/layout/BottomNavigation";
import { createClient } from "@/lib/supabase/client";

type Notificacao = {
  id: string;
  titulo: string;
  mensagem: string;
  tipo: "modulo" | "prazo" | "geral";
  criado_em: string;
  lida: boolean;
};

export default function Notificacoes() {
  const supabase = createClient();
  const [avisos, setAvisos] = useState<Notificacao[]>([]);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    async function carregar() {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        setCarregando(false);
        return;
      }

      const { data: notificacoes } = await supabase
        .from("notificacoes")
        .select("id, titulo, mensagem, tipo, criado_em")
        .order("criado_em", { ascending: false });

      const { data: lidas } = await supabase
        .from("notificacoes_lidas")
        .select("notificacao_id")
        .eq("user_id", user.id);

      const idsLidas = new Set((lidas ?? []).map((l) => l.notificacao_id));

      setAvisos(
        (notificacoes ?? []).map((n) => ({
          ...n,
          lida: idsLidas.has(n.id),
        }))
      );
      setCarregando(false);
    }

    carregar();
  }, [supabase]);

  async function marcarComoLida(id: string) {
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return;

    await supabase
      .from("notificacoes_lidas")
      .upsert({ user_id: user.id, notificacao_id: id });

    setAvisos((atuais) =>
      atuais.map((aviso) =>
        aviso.id === id ? { ...aviso, lida: true } : aviso
      )
    );
  }

  async function marcarTodasComoLidas() {
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return;

    const naoLidas = avisos.filter((a) => !a.lida);
    if (naoLidas.length === 0) return;

    await supabase.from("notificacoes_lidas").upsert(
      naoLidas.map((a) => ({
        user_id: user.id,
        notificacao_id: a.id,
      }))
    );

    setAvisos((atuais) => atuais.map((a) => ({ ...a, lida: true })));
  }

  const naoLidas = avisos.filter((a) => !a.lida).length;

  return (
    <Container>
      <section className="flex min-h-[80vh] flex-col">
        <Link
          href="/menu"
          className="mb-6 self-start text-sm font-semibold text-primary"
        >
          ← Voltar ao início
        </Link>

        <header className="mb-6">
          <h1 className="text-2xl font-bold text-primary-dark">Notificações</h1>
          <p className="mt-2 text-sm text-text-gray">
            Você tem {naoLidas} notificações não lidas.
          </p>
        </header>

        {naoLidas > 0 && (
          <button
            type="button"
            onClick={marcarTodasComoLidas}
            className="mb-5 self-end text-sm font-semibold text-primary"
          >
            Marcar todas como lidas
          </button>
        )}

        {carregando ? (
          <p className="py-10 text-center text-text-gray">Carregando...</p>
        ) : (
          <div className="space-y-3">
            {avisos.map((aviso) => (
              <button
                key={aviso.id}
                type="button"
                onClick={() => marcarComoLida(aviso.id)}
                className={`w-full rounded-xl border p-4 text-left transition-colors ${
                  aviso.lida
                    ? "border-medium-gray/60 bg-white"
                    : "border-primary/30 bg-light-green"
                }`}
              >
                <div className="flex items-start gap-3">
                  <span className="mt-1 text-xl">
                    {aviso.tipo === "modulo"
                      ? "📚"
                      : aviso.tipo === "prazo"
                        ? "⏰"
                        : "🔔"}
                  </span>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <h2 className="font-bold text-primary-dark">
                        {aviso.titulo}
                      </h2>
                      {!aviso.lida && (
                        <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-primary" />
                      )}
                    </div>

                    <p className="mt-2 text-sm leading-relaxed text-text-gray">
                      {aviso.mensagem}
                    </p>

                    <p className="mt-3 text-xs text-text-gray">
                      {new Date(aviso.criado_em).toLocaleDateString("pt-BR")}
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}

        {!carregando && avisos.length === 0 && (
          <p className="py-10 text-center text-text-gray">
            Você não possui notificações.
          </p>
        )}

        <BottomNavigation />
      </section>
    </Container>
  );
}