import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { Pencil, Trash2, Star, Home as HomeIcon } from "lucide-react";
import { toast } from "sonner";
import { AdminGuard } from "@/components/AdminGuard";
import { supabase } from "@/integrations/supabase/client";
import { formatBRL, type Property } from "@/lib/properties";

export default function AdminDashboard() {
  return <AdminGuard><Dashboard /></AdminGuard>;
}

function Dashboard() {
  const [list, setList] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    const { data, error } = await supabase.from("properties").select("*").order("created_at", { ascending: false });
    if (error) toast.error(error.message);
    setList((data ?? []) as Property[]);
    setLoading(false);
  };

  useEffect(() => {
    document.title = "Painel | Cristiane Streit";
    load();
  }, []);

  const toggleDestaque = async (p: Property) => {
    const { error } = await supabase.from("properties").update({ destaque: !p.destaque }).eq("id", p.id);
    if (error) toast.error(error.message); else { toast.success("Atualizado"); load(); }
  };
  const toggleVendido = async (p: Property) => {
    const { error } = await supabase.from("properties").update({ vendido: !p.vendido }).eq("id", p.id);
    if (error) toast.error(error.message); else { toast.success("Atualizado"); load(); }
  };
  const remove = async (p: Property) => {
    if (!confirm(`Excluir "${p.titulo}"?`)) return;
    const { error } = await supabase.from("properties").delete().eq("id", p.id);
    if (error) toast.error(error.message); else { toast.success("Excluído"); load(); }
  };

  const stats = {
    total: list.length,
    venda: list.filter(p => p.finalidade === "venda").length,
    aluguel: list.filter(p => p.finalidade === "aluguel").length,
    destaque: list.filter(p => p.destaque).length,
  };

  return (
    <div>
      <h1 className="font-display text-3xl">Imóveis</h1>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Total", value: stats.total },
          { label: "À venda", value: stats.venda },
          { label: "Aluguel", value: stats.aluguel },
          { label: "Destaques", value: stats.destaque },
        ].map((s) => (
          <div key={s.label} className="rounded-xl border border-border bg-card p-5">
            <div className="text-xs uppercase tracking-wider text-muted-foreground">{s.label}</div>
            <div className="mt-1 font-display text-3xl">{s.value}</div>
          </div>
        ))}
      </div>

      <div className="mt-8 rounded-xl border border-border bg-card overflow-hidden">
        {loading ? (
          <div className="p-8 text-center text-muted-foreground">Carregando...</div>
        ) : list.length === 0 ? (
          <div className="p-12 text-center">
            <HomeIcon className="mx-auto h-10 w-10 text-muted-foreground" />
            <p className="mt-3 text-muted-foreground">Nenhum imóvel cadastrado.</p>
            <Link to="/admin/novo" className="mt-4 inline-flex rounded-md bg-foreground px-5 py-2.5 text-sm text-background">Cadastrar primeiro imóvel</Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-accent/50 text-left text-xs uppercase tracking-wider text-muted-foreground">
                <tr>
                  <th className="px-4 py-3">Imóvel</th>
                  <th className="px-4 py-3">Local</th>
                  <th className="px-4 py-3">Preço</th>
                  <th className="px-4 py-3">Tipo</th>
                  <th className="px-4 py-3 text-right">Ações</th>
                </tr>
              </thead>
              <tbody>
                {list.map((p) => (
                  <tr key={p.id} className="border-t border-border hover:bg-accent/30 transition">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        {p.imagens?.[0] && <img src={p.imagens[0]} alt="" className="h-12 w-12 rounded object-cover" />}
                        <div>
                          <div className="font-medium">{p.titulo}</div>
                          <div className="text-xs text-muted-foreground flex gap-2">
                            {p.destaque && <span className="text-gold">★ destaque</span>}
                            {p.vendido && <span className="text-destructive">{p.finalidade === "aluguel" ? "alugado" : "vendido"}</span>}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">{p.bairro}, {p.cidade}</td>
                    <td className="px-4 py-3 font-medium">{formatBRL(p.preco)}</td>
                    <td className="px-4 py-3 capitalize text-muted-foreground">{p.tipo} · {p.finalidade}</td>
                    <td className="px-4 py-3">
                      <div className="flex justify-end gap-1">
                        <button onClick={() => toggleDestaque(p)} title="Destacar" className={`p-2 rounded hover:bg-accent ${p.destaque ? "text-gold" : "text-muted-foreground"}`}><Star className="h-4 w-4" /></button>
                        <button onClick={() => toggleVendido(p)} title="Vendido/Alugado" className={`p-2 rounded hover:bg-accent text-xs ${p.vendido ? "text-destructive font-bold" : "text-muted-foreground"}`}>{p.vendido ? "✓" : "○"}</button>
                        <Link to={`/admin/editar/${p.id}`} className="p-2 rounded hover:bg-accent text-muted-foreground"><Pencil className="h-4 w-4" /></Link>
                        <button onClick={() => remove(p)} className="p-2 rounded hover:bg-accent text-destructive"><Trash2 className="h-4 w-4" /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
