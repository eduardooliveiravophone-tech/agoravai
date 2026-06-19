import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import type { Property } from "./properties";

export function useProperties() {
  const [data, setData] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    (async () => {
      const { data, error } = await supabase
        .from("properties")
        .select("*")
        .order("created_at", { ascending: false });
      if (!mounted) return;
      if (error) setError(error.message);
      else setData((data ?? []) as Property[]);
      setLoading(false);
    })();
    return () => { mounted = false; };
  }, []);

  return { data, loading, error };
}

export function useProperty(id: string | undefined) {
  const [data, setData] = useState<Property | null>(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    if (!id) return;
    let mounted = true;
    (async () => {
      const { data } = await supabase.from("properties").select("*").eq("id", id).maybeSingle();
      if (mounted) { setData(data as Property | null); setLoading(false); }
    })();
    return () => { mounted = false; };
  }, [id]);
  return { data, loading };
}
