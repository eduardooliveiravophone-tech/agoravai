import { useState } from "react";
import { Upload, X } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { TIPOS, FINALIDADES, type Property } from "@/lib/properties";

type FormState = {
  titulo: string;
  descricao: string;
  preco: string;
  tipo: string;
  finalidade: string;
  cidade: string;
  bairro: string;
  endereco: string;
  quartos: string;
  banheiros: string;
  garagem: string;
  area_m2: string;
  destaque: boolean;
  vendido: boolean;
  imagens: string[];
};

const empty: FormState = {
  titulo: "", descricao: "", preco: "", tipo: "casa", finalidade: "venda",
  cidade: "", bairro: "", endereco: "",
  quartos: "", banheiros: "", garagem: "", area_m2: "",
  destaque: false, vendido: false, imagens: [],
};

const toNum = (v: string) => {
  if (!v) return 0;
  const cleaned = String(v).replace(/[^\d,.-]/g, "");
  const hasComma = cleaned.includes(",");
  // pt-BR: ponto = separador de milhar, vírgula = decimal.
  // Sempre remove pontos; se houver vírgula, ela vira o ponto decimal.
  const normalized = hasComma
    ? cleaned.replace(/\./g, "").replace(",", ".")
    : cleaned.replace(/\./g, "");
  const n = parseFloat(normalized);
  return isNaN(n) ? 0 : n;
};

const formatPriceInput = (v: string) => {
  const digits = v.replace(/\D/g, "");
  if (!digits) return "";
  const padded = digits.padStart(3, "0");
  const intPart = padded.slice(0, -2).replace(/^0+(?=\d)/, "");
  const decPart = padded.slice(-2);
  return `${new Intl.NumberFormat("pt-BR").format(parseInt(intPart, 10))},${decPart}`;
};

export function PropertyForm({
  initialData, onSubmit, submitting,
}: { initialData?: Property; onSubmit: (d: Omit<Property, "id" | "created_at" | "updated_at">) => Promise<void>; submitting?: boolean }) {
  const [f, setF] = useState<FormState>(initialData ? {
    titulo: initialData.titulo ?? "",
    descricao: initialData.descricao ?? "",
    preco: initialData.preco ? formatPriceInput(String(Math.round(initialData.preco * 100))) : "",
    tipo: initialData.tipo ?? "casa",
    finalidade: initialData.finalidade ?? "venda",
    cidade: initialData.cidade ?? "",
    bairro: initialData.bairro ?? "",
    endereco: initialData.endereco ?? "",
    quartos: initialData.quartos ? String(initialData.quartos) : "",
    banheiros: initialData.banheiros ? String(initialData.banheiros) : "",
    garagem: initialData.garagem ? String(initialData.garagem) : "",
    area_m2: initialData.area_m2 ? String(initialData.area_m2) : "",
    destaque: !!initialData.destaque,
    vendido: !!initialData.vendido,
    imagens: initialData.imagens ?? [],
  } : empty);
  const [uploading, setUploading] = useState(false);

  const set = <K extends keyof FormState>(k: K, v: FormState[K]) => setF((p) => ({ ...p, [k]: v }));

  const upload = async (files: FileList | null) => {
    if (!files?.length) return;
    setUploading(true);
    const urls: string[] = [];
    try {
      for (const file of Array.from(files)) {
        const ext = (file.name.split(".").pop() || "jpg").toLowerCase();
        const name = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
        const { error } = await supabase.storage
          .from("property-images")
          .upload(name, file, { upsert: false, contentType: file.type || undefined });
        if (error) {
          console.error("Erro de upload:", error);
          throw error;
        }
        const { data } = supabase.storage.from("property-images").getPublicUrl(name);
        urls.push(data.publicUrl);
      }
      setF((p) => ({ ...p, imagens: [...p.imagens, ...urls] }));
      toast.success(`${urls.length} imagem(ns) enviada(s) com sucesso`);
    } catch (e: any) {
      toast.error(`Falha ao enviar imagem: ${e?.message ?? "erro desconhecido"}`);
    } finally {
      setUploading(false);
    }
  };

  const removeImg = (i: number) => set("imagens", f.imagens.filter((_, idx) => idx !== i));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSubmit({
      titulo: f.titulo,
      descricao: f.descricao,
      preco: toNum(f.preco),
      tipo: f.tipo,
      finalidade: f.finalidade,
      cidade: f.cidade,
      bairro: f.bairro,
      endereco: f.endereco,
      quartos: Math.round(toNum(f.quartos)),
      banheiros: Math.round(toNum(f.banheiros)),
      garagem: Math.round(toNum(f.garagem)),
      area_m2: toNum(f.area_m2),
      destaque: f.destaque,
      vendido: f.vendido,
      imagens: f.imagens,
    });
  };

  const inp = "h-11 w-full rounded-md border border-border bg-background px-3 text-sm outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 text-[#040a16]";
  const label = "text-xs uppercase tracking-wider text-muted-foreground";

  return (
    <form onSubmit={submit} className="space-y-8">
      <section className="rounded-xl border border-border bg-card p-6 space-y-4">
        <h2 className="font-display text-xl">Informações principais</h2>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="md:col-span-2">
            <label className={label}>Título</label>
            <input className={inp} value={f.titulo} onChange={(e) => set("titulo", e.target.value)} />
          </div>
          <div>
            <label className={label}>Tipo</label>
            <select className={inp} value={f.tipo} onChange={(e) => set("tipo", e.target.value)}>
              {TIPOS.map(t => <option key={t.value} value={t.value}>{t.label}</option>)}
            </select>
          </div>
          <div>
            <label className={label}>Finalidade</label>
            <select className={inp} value={f.finalidade} onChange={(e) => set("finalidade", e.target.value)}>
              {FINALIDADES.map(t => <option key={t.value} value={t.value}>{t.label}</option>)}
            </select>
          </div>
          <div>
            <label className={label}>Preço</label>
            <input className={inp} value={f.preco} onChange={(e) => set("preco", formatPriceInput(e.target.value))} placeholder="Ex: 450.000" inputMode="numeric" />
            <p className="mt-1 text-xs text-muted-foreground">Em reais. A pontuação é adicionada automaticamente.</p>
          </div>
          <div>
            <label className={label}>Área (m²)</label>
            <input className={inp} value={f.area_m2} onChange={(e) => set("area_m2", e.target.value)} placeholder="Ex: 120" />
          </div>
          <div className="md:col-span-2">
            <label className={label}>Descrição</label>
            <textarea className={`${inp} min-h-32 py-3`} value={f.descricao} onChange={(e) => set("descricao", e.target.value)} />
          </div>
        </div>
      </section>

      <section className="rounded-xl border border-border bg-card p-6 space-y-4">
        <h2 className="font-display text-xl">Localização</h2>
        <div className="grid gap-4 md:grid-cols-2">
          <div><label className={label}>Cidade</label><input className={inp} value={f.cidade} onChange={(e) => set("cidade", e.target.value)} /></div>
          <div><label className={label}>Bairro</label><input className={inp} value={f.bairro} onChange={(e) => set("bairro", e.target.value)} /></div>
          <div className="md:col-span-2"><label className={label}>Endereço</label><input className={inp} value={f.endereco} onChange={(e) => set("endereco", e.target.value)} /></div>
        </div>
      </section>

      <section className="rounded-xl border border-border bg-card p-6 space-y-4">
        <h2 className="font-display text-xl">Características</h2>
        <div className="grid gap-4 grid-cols-3">
          <div><label className={label}>Quartos</label><input className={inp} value={f.quartos} onChange={(e) => set("quartos", e.target.value)} /></div>
          <div><label className={label}>Banheiros</label><input className={inp} value={f.banheiros} onChange={(e) => set("banheiros", e.target.value)} /></div>
          <div><label className={label}>Garagem</label><input className={inp} value={f.garagem} onChange={(e) => set("garagem", e.target.value)} /></div>
        </div>
        <div className="flex gap-6 pt-2">
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={f.destaque} onChange={(e) => set("destaque", e.target.checked)} /> Marcar como destaque
          </label>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={f.vendido} onChange={(e) => set("vendido", e.target.checked)} /> Vendido/Alugado
          </label>
        </div>
      </section>

      <section className="rounded-xl border border-border bg-card p-6 space-y-4">
        <h2 className="font-display text-xl">Imagens do imóvel</h2>
        <label className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-border p-8 cursor-pointer hover:border-gold transition">
          <Upload className="h-6 w-6 text-muted-foreground" />
          <span className="mt-2 text-sm text-muted-foreground">
            {uploading ? "Enviando imagens..." : "Clique aqui para selecionar fotos (você pode escolher várias)"}
          </span>
          <input
            type="file"
            accept="image/*"
            multiple
            className="hidden"
            onChange={(e) => { upload(e.target.files); e.target.value = ""; }}
            disabled={uploading}
          />
        </label>
        {f.imagens.length > 0 && (
          <div className="grid grid-cols-3 md:grid-cols-5 gap-3">
            {f.imagens.map((src, i) => (
              <div key={i} className="relative aspect-square rounded-md overflow-hidden group border border-border">
                <img src={src} alt="" className="h-full w-full object-cover" />
                <button type="button" onClick={() => removeImg(i)} className="absolute top-1 right-1 rounded-full bg-destructive text-destructive-foreground p-1 opacity-0 group-hover:opacity-100 transition" aria-label="Remover imagem">
                  <X className="h-3 w-3" />
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      <div className="flex justify-end gap-3">
        <button disabled={submitting} type="submit" className="rounded-md bg-primary px-8 py-3 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition disabled:opacity-50">
          {submitting ? "Salvando..." : "Salvar imóvel"}
        </button>
      </div>
    </form>
  );
}
