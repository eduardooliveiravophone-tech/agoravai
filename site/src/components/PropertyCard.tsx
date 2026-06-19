import { Link } from "react-router-dom";
import { Bed, Bath, Car, Maximize2, MapPin } from "lucide-react";
import { formatBRL, type Property } from "@/lib/properties";

export function PropertyCard({ p }: { p: Property }) {
  const img = p.imagens?.[0];
  return (
    <Link
      to={`/imovel/${p.id}`}
      className="group block overflow-hidden rounded-xl border border-border bg-card shadow-card transition-all hover:-translate-y-1 hover:shadow-elegant"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        {img ? (
          <img src={img} alt={p.titulo} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
        ) : (
          <div className="h-full w-full bg-gradient-to-br from-muted to-accent" />
        )}
        <div className="absolute top-3 left-3 flex gap-2">
          <span className="rounded-full bg-foreground/90 px-3 py-1 text-[10px] font-medium uppercase tracking-wider text-background backdrop-blur">
            {p.finalidade === "aluguel" ? "Aluguel" : "Venda"}
          </span>
          {p.destaque && (
            <span className="rounded-full bg-gold px-3 py-1 text-[10px] font-medium uppercase tracking-wider text-gold-foreground">Destaque</span>
          )}
          {p.vendido && (
            <span className="rounded-full bg-destructive px-3 py-1 text-[10px] font-medium uppercase tracking-wider text-destructive-foreground">
              {p.finalidade === "aluguel" ? "Alugado" : "Vendido"}
            </span>
          )}
        </div>
      </div>
      <div className="p-5">
        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          <MapPin className="h-3 w-3" />
          {p.bairro}{p.bairro && p.cidade ? " · " : ""}{p.cidade}
        </div>
        <h3 className="mt-2 font-display text-xl leading-tight line-clamp-1">{p.titulo}</h3>
        <div className="mt-3 text-2xl font-medium tracking-tight">
          {formatBRL(p.preco)}
          {p.finalidade === "aluguel" && <span className="text-sm font-normal text-muted-foreground">/mês</span>}
        </div>
        <div className="mt-4 flex items-center gap-4 text-xs text-muted-foreground border-t border-border pt-4">
          <span className="flex items-center gap-1"><Bed className="h-3.5 w-3.5" /> {p.quartos}</span>
          <span className="flex items-center gap-1"><Bath className="h-3.5 w-3.5" /> {p.banheiros}</span>
          <span className="flex items-center gap-1"><Car className="h-3.5 w-3.5" /> {p.garagem}</span>
          <span className="flex items-center gap-1 ml-auto"><Maximize2 className="h-3.5 w-3.5" /> {p.area_m2}m²</span>
        </div>
      </div>
    </Link>
  );
}

export function PropertyCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card shadow-card">
      <div className="aspect-[4/3] animate-pulse bg-muted" />
      <div className="p-5 space-y-3">
        <div className="h-3 w-1/3 animate-pulse rounded bg-muted" />
        <div className="h-5 w-2/3 animate-pulse rounded bg-muted" />
        <div className="h-7 w-1/2 animate-pulse rounded bg-muted" />
      </div>
    </div>
  );
}
