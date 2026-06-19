import { Search } from "lucide-react";
import { TIPOS } from "@/lib/properties";

export type Filters = {
  q: string;
  tipo: string;
  cidade: string;
  bairro: string;
  finalidade: string;
  quartos: string;
  banheiros: string;
  garagem: string;
  precoMin: string;
  precoMax: string;
};

export const emptyFilters: Filters = {
  q: "", tipo: "", cidade: "", bairro: "", finalidade: "",
  quartos: "", banheiros: "", garagem: "", precoMin: "", precoMax: "",
};

export function PropertyFilters({
  value, onChange, compact,
}: { value: Filters; onChange: (f: Filters) => void; compact?: boolean }) {
  const set = (k: keyof Filters, v: string) => onChange({ ...value, [k]: v });
  const inp = "h-11 w-full rounded-md border border-border bg-background px-3 text-sm outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/20 text-[#040a16]";

  return (
    <div className={`grid gap-3 ${compact ? "grid-cols-1 md:grid-cols-4" : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"}`}>
      <div className="relative md:col-span-2">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <input
          className={`${inp} pl-10`}
          placeholder="Buscar por título, cidade, bairro..."
          value={value.q}
          onChange={(e) => set("q", e.target.value)}
        />
      </div>
      <select className={inp} value={value.finalidade} onChange={(e) => set("finalidade", e.target.value)}>
        <option value="">Comprar ou alugar</option>
        <option value="venda">Comprar</option>
        <option value="aluguel">Alugar</option>
      </select>
      <select className={inp} value={value.tipo} onChange={(e) => set("tipo", e.target.value)}>
        <option value="">Tipo de imóvel</option>
        {TIPOS.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
      </select>

      {!compact && (
        <>
          <input className={inp} placeholder="Cidade" value={value.cidade} onChange={(e) => set("cidade", e.target.value)} />
          <input className={inp} placeholder="Bairro" value={value.bairro} onChange={(e) => set("bairro", e.target.value)} />
          <select className={inp} value={value.quartos} onChange={(e) => set("quartos", e.target.value)}>
            <option value="">Quartos</option>
            {[1,2,3,4,5].map(n => <option key={n} value={n}>{n}+</option>)}
          </select>
          <select className={inp} value={value.banheiros} onChange={(e) => set("banheiros", e.target.value)}>
            <option value="">Banheiros</option>
            {[1,2,3,4].map(n => <option key={n} value={n}>{n}+</option>)}
          </select>
          <select className={inp} value={value.garagem} onChange={(e) => set("garagem", e.target.value)}>
            <option value="">Vagas</option>
            {[1,2,3,4].map(n => <option key={n} value={n}>{n}+</option>)}
          </select>
          <input className={inp} placeholder="Preço mín. (R$)" inputMode="numeric" value={value.precoMin} onChange={(e) => set("precoMin", e.target.value.replace(/\D/g, ""))} />
          <input className={inp} placeholder="Preço máx. (R$)" inputMode="numeric" value={value.precoMax} onChange={(e) => set("precoMax", e.target.value.replace(/\D/g, ""))} />
        </>
      )}
      <button
        onClick={() => window.scrollBy({ top: 400, behavior: "smooth" })}
        className="h-11 rounded-md bg-primary text-sm font-medium text-primary-foreground hover:bg-primary/90 transition col-span-1 sm:col-span-2 lg:col-span-4 md:col-span-4"
      >
        Pesquisar imóveis
      </button>
      {!compact && (
        <button
          onClick={() => onChange(emptyFilters)}
          className="h-11 rounded-md border border-border bg-background text-sm font-medium hover:bg-accent transition col-span-1 sm:col-span-2 lg:col-span-4"
        >
          Limpar filtros
        </button>
      )}
    </div>
  );
}

export function applyFilters(list: import("@/lib/properties").Property[], f: Filters) {
  return list.filter((p) => {
    if (f.q) {
      const q = f.q.toLowerCase();
      if (![p.titulo, p.descricao, p.cidade, p.bairro, p.endereco].join(" ").toLowerCase().includes(q)) return false;
    }
    if (f.finalidade && p.finalidade !== f.finalidade) return false;
    if (f.tipo && p.tipo !== f.tipo) return false;
    if (f.cidade && !p.cidade.toLowerCase().includes(f.cidade.toLowerCase())) return false;
    if (f.bairro && !p.bairro.toLowerCase().includes(f.bairro.toLowerCase())) return false;
    if (f.quartos && p.quartos < Number(f.quartos)) return false;
    if (f.banheiros && p.banheiros < Number(f.banheiros)) return false;
    if (f.garagem && p.garagem < Number(f.garagem)) return false;
    if (f.precoMin && p.preco < Number(f.precoMin)) return false;
    if (f.precoMax && p.preco > Number(f.precoMax)) return false;
    return true;
  });
}
