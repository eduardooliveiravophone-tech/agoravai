import { useState, useEffect } from "react";
import { MessageCircle, Mail, Phone, MapPin, Instagram, Facebook } from "lucide-react";
import { toast } from "sonner";
import { z } from "zod";
import { SiteLayout } from "@/components/SiteLayout";
import { whatsappLink } from "@/lib/properties";

const schema = z.object({
  nome: z.string().trim().min(2, "Informe seu nome").max(100),
  email: z.string().trim().email("E-mail inválido").max(255),
  telefone: z.string().trim().min(8, "Telefone inválido").max(20),
  mensagem: z.string().trim().min(5, "Mensagem muito curta").max(1000),
});

export default function Contato() {
  const [form, setForm] = useState({ nome: "", email: "", telefone: "", mensagem: "" });

  useEffect(() => {
    document.title = "Contato | Cristiane Streit Imóveis";
  }, []);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const r = schema.safeParse(form);
    if (!r.success) {
      toast.error(r.error.issues[0].message);
      return;
    }
    const msg = `Olá Cristiane! Sou ${form.nome} (${form.email} / ${form.telefone}). ${form.mensagem}`;
    window.open(whatsappLink(msg), "_blank");
    toast.success("Redirecionando para o WhatsApp...");
  };

  const inp = "h-12 w-full rounded-md border border-border bg-background px-4 text-sm outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/20 text-[#040a16]";

  return (
    <SiteLayout>
      <section className="container-page py-20 md:py-24">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <span className="text-xs uppercase tracking-[0.3em] text-gold">Fale conosco</span>
            <h1 className="mt-2 font-display text-5xl md:text-6xl">Vamos conversar</h1>
            <p className="mt-5 text-muted-foreground max-w-md">
              Estou à disposição para entender o que você procura e apresentar
              as melhores opções do mercado.
            </p>

            <div className="mt-10 space-y-4">
              <a href={whatsappLink()} target="_blank" rel="noreferrer" className="flex items-center gap-4 rounded-xl border border-border bg-card p-5 hover:border-gold transition">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-whatsapp text-white"><MessageCircle className="h-5 w-5" /></div>
                <div>
                  <div className="text-xs text-muted-foreground uppercase tracking-wider">WhatsApp</div>
                  <div className="font-medium">(47) 9 9622-0312</div>
                </div>
              </a>
              <a href="mailto:cristianestreitcorretora@gmail.com" className="flex items-center gap-4 rounded-xl border border-border bg-card p-5 hover:border-gold transition">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-foreground text-background"><Mail className="h-5 w-5" /></div>
                <div>
                  <div className="text-xs text-muted-foreground uppercase tracking-wider">E-mail</div>
                  <div className="font-medium">cristianestreitcorretora@gmail.com</div>
                </div>
              </a>
              <div className="flex items-center gap-4 rounded-xl border border-border bg-card p-5">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-accent"><MapPin className="h-5 w-5" /></div>
                <div>
                  <div className="text-xs text-muted-foreground uppercase tracking-wider">Localização</div>
                  <div className="font-medium">Santa Catarina, Brasil</div>
                </div>
              </div>
              <div className="flex gap-3 pt-2">
                <a href="https://www.instagram.com/cristianestreitcorretora/" target="_blank" rel="noopener noreferrer" className="rounded-full border border-border p-3 hover:border-gold hover:text-gold transition" aria-label="Instagram"><Instagram className="h-4 w-4" /></a>
                <a href="https://www.facebook.com/p/Corretora-De-Im%C3%B3veis-Cristiane-Streit-CRECI-50316-100087389469212/" target="_blank" rel="noopener noreferrer" className="rounded-full border border-border p-3 hover:border-gold hover:text-gold transition" aria-label="Facebook"><Facebook className="h-4 w-4" /></a>
                <a href="tel:+5547996220312" className="rounded-full border border-border p-3 hover:border-gold hover:text-gold transition" aria-label="Telefone"><Phone className="h-4 w-4" /></a>
              </div>
            </div>
          </div>

          <form onSubmit={submit} className="rounded-2xl border border-border bg-card p-8 shadow-card space-y-4">
            <h2 className="font-display text-2xl">Enviar mensagem</h2>
            <input className={inp} placeholder="Seu nome" value={form.nome} onChange={(e) => setForm({ ...form, nome: e.target.value })} />
            <input className={inp} type="email" placeholder="Seu e-mail" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            <input className={inp} placeholder="Telefone / WhatsApp" value={form.telefone} onChange={(e) => setForm({ ...form, telefone: e.target.value })} />
            <textarea className={`${inp} min-h-32 py-3`} placeholder="Como posso ajudar?" value={form.mensagem} onChange={(e) => setForm({ ...form, mensagem: e.target.value })} />
            <button type="submit" className="w-full rounded-md bg-foreground py-3 text-sm font-medium text-background hover:bg-foreground/90 transition">
              Enviar pelo WhatsApp
            </button>
          </form>
        </div>
      </section>
    </SiteLayout>
  );
}
