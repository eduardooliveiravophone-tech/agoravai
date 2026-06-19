import { Link, useNavigate } from "react-router-dom";
import { useMemo, useState, useEffect } from "react";
import { ArrowRight, Award, Handshake, ShieldCheck, Sparkles } from "lucide-react";
import heroImg from "@/assets/hero-home.jpg";
import { SiteLayout } from "@/components/SiteLayout";
import { PropertyCard, PropertyCardSkeleton } from "@/components/PropertyCard";
import { PropertyFilters, emptyFilters, type Filters } from "@/components/PropertyFilters";
import { useProperties } from "@/lib/use-properties";

export default function Home() {
  const { data, loading } = useProperties();
  const navigate = useNavigate();
  const [filters, setFilters] = useState<Filters>(emptyFilters);

  useEffect(() => {
    document.title = "Cristiane Streit Imóveis | Sofisticação e confiança";
  }, []);

  const destaques = useMemo(
    () => data.filter((p) => p.destaque && !p.vendido).slice(0, 6),
    [data],
  );
  const cidades = useMemo(() => {
    const map = new Map<string, number>();
    data.forEach((p) => p.cidade && map.set(p.cidade, (map.get(p.cidade) ?? 0) + 1));
    return Array.from(map.entries()).slice(0, 6);
  }, [data]);

  const search = () => {
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([k, v]) => v && params.set(k, v));
    navigate(`/imoveis?${params.toString()}`);
  };

  return (
    <SiteLayout>
      <section className="relative isolate overflow-hidden">
        <img src={heroImg} alt="Casa de alto padrão" width={1920} height={1280} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 gradient-hero" />
        <div className="relative container-page py-32 md:py-48 text-background">
          <span className="inline-flex items-center gap-2 rounded-full border border-background/30 bg-background/10 px-4 py-1.5 text-xs uppercase tracking-[0.25em] backdrop-blur">
            <Sparkles className="h-3 w-3 text-gold" /> Imóveis selecionados
          </span>
          <h1 className="mt-6 max-w-3xl font-display text-5xl md:text-7xl leading-[1.05]">
            O endereço certo da sua próxima história.
          </h1>
          <p className="mt-6 max-w-xl text-base md:text-lg text-background/85">
            Conectando você ao imóvel ideal.
          </p>

          <div className="mt-10 max-w-4xl rounded-2xl bg-background p-4 md:p-5 shadow-elegant">
            <PropertyFilters value={filters} onChange={setFilters} compact />
            <button
              onClick={search}
              className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-md bg-foreground px-8 py-3 text-sm font-medium text-background hover:bg-foreground/90 transition"
            >
              Buscar imóveis <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      <section className="container-page py-20">
        <div className="flex items-end justify-between flex-wrap gap-4">
          <div>
            <span className="text-xs uppercase tracking-[0.3em] text-gold">Seleção</span>
            <h2 className="mt-2 font-display text-4xl md:text-5xl">Imóveis em destaque</h2>
          </div>
          <Link to="/imoveis" className="text-sm font-medium hover:text-gold transition inline-flex items-center gap-1">
            Ver todos <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {loading
            ? Array.from({ length: 6 }).map((_, i) => <PropertyCardSkeleton key={i} />)
            : destaques.length > 0
              ? destaques.map((p) => <PropertyCard key={p.id} p={p} />)
              : <p className="text-muted-foreground col-span-full">Nenhum imóvel em destaque no momento.</p>}
        </div>
      </section>

      <section className="bg-accent/40 py-20">
        <div className="container-page">
          <div className="max-w-2xl">
            <span className="text-xs uppercase tracking-[0.3em] text-gold">Diferenciais</span>
            <h2 className="mt-2 font-display text-4xl md:text-5xl">Atendimento de quem entende.</h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              { icon: Award, t: "Curadoria premium", d: "Imóveis criteriosamente selecionados pela corretora." },
              { icon: ShieldCheck, t: "Transparência total", d: "Negociações claras, sem surpresas — CRECI 50316-F." },
              { icon: Handshake, t: "Atendimento humano", d: "Acompanhamento pessoal do primeiro contato à assinatura." },
            ].map((it) => (
              <div key={it.t} className="rounded-xl border border-border bg-background p-8 shadow-card">
                <div className="flex h-12 w-12 items-center justify-center rounded-full gradient-gold text-gold-foreground">
                  <it.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-6 font-display text-2xl">{it.t}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{it.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {cidades.length > 0 && (
        <section className="container-page py-20">
          <div>
            <span className="text-xs uppercase tracking-[0.3em] text-gold">Onde queremos te receber</span>
            <h2 className="mt-2 font-display text-4xl md:text-5xl">Cidades e regiões</h2>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
            {cidades.map(([cidade, count]) => (
              <Link
                key={cidade}
                to={`/imoveis?cidade=${encodeURIComponent(cidade)}`}
                className="group flex items-center justify-between rounded-xl border border-border bg-card p-6 hover:border-gold transition"
              >
                <div>
                  <div className="font-display text-2xl">{cidade}</div>
                  <div className="text-xs text-muted-foreground">{count} {count === 1 ? "imóvel" : "imóveis"}</div>
                </div>
                <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-gold group-hover:translate-x-1 transition" />
              </Link>
            ))}
          </div>
        </section>
      )}

      <section className="container-page pb-24">
        <div className="rounded-3xl bg-foreground text-background p-12 md:p-20 text-center shadow-elegant">
          <h2 className="font-display text-4xl md:text-5xl">Pronto para encontrar seu imóvel ideal?</h2>
          <p className="mt-4 text-background/70 max-w-xl mx-auto">
            Fale com a Cristiane e receba uma seleção personalizada baseada no seu perfil.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/contato" className="rounded-full bg-background text-foreground px-7 py-3 text-sm font-medium hover:bg-background/90 transition">
              Entrar em contato
            </Link>
            <Link to="/imoveis" className="rounded-full border border-background/30 px-7 py-3 text-sm font-medium hover:border-gold hover:text-gold transition">
              Ver imóveis
            </Link>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
