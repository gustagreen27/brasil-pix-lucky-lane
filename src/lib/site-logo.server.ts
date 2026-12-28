import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";
import { DEFAULT_SITE_CONTENT, siteContentSchema } from "./site-content";

export async function readPublicSiteSettings() {
  const fallback = { logo: null, content: DEFAULT_SITE_CONTENT };
  const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
  const url = process.env["SUPABASE_URL"];
  if (!key || !url) return fallback;

  const client = createClient<Database>(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: { fetch: (input, init) => {
      const headers = new Headers(init?.headers);
      if (key.startsWith("sb_") && headers.get("Authorization") === `Bearer ${key}`) headers.delete("Authorization");
      headers.set("apikey", key);
      return fetch(input, { ...init, headers });
    } },
  });
  const { data, error } = await client
    .from("site_settings")
    .select("logo_url,logo_path,hero_title,mega_description,products_tagline")
    .eq("id", 1)
    .single();
  if (error || !data) return fallback;

  const parsedContent = siteContentSchema.safeParse({
    heroTitle: data.hero_title,
    megaDescription: data.mega_description,
    productsTagline: data.products_tagline,
  });
  let logo = data.logo_url;

  if (!logo && data.logo_path) {
    // The bucket is private and has no visitor read rule: only the file chosen as the logo is signed here.
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const signed = await supabaseAdmin.storage.from("site-logos").createSignedUrl(data.logo_path, 3600);
    if (!signed.error) {
      const browserUrl = import.meta.env["VITE_SUPABASE_URL"];
      logo = browserUrl ? signed.data.signedUrl.replace(url, browserUrl) : signed.data.signedUrl;
    }
  }

  return { logo, content: parsedContent.success ? parsedContent.data : DEFAULT_SITE_CONTENT };
}
