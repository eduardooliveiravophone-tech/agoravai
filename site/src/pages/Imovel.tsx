import { Link, useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { Bed, Bath, Car, Maximize2, MapPin, MessageCircle, Share2, ChevronLeft, ChevronRight, ArrowLeft } from "lucide-react";
import { toast } from "sonner";
import { SiteLayout } from "@/components/SiteLayout";
import { PropertyCard } from "@/components/PropertyCard";
import { formatBRL, whatsappLink } from "@/lib/properties";
import { useProperty, useProperties } from "@/lib/use-properties";

export default function Imovel() {
  const { id } = useParams<{ id: string }>();
  const { data: p, loading } = useProperty(id);
  const { data: all } = useProperties();
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    if (p?.titulo) document.title = `${p.titulo} | Cristiane Streit`;
  }, [p]);

  if (loading) {
    return <SiteLayout><div className="container-page py-20"><div className="h-96 animate-pulse rounded-2xl bg-muted" /></div></SiteLayout>;
  }
  if (!p) {
    return (
      <SiteLayout>
        <div className="container-page py-20 text-center">
          <h1 className="font-display text-3xl">Imóvel não encontrado</h1>
          <Link to="/imoveis" className="mt-6 inline-flex text-sm text-gold hover:underline">← Voltar aos imóveis</Link>
        </div>
      </SiteLayout>
    );
  }

  const imgs = p.imagens?.length ? p.imagens : [];
  const similar = all.filter((x) => x.id !== p.id && (x.cidade === p.cidade || x.tipo === p.tipo)).slice(0, 3);

  const share = async () => {
    const url = typeof window !== "undefined" ? window.location.href : "";
    if (navigator.share) {
      try { await navigator.share({ title: p.titulo, url }); } catch { /* user cancelled */ }
    } else {
      await navigator.clipboard.writeText(url);
      toast.success("Link copiado!");
    }
  };

  const msg = `Olá Cristiane! Tenho interesse no imóvel "${p.titulo}" (${formatBRL(p.preco)}).`;

  return (
    <SiteLayout>
      <div className="container-page pt-8">
        <Link to="/imoveis" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition">
          <ArrowLeft className="h-4 w-4" /> Voltar
        </Link>
      </div>

      <section className="container-page mt-6">
        <div className="relative aspect-[16/9] overflow-hidden rounded-2xl bg-muted">
          {imgs[idx] ? (
            <img src={imgs[idx]} alt={p.titulo} className="h-full w-full object-cover" />
          ) : (
            <div className="h-full w-full bg-gradient-to-br from-muted to-accent flex items-center justify-center text-muted-foreground">Sem imagens</div>
          )}
          {imgs.length > 1 && (
            <>
              <button onClick={() => setIdx((i) => (i - 1 + imgs.length) % imgs.length)} className="absolute left-4 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full bg-background/90 backdrop-blur shadow-card hover:bg-background transition">
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button onClick={() => setIdx((i) => (i + 1) % imgs.length)} className="absolute right-4 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full bg-background/90 backdrop-blur shadow-card hover:bg-background transition">
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}
          <div className="absolute top-4 left-4 flex gap-2">
            <span className="rounded-full bg-foreground/90 px-3 py-1 text-[10px] uppercase tracking-wider text-background backdrop-blur">{p.finalidade === "aluguel" ? "Aluguel" : "Venda"}</span>
            {p.destaque && <span className="rounded-full bg-gold px-3 py-1 text-[10px] uppercase tracking-wider text-gold-foreground">Destaque</span>}
          </div>
        </div>
        {imgs.length > 1 && (
          <div className="mt-3 grid grid-cols-5 sm:grid-cols-8 gap-2">
            {imgs.map((src, i) => (
              <button key={i} onClick={() => setIdx(i)} className={`aspect-square overflow-hidden rounded-md border-2 transition ${i === idx ? "border-gold" : "border-transparent opacity-70 hover:opacity-100"}`}>
                <img src={src} alt="" loading="lazy" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        )}
      </section>

      <section className="container-page mt-10 grid gap-10 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="h-4 w-4" /> {p.endereco || `${p.bairro}, ${p.cidade}`}
          </div>
          <h1 className="mt-2 font-display text-4xl md:text-5xl">{p.titulo}</h1>
          <div className="mt-6 flex flex-wrap gap-6 border-y border-border py-5">
            <div className="flex items-center gap-2"><Bed className="h-4 w-4 text-gold" /> <span className="text-sm">{p.quartos} quartos</span></div>
            <div className="flex items-center gap-2"><Bath className="h-4 w-4 text-gold" /> <span className="text-sm">{p.banheiros} banheiros</span></div>
            <div className="flex items-center gap-2"><Car className="h-4 w-4 text-gold" /> <span className="text-sm">{p.garagem} vagas</span></div>
            <div className="flex items-center gap-2"><Maximize2 className="h-4 w-4 text-gold" /> <span className="text-sm">{p.area_m2} m²</span></div>
          </div>

          <div className="mt-8">
            <h2 className="font-display text-2xl">Descrição</h2>
            <p className="mt-3 whitespace-pre-line text-muted-foreground leading-relaxed">
              {p.descricao || "Entre em contato para mais informações sobre este imóvel."}
            </p>
          </div>

          <div className="mt-10 grid sm:grid-cols-2 gap-4">
            <Info label="Tipo" value={p.tipo} />
            <Info label="Finalidade" value={p.finalidade === "aluguel" ? "Aluguel" : "Venda"} />
            <Info label="Cidade" value={p.cidade} />
            <Info label="Bairro" value={p.bairro} />
          </div>
        </div>

        <aside className="lg:sticky lg:top-28 self-start rounded-2xl border border-border bg-card p-7 shadow-card h-fit">
          <div className="text-xs uppercase tracking-wider text-muted-foreground">
            {p.finalidade === "aluguel" ? "Aluguel mensal" : "Valor"}
          </div>
          <div className="mt-1 font-display text-4xl">{formatBRL(p.preco)}</div>
          <a href={whatsappLink(msg)} target="_blank" rel="noreferrer" className="mt-6 flex w-full items-center justify-center gap-2 rounded-md bg-whatsapp py-3.5 text-sm font-medium text-white hover:opacity-90 transition">
            <MessageCircle className="h-4 w-4" /> Falar no WhatsApp
          </a>
          <button onClick={share} className="mt-3 flex w-full items-center justify-center gap-2 rounded-md border border-border py-3.5 text-sm font-medium hover:bg-accent transition">
            <Share2 className="h-4 w-4" /> Compartilhar
          </button>
          <Link to="/contato" className="mt-3 block text-center text-sm text-muted-foreground hover:text-foreground transition">
            Outras formas de contato
          </Link>
        </aside>
      </section>

      {similar.length > 0 && (
        <section className="container-page mt-20">
          <h2 className="font-display text-3xl md:text-4xl">Imóveis semelhantes</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {similar.map((s) => <PropertyCard key={s.id} p={s} />)}
          </div>
        </section>
      )}
    </SiteLayout>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-border bg-background p-4">
      <div className="text-[10px] uppercase tracking-widest text-muted-foreground">{label}</div>
      <div className="mt-1 capitalize">{value || "—"}</div>
    </div>
  );
}
