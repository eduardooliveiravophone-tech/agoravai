import { Link, useNavigate } from "react-router-dom";
import { useEffect, type ReactNode } from "react";
import { LogOut, Plus, LayoutDashboard } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAdminSession } from "@/lib/use-admin";
import { SiteLayout } from "./SiteLayout";

export function AdminGuard({ children }: { children: ReactNode }) {
  const { userId, isAdmin, loading } = useAdminSession();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && !userId) navigate("/login");
  }, [loading, userId, navigate]);

  if (loading) {
    return <SiteLayout><div className="container-page py-20">Carregando...</div></SiteLayout>;
  }
  if (!userId) return null;
  if (!isAdmin) {
    return (
      <SiteLayout>
        <div className="container-page py-20 max-w-lg">
          <h1 className="font-display text-3xl">Acesso restrito</h1>
          <p className="mt-3 text-muted-foreground">
            Sua conta ainda não tem permissão de administrador. Solicite ao responsável que
            adicione a permissão <code className="px-1 rounded bg-muted">admin</code> ao seu usuário ({userId}).
          </p>
          <button onClick={() => supabase.auth.signOut()} className="mt-6 text-sm text-gold hover:underline">Sair</button>
        </div>
      </SiteLayout>
    );
  }

  return (
    <div className="min-h-screen bg-accent/20">
      <header className="border-b border-border bg-background sticky top-0 z-30">
        <div className="container-page flex h-16 items-center justify-between">
          <Link to="/admin" className="flex items-center gap-2 font-display text-xl">
            <LayoutDashboard className="h-5 w-5 text-gold" /> Painel
          </Link>
          <div className="flex items-center gap-3">
            <Link to="/admin/novo" className="inline-flex items-center gap-1 rounded-md bg-foreground px-4 py-2 text-sm text-background hover:bg-foreground/90 transition">
              <Plus className="h-4 w-4" /> Novo imóvel
            </Link>
            <Link to="/" className="text-sm text-muted-foreground hover:text-foreground">Ver site</Link>
            <button onClick={() => supabase.auth.signOut().then(() => navigate("/login"))} className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
              <LogOut className="h-4 w-4" /> Sair
            </button>
          </div>
        </div>
      </header>
      <main className="container-page py-10">{children}</main>
    </div>
  );
}
