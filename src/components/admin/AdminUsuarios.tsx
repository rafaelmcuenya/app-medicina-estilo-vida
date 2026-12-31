"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";

type Usuario = {
  id: string;
  nome: string;
  telefone: string;
  idade: number;
  sexo: string;
};

export default function AdminUsuarios() {
  const supabase = createClient();
  const [usuarios, setUsuarios] = useState<Usuario[]>([]);

  useEffect(() => {
    async function carregar() {
      const { data } = await supabase
        .from("profiles")
        .select("id, nome, telefone, idade, sexo")
        .order("nome");
      setUsuarios(data ?? []);
    }
    carregar();
  }, []);

  return (
    <div className="mb-8">
      <h2 className="mb-3 font-bold text-primary-dark">Usuários</h2>
      <div className="space-y-2">
        {usuarios.map((u) => (
          <div
            key={u.id}
            className="rounded-xl border border-medium-gray/60 p-3"
          >
            <p className="font-semibold text-primary-dark">{u.nome}</p>
            <p className="text-sm text-text-gray">
              {u.idade} anos · {u.sexo} · {u.telefone}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}