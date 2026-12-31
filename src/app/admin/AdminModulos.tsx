"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";

type Modulo = {
  id: string;
  slug: string;
  numero: number;
  nome: string;
  publicado: boolean;
};

export default function AdminModulos() {
  const supabase = createClient();
  const [modulos, setModulos] = useState<Modulo[]>([]);

  async function carregar() {
    const { data } = await supabase
      .from("modulos")
      .select("id, slug, numero, nome, publicado")
      .order("numero", { ascending: true });
    setModulos(data ?? []);
  }

  useEffect(() => {
    carregar();
  }, []);

  async function togglePublicado(modulo: Modulo) {
    const { error } = await supabase
      .from("modulos")
      .update({ publicado: !modulo.publicado })
      .eq("id", modulo.id);

    if (!error) {
      setModulos((atuais) =>
        atuais.map((m) =>
          m.id === modulo.id ? { ...m, publicado: !m.publicado } : m
        )
      );
    }
  }

  return (
    <div className="mb-8">
      <h2 className="mb-3 font-bold text-primary-dark">Módulos</h2>
      <div className="space-y-2">
        {modulos.map((m) => (
          <div
            key={m.id}
            className="flex items-center justify-between rounded-xl border border-medium-gray/60 p-3"
          >
            <div>
              <p className="font-semibold text-primary-dark">
                Módulo {m.numero}: {m.nome}
              </p>
            </div>
            <button
              onClick={() => togglePublicado(m)}
              className={`rounded-lg px-3 py-1 text-sm font-semibold ${
                m.publicado
                  ? "bg-light-green text-primary-dark"
                  : "bg-medium-gray/40 text-text-gray"
              }`}
            >
              {m.publicado ? "Publicado" : "Publicar"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}