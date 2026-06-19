import { useNavigate, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { SiteLayout } from "@/components/SiteLayout";
import { supabase } from "@/integrations/supabase/client";

export default function Login() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    document.title = "Acesso administrativo | Cristiane Streit";
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) navigate("/admin");
    });
  }, [navigate]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (mode === "login") {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        toast.success("Bem-vinda!");
        navigate("/admin");
      } else {
        const { error } = await supabase.auth.signUp({
          email, password,
          options: { emailRedirectTo: `${window.location.origin}/admin` },
        });
        if (error) throw error;
        toast.success("Conta criada! Verifique seu e-mail.");
      }
    } catch (err: any) {
      toast.error(err.message ?? "Erro ao autenticar");
    } finally {
      setLoading(false);
    }
  };

  const inp = "h-12 w-full rounded-md border border-border bg-background px-4 text-sm outline-none focus:border-gold focus:ring-2 focus:ring-gold/20";

  return (
    <SiteLayout>
      <section className="container-page py-20 max-w-md">
        <h1 className="font-display text-4xl">Área administrativa</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          {mode === "login" ? "Acesse sua conta" : "Criar nova conta"}
        </p>
        <form onSubmit={submit} className="mt-8 space-y-4">
          <input className={inp} type="email" placeholder="E-mail" required value={email} onChange={(e) => setEmail(e.target.value)} />
          <input className={inp} type="password" placeholder="Senha (mín. 6 caracteres)" required minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} />
          <button disabled={loading} type="submit" className="w-full rounded-md bg-foreground py-3 text-sm font-medium text-background hover:bg-foreground/90 transition disabled:opacity-50">
            {loading ? "Aguarde..." : mode === "login" ? "Entrar" : "Criar conta"}
          </button>
        </form>
        <button onClick={() => setMode(mode === "login" ? "signup" : "login")} className="mt-4 text-sm text-muted-foreground hover:text-foreground transition">
          {mode === "login" ? "Não tem conta? Criar agora" : "Já tem conta? Entrar"}
        </button>
        <div className="mt-8">
          <Link to="/" className="text-sm text-gold hover:underline">← Voltar ao site</Link>
        </div>
      </section>
    </SiteLayout>
  );
}
