import { useNavigate, useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { ArrowLeft } from "lucide-react";
import { toast } from "sonner";
import { AdminGuard } from "@/components/AdminGuard";
import { PropertyForm } from "@/components/PropertyForm";
import { supabase } from "@/integrations/supabase/client";
import type { Property } from "@/lib/properties";

export default function AdminEditar() {
  return <AdminGuard><Edit /></AdminGuard>;
}

function Edit() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [data, setData] = useState<Property | null>(null);
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    supabase.from("properties").select("*").eq("id", id).maybeSingle().then(({ data }) => {
      setData(data as Property | null);
      setLoading(false);
    });
  }, [id]);

  if (loading) return <div>Carregando...</div>;
  if (!data) return <div>Imóvel não encontrado.</div>;

  return (
    <div className="max-w-4xl">
      <Link to="/admin" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"><ArrowLeft className="h-4 w-4" /> Voltar</Link>
      <h1 className="mt-3 font-display text-3xl">Editar imóvel</h1>
      <div className="mt-8">
        <PropertyForm
          initialData={data}
          submitting={saving}
          onSubmit={async (d) => {
            setSaving(true);
            const { error } = await supabase.from("properties").update({ ...d, updated_at: new Date().toISOString() }).eq("id", id!);
            setSaving(false);
            if (error) toast.error(error.message);
            else { toast.success("Imóvel atualizado!"); navigate("/admin"); }
          }}
        />
      </div>
    </div>
  );
}
