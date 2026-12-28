import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";
import { logoUrlSchema, validateLogoFile } from "@/lib/site-logo";
import { AdminContentForm } from "./AdminContentForm";
import { Logo } from "./Logo";
import { Button } from "./ui/button";
import { Input } from "./ui/input";

export function AdminLogoPanel({ isAdmin }: { isAdmin: boolean }) {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const [url, setUrl] = useState("");
  const [message, setMessage] = useState("");
  const save = useMutation({
    mutationFn: async (value: { logo_url: string | null; logo_path: string | null }) => {
      const { error } = await supabase.from("site_settings").update(value).eq("id", 1).select("id").single();
      if (error) throw new Error("Não foi possível salvar a logo. Confira sua permissão e tente novamente.");
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["site-settings"] });
      setMessage("Logo salva. A alteração será exibida para todos os visitantes.");
    },
  });
  const upload = useMutation({
    mutationFn: async (file: File) => {
      validateLogoFile(file);
      const extension = file.type === "image/png" ? "png" : file.type === "image/jpeg" ? "jpg" : "webp";
      const path = `${crypto.randomUUID()}.${extension}`;
      const result = await supabase.storage.from("site-logos").upload(path, file, { contentType: file.type, upsert: false });
      if (result.error) throw new Error("Não foi possível enviar a imagem. Tente novamente.");
      await save.mutateAsync({ logo_url: null, logo_path: path });
    },
  });
  const logout = useMutation({ mutationFn: async () => {
    await queryClient.cancelQueries();
    queryClient.clear();
    await supabase.auth.signOut();
    await navigate({ to: "/auth", replace: true });
  } });
  const busy = save.isPending || upload.isPending;
  return <section className="mx-auto my-10 max-w-2xl rounded-xl border bg-card p-6 text-card-foreground">
    <div className="flex items-center justify-between gap-4"><h1 className="font-display text-3xl">Administração do site</h1><Button variant="outline" onClick={() => logout.mutate()}>Sair</Button></div>
    {!isAdmin ? <p role="alert" className="mt-6">Esta conta não tem permissão de administrador. Entre com o e-mail autorizado e confirme sua conta.</p> : <>
      <h2 className="mt-8 font-display text-2xl">Logo do site</h2>
      <p className="my-4 text-muted-foreground">Envie sua própria marca ou informe um link direto de imagem. Ela aparecerá no topo, na entrada e no rodapé.</p>
      <div className="my-6 rounded-lg border bg-background p-6"><p className="mb-4 text-sm text-muted-foreground">Logo atual</p><Logo /></div>
      <div className="space-y-6">
        <label className="block font-semibold">Enviar imagem<Input className="mt-2" type="file" accept="image/png,image/jpeg,image/webp" disabled={busy} onChange={(event) => {
          const file = event.target.files?.[0];
          if (file) { setMessage(""); upload.mutate(file); }
          event.target.value = "";
        }} /><span className="mt-2 block text-sm font-normal text-muted-foreground">PNG, JPG ou WebP, até 2 MB. Prefira fundo transparente.</span></label>
        <form className="space-y-3" onSubmit={(event) => {
          event.preventDefault();
          const parsed = logoUrlSchema.safeParse(url);
          if (!parsed.success) { setMessage("Use um link HTTPS válido e direto para a imagem."); return; }
          setMessage(""); save.mutate({ logo_url: parsed.data, logo_path: null });
        }}>
          <label className="block font-semibold">Link da imagem<Input type="url" value={url} onChange={(event) => setUrl(event.target.value)} placeholder="https://…" required className="mt-2" /></label>
          <p className="text-sm text-muted-foreground">A imagem continua hospedada no endereço informado. Use um link que permita exibição pública.</p>
          <Button type="submit" disabled={busy}>Salvar logo por link</Button>
        </form>
        <Button variant="outline" disabled={busy} onClick={() => { setMessage(""); save.mutate({ logo_url: null, logo_path: null }); }}>Restaurar logo padrão</Button>
        {busy && <p role="status">Salvando logo…</p>}
        {message && <p role="status">{message}</p>}
        {(save.error || upload.error) && <p role="alert">{upload.error?.message ?? save.error?.message}</p>}
      </div>
      <AdminContentForm />
    </>}
    {logout.error && <p role="alert">Não foi possível sair. Tente novamente.</p>}
  </section>;
}
