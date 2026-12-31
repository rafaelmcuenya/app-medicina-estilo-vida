import { createClient } from "@/lib/supabase/server";
import type { ConteudoModulo } from "@/types/conteudoModulo";

export async function buscarConteudoModulo(
  slug: string
): Promise<ConteudoModulo | undefined> {
  const supabase = await createClient();

  const { data: modulo } = await supabase
    .from("modulos")
    .select("id")
    .eq("slug", slug)
    .eq("publicado", true)
    .single();

  if (!modulo) return undefined;

  const { data, error } = await supabase
    .from("conteudo_modulo")
    .select("conteudo")
    .eq("modulo_id", modulo.id)
    .eq("publicado", true)
    .single();

  if (error || !data) return undefined;
  return data.conteudo as ConteudoModulo;
}