"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Container from "@/components/layout/Container";
import Button from "@/components/ui/Button";
import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
  const router = useRouter();
  const supabase = createClient();

  const [modo, setModo] = useState<"login" | "cadastro">("login");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [mensagem, setMensagem] = useState("");
  const [carregando, setCarregando] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setMensagem("");
    setCarregando(true);

    if (modo === "cadastro") {
      const { error } = await supabase.auth.signUp({
        email,
        password: senha,
      });

      if (error) {
        setMensagem(error.message);
      } else {
        setMensagem("Cadastro realizado. Verifique seu e-mail para confirmar a conta.");
      }
    } else {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password: senha,
      });

      if (error) {
        setMensagem(error.message);
      } else {
        router.push("/menu");
      }
    }

    setCarregando(false);
  }

  return (
    <Container>
      <section className="flex min-h-[80vh] flex-col justify-center">
        <h1 className="mb-2 text-2xl font-bold text-primary-dark">
          {modo === "login" ? "Entrar" : "Criar conta"}
        </h1>

        <p className="mb-6 text-text-gray">
          {modo === "login"
            ? "Acesse sua conta para continuar."
            : "Preencha os dados para criar sua conta."}
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="mb-2 block font-semibold text-primary-dark">
              E-mail
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full rounded-xl border border-medium-gray px-4 py-3 outline-none focus:border-primary"
            />
          </div>

          <div>
            <label className="mb-2 block font-semibold text-primary-dark">
              Senha
            </label>
            <input
              type="password"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              required
              minLength={6}
              className="w-full rounded-xl border border-medium-gray px-4 py-3 outline-none focus:border-primary"
            />
          </div>

          {mensagem && (
            <p className="text-sm text-red-600">{mensagem}</p>
          )}

          <Button type="submit" disabled={carregando}>
            {carregando
              ? "Aguarde..."
              : modo === "login"
                ? "Entrar"
                : "Criar conta"}
          </Button>
        </form>

        <button
          type="button"
          onClick={() => {
            setModo(modo === "login" ? "cadastro" : "login");
            setMensagem("");
          }}
          className="mt-6 text-sm font-semibold text-primary"
        >
          {modo === "login"
            ? "Não tem conta? Criar conta"
            : "Já tem conta? Entrar"}
        </button>
      </section>
    </Container>
  );
}