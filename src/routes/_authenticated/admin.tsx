import { createFileRoute } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";
import { AdminLogoPanel } from "@/components/AdminLogoPanel";

export const Route = createFileRoute("/_authenticated/admin")({
  beforeLoad: async () => {
    const { data, error } = await supabase.auth.getUser();
    if (error || !data.user) return { isAdmin: false };
    const role = await supabase.rpc("has_role", { _user_id: data.user.id, _role: "admin" });
    return { isAdmin: !role.error && role.data === true };
  },
  head: () => ({ meta: [
    { title: "Aparência e textos — Administração Sorte Online" },
    { name: "description", content: "Defina a logo e os textos principais do Sorte Online." },
    { property: "og:title", content: "Administração — Sorte Online" },
    { property: "og:description", content: "Configuração da logo e dos textos principais do site." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
    { name: "robots", content: "noindex" },
  ] }),
  component: AdminPage,
});

function AdminPage() {
  const { isAdmin } = Route.useRouteContext();
  return <AdminLogoPanel isAdmin={isAdmin} />;
}
