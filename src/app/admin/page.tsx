import { redirect } from "next/navigation";
import Container from "@/components/layout/Container";
import BottomNavigation from "@/components/layout/BottomNavigation";
import { createClient } from "@/lib/supabase/server";
import AdminModulos from "@/components/admin/AdminModulos";
import AdminNotificacoes from "@/components/admin/AdminNotificacoes";
import AdminUsuarios from "@/components/admin/AdminUsuarios";

export default async function AdminPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const { data: profile } = await supabase
    .from("profiles")
    .select("is_admin")
    .eq("id", user.id)
    .single();

  if (!profile?.is_admin) redirect("/menu");

  return (
    <Container>
      <section className="flex min-h-[80vh] flex-col">
        <header className="mb-6">
          <h1 className="text-2xl font-bold text-primary-dark">Painel Admin</h1>
          <p className="mt-2 text-sm text-text-gray">
            Gerencie módulos, notificações e usuários.
          </p>
        </header>

        <AdminModulos />
        <AdminNotificacoes />
        <AdminUsuarios />

        <BottomNavigation />
      </section>
    </Container>
  );
}