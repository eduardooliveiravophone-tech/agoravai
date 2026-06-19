import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Award, Heart, Sparkles, ShieldCheck } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { CRECI } from "@/lib/properties";

export default function Sobre() {
  useEffect(() => {
    document.title = "Sobre | Cristiane Streit Imóveis";
  }, []);

  return (
    <SiteLayout>
      <section className="container-page py-20 md:py-28">
        <div className="max-w-3xl">
          <span className="text-xs uppercase tracking-[0.3em] text-gold">{CRECI}</span>
          <h1 className="mt-3 font-display text-5xl md:text-6xl">Cristiane Streit</h1>
          <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
            Corretora de imóveis com paixão por conectar pessoas a lugares que contam histórias.
            Atuando no mercado imobiliário com profissionalismo, discrição e um olhar
            atento aos detalhes que fazem a diferença em cada negociação.
          </p>
          <p className="mt-4 text-base text-muted-foreground leading-relaxed">
            Acredito que comprar ou alugar um imóvel é muito mais do que uma transação —
            é uma decisão de vida. Por isso, cada cliente recebe um atendimento exclusivo,
            transparente e dedicado, do primeiro contato à entrega das chaves.
          </p>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: Award, t: "Experiência", d: "Anos de mercado e portfólio sólido." },
            { icon: Heart, t: "Personalizado", d: "Atendimento exclusivo para cada perfil." },
            { icon: ShieldCheck, t: "Credibilidade", d: "Registro CRECI 50316-F ativo." },
            { icon: Sparkles, t: "Sofisticação", d: "Imóveis com curadoria refinada." },
          ].map((it) => (
            <div key={it.t} className="rounded-xl border border-border bg-card p-7 shadow-card">
              <it.icon className="h-6 w-6 text-gold" />
              <h3 className="mt-4 font-display text-xl">{it.t}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{it.d}</p>
            </div>
          ))}
        </div>

        <div className="mt-20 rounded-3xl bg-foreground text-background p-12 md:p-16 text-center">
          <h2 className="font-display text-3xl md:text-4xl">Vamos conversar?</h2>
          <p className="mt-3 text-background/70 max-w-xl mx-auto">
            Conte o que você procura — encontro o imóvel certo para você.
          </p>
          <Link to="/contato" className="mt-7 inline-flex rounded-full bg-background text-foreground px-7 py-3 text-sm font-medium hover:bg-background/90 transition">
            Entrar em contato
          </Link>
        </div>
      </section>
    </SiteLayout>
  );
}
