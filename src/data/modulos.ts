import { createClient } from "@/lib/supabase/server";

export type ModuloResumo = {
  slug: string;
  numero: number;
  nome: string;
  semana: number;
};

export async function listarModulos(): Promise<ModuloResumo[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("modulos")
    .select("slug, numero, nome, semana")
    .eq("publicado", true)
    .order("numero", { ascending: true });

  if (error) {
    console.error("Erro ao listar módulos:", error.message);
    return [];
  }

  return data ?? [];
}

export async function buscarModulo(
  slug: string
): Promise<ModuloResumo | undefined> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("modulos")
    .select("slug, numero, nome, semana")
    .eq("slug", slug)
    .eq("publicado", true)
    .single();

  if (error) return undefined;
  return data ?? undefined;
}