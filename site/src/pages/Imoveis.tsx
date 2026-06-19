import { useMemo, useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { SiteLayout } from "@/components/SiteLayout";
import { PropertyCard, PropertyCardSkeleton } from "@/components/PropertyCard";
import { PropertyFilters, applyFilters, emptyFilters, type Filters } from "@/components/PropertyFilters";
import { useProperties } from "@/lib/use-properties";

export default function Imoveis() {
  const [searchParams] = useSearchParams();
  const { data, loading } = useProperties();
  const search = useMemo(() => {
    const o: Partial<Filters> = {};
    (Object.keys(emptyFilters) as (keyof Filters)[]).forEach((k) => {
      const v = searchParams.get(k);
      if (v) o[k] = v;
    });
    return o;
  }, [searchParams]);

  const [filters, setFilters] = useState<Filters>({ ...emptyFilters, ...search });

  useEffect(() => {
    setFilters({ ...emptyFilters, ...search });
  }, [search]);

  useEffect(() => {
    document.title = "Imóveis | Cristiane Streit";
  }, []);

  const filtered = useMemo(() => applyFilters(data, filters), [data, filters]);

  return (
    <SiteLayout>
      <section className="bg-accent/30 border-b border-border">
        <div className="container-page py-12 md:py-16">
          <span className="text-xs uppercase tracking-[0.3em] text-gold">Catálogo</span>
          <h1 className="mt-2 font-display text-4xl md:text-5xl">Imóveis disponíveis</h1>
          <p className="mt-3 text-muted-foreground max-w-2xl">
            Refine sua busca pelos filtros abaixo para encontrar o imóvel perfeito.
          </p>
          <div className="mt-8 rounded-2xl border border-border bg-background p-5 shadow-card">
            <PropertyFilters value={filters} onChange={setFilters} />
          </div>
        </div>
      </section>

      <section className="container-page py-12">
        <div className="mb-6 flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            {loading ? "Carregando..." : `${filtered.length} ${filtered.length === 1 ? "imóvel encontrado" : "imóveis encontrados"}`}
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {loading
            ? Array.from({ length: 6 }).map((_, i) => <PropertyCardSkeleton key={i} />)
            : filtered.length > 0
              ? filtered.map((p) => <PropertyCard key={p.id} p={p} />)
              : <p className="col-span-full text-center py-16 text-muted-foreground">Nenhum imóvel encontrado com os filtros selecionados.</p>}
        </div>
      </section>
    </SiteLayout>
  );
}
