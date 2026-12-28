import { useContext, useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { SiteContentContext, siteContentSchema, type SiteContent } from "@/lib/site-content";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";

export function AdminContentForm() {
  const queryClient = useQueryClient();
  const currentContent = useContext(SiteContentContext);
  const [draft, setDraft] = useState<SiteContent>(currentContent);
  const [message, setMessage] = useState("");
  const save = useMutation({
    mutationFn: async (value: SiteContent) => {
      const { error } = await supabase.from("site_settings").update({
        hero_title: value.heroTitle,
        mega_description: value.megaDescription,
        products_tagline: value.productsTagline,
      }).eq("id", 1).select("id").single();
      if (error) throw new Error("Não foi possível salvar os textos. Confira sua permissão e tente novamente.");
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["site-settings"] });
      setMessage("Textos salvos. As alterações serão exibidas para todos os visitantes.");
    },
  });

  function updateField(field: keyof SiteContent, value: string) {
    setDraft((current) => ({ ...current, [field]: value }));
  }

  return (
    <form className="mt-8 space-y-5 border-t pt-8" onSubmit={(event) => {
      event.preventDefault();
      const parsed = siteContentSchema.safeParse(draft);
      if (!parsed.success) {
        setMessage("Preencha todos os textos e respeite o limite de caracteres de cada campo.");
        return;
      }
      setMessage("");
      save.mutate(parsed.data);
    }}>
      <div>
        <h2 className="font-display text-2xl">Textos do site</h2>
        <p className="mt-2 text-sm text-muted-foreground">Edite as frases principais exibidas para os visitantes.</p>
      </div>
      <label className="block font-semibold">
        Título principal
        <Input className="mt-2" value={draft.heroTitle} maxLength={120} required disabled={save.isPending} onChange={(event) => updateField("heroTitle", event.target.value)} />
        <span className="mt-2 block text-sm font-normal text-muted-foreground">Aparece na tela de entrada e no topo da página de produtos.</span>
      </label>
      <label className="block font-semibold">
        Texto de destaque da Mega da Virada
        <Textarea className="mt-2 min-h-32" value={draft.megaDescription} maxLength={600} required disabled={save.isPending} onChange={(event) => updateField("megaDescription", event.target.value)} />
      </label>
      <label className="block font-semibold">
        Frase da página de produtos
        <Textarea className="mt-2" value={draft.productsTagline} maxLength={180} required disabled={save.isPending} onChange={(event) => updateField("productsTagline", event.target.value)} />
      </label>
      <Button type="submit" disabled={save.isPending}>Salvar textos</Button>
      {save.isPending && <p role="status">Salvando textos…</p>}
      {message && <p role="status">{message}</p>}
      {save.error && <p role="alert">{save.error.message}</p>}
    </form>
  );
}
