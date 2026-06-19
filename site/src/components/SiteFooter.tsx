import { useState } from "react";
import { Link } from "react-router-dom";
import { Instagram, Facebook, Mail, Phone, MapPin } from "lucide-react";
import { CRECI } from "@/lib/properties";

export function SiteFooter() {
  const [year] = useState(() => new Date().getFullYear());
  return (
    <footer className="mt-24 border-t border-border bg-foreground text-background">
      <div className="container-page py-16 grid gap-8 md:gap-12 md:grid-cols-5">
        <div className="md:col-span-2">
          <div className="font-display text-3xl">Cristiane Streit</div>
          <div className="mt-1 text-xs uppercase tracking-[0.3em] text-gold">{CRECI}</div>
          <p className="mt-6 max-w-md text-sm text-background/70 leading-relaxed">
            Atendimento personalizado para encontrar o imóvel ideal. Compra, venda e
            locação com a transparência e a sofisticação que você merece.
          </p>
        </div>

        <div className="md:col-span-1">
          <h4 className="text-sm font-medium tracking-widest uppercase text-background/60">Navegar</h4>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link to="/imoveis" className="hover:text-gold transition">Imóveis</Link></li>
            <li><Link to="/comprar" className="hover:text-gold transition">Comprar</Link></li>
            <li><Link to="/alugar" className="hover:text-gold transition">Alugar</Link></li>
            <li><Link to="/sobre" className="hover:text-gold transition">Sobre</Link></li>
            <li><Link to="/contato" className="hover:text-gold transition">Contato</Link></li>
          </ul>
        </div>

        <div className="md:col-span-2 pr-4">
          <h4 className="text-sm font-medium tracking-widest uppercase text-background/60">Contato</h4>
          <ul className="mt-4 space-y-3 text-sm text-background/80">
            <li className="flex items-start gap-2"><Phone className="h-4 w-4 mt-0.5 text-gold shrink-0" /><span>(47) 9 9622-0312</span></li>
            <li className="flex items-start gap-2"><Mail className="h-4 w-4 mt-0.5 text-gold shrink-0" /><span className="break-all">cristianestreitcorretora@gmail.com</span></li>
            <li className="flex items-start gap-2"><MapPin className="h-4 w-4 mt-0.5 text-gold shrink-0" /><span>Santa Catarina</span></li>
          </ul>
          <div className="mt-5 flex gap-3">
            <a href="https://www.instagram.com/cristianestreitcorretora/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="rounded-full border border-background/20 p-2 hover:border-gold hover:text-gold transition"><Instagram className="h-4 w-4" /></a>
            <a href="https://www.facebook.com/p/Corretora-De-Im%C3%B3veis-Cristiane-Streit-CRECI-50316-100087389469212/" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="rounded-full border border-background/20 p-2 hover:border-gold hover:text-gold transition"><Facebook className="h-4 w-4" /></a>
          </div>
        </div>
      </div>
      <div className="border-t border-background/10">
        <div className="container-page py-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-background/50">
          <span>© {year} Cristiane Streit Imóveis. Todos os direitos reservados.</span>
          <span>{CRECI}</span>
        </div>
      </div>
    </footer>
  );
}
