import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export const Route = createFileRoute("/auth")({
  head: () => ({ meta: [
    { title: "Acesso administrativo — Sorte Online" },
    { name: "description", content: "Entre para administrar a logo do Sorte Online." },
    { property: "og:title", content: "Acesso administrativo — Sorte Online" },
    { property: "og:description", content: "Acesso exclusivo para administração da marca." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
    { name: "robots", content: "noindex" },
  ] }),
  component: AuthPage,
});

function AuthPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [signup, setSignup] = useState(false);
  const [message, setMessage] = useState("");
  const mutation = useMutation({
    mutationFn: async () => {
      setMessage("");
      if (signup) {
        const { data, error } = await supabase.auth.signUp({ email, password, options: { emailRedirectTo: window.location.origin + "/auth" } });
        if (error) throw new Error("Não foi possível criar a conta. Verifique os dados e tente novamente.");
        if (!data.session) { setMessage("Confira seu e-mail e confirme a conta antes de entrar."); return; }
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw new Error("Não foi possível entrar. Confira seu e-mail, senha e a confirmação da conta.");
      }
      await navigate({ to: "/admin" });
    },
  });
  return <section className="mx-auto my-12 max-w-md rounded-xl border bg-card p-6 text-card-foreground">
    <h1 className="font-display text-3xl">{signup ? "Criar acesso" : "Acesso administrativo"}</h1>
    <p className="my-4 text-muted-foreground">Somente o e-mail autorizado pode alterar a logo do site.</p>
    <form className="space-y-4" onSubmit={(event) => { event.preventDefault(); mutation.mutate(); }}>
      <label className="block">E-mail<Input type="email" autoComplete="email" required value={email} onChange={(event) => setEmail(event.target.value)} /></label>
      <label className="block">Senha<Input type="password" autoComplete={signup ? "new-password" : "current-password"} minLength={8} required value={password} onChange={(event) => setPassword(event.target.value)} /></label>
      {mutation.error && <p role="alert">{mutation.error.message}</p>}
      {message && <p role="status">{message}</p>}
      <Button type="submit" disabled={mutation.isPending}>{mutation.isPending ? "Aguarde…" : signup ? "Criar conta" : "Entrar"}</Button>
    </form>
    <Button variant="link" className="mt-4" onClick={() => { setSignup(!signup); mutation.reset(); setMessage(""); }}>{signup ? "Já tenho conta" : "Primeiro acesso: criar conta"}</Button>
  </section>;
}
