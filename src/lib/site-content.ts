import { createContext } from "react";
import { z } from "zod";

export const siteContentSchema = z.object({
  heroTitle: z.string().trim().min(1).max(120),
  megaDescription: z.string().trim().min(1).max(600),
  productsTagline: z.string().trim().min(1).max(180),
});

export type SiteContent = z.infer<typeof siteContentSchema>;

export const DEFAULT_SITE_CONTENT: SiteContent = {
  heroTitle: "Loterias Online da Sorte",
  megaDescription: "Chegou a hora de apostar no maior prêmio das Loterias da Sorte! Aposte online na Mega da Virada e concorra ao prêmio estimado de R$ 1 bilhão. A virada dos seus sonhos pode começar aqui.",
  productsTagline: "Sorte Online: sua sorte acompanha você onde estiver.",
};

export const SiteContentContext = createContext<SiteContent>(DEFAULT_SITE_CONTENT);
