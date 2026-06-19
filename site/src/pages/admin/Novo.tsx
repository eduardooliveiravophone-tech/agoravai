import { useNavigate, Link } from "react-router-dom";
import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { toast } from "sonner";
import { AdminGuard } from "@/components/AdminGuard";
import { PropertyForm } from "@/components/PropertyForm";
import { supabase } from "@/integrations/supabase/client";

export default function AdminNovo() {
  return <AdminGuard><Novo /></AdminGuard>;
}

function Novo() {
  const navigate = useNavigate();
  const [saving, setSaving] = useState(false);

  return (
    <div className="max-w-4xl">
      <Link to="/admin" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"><ArrowLeft className="h-4 w-4" /> Voltar</Link>
      <h1 className="mt-3 font-display text-3xl">Novo imóvel</h1>
      <div className="mt-8">
        <PropertyForm
          submitting={saving}
          onSubmit={async (d) => {
            setSaving(true);
            const { error } = await supabase.from("properties").insert(d);
            setSaving(false);
            if (error) toast.error(error.message);
            else { toast.success("Imóvel cadastrado!"); navigate("/admin"); }
          }}
        />
      </div>
    </div>
  );
}
