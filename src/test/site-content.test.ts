import { describe, expect, it } from "vitest";
import { DEFAULT_SITE_CONTENT, siteContentSchema } from "@/lib/site-content";

describe("Textos administráveis", () => {
  it("mantém os três textos atuais como valores válidos", () => {
    expect(siteContentSchema.parse(DEFAULT_SITE_CONTENT)).toEqual(DEFAULT_SITE_CONTENT);
  });

  it("remove espaços extras antes de salvar", () => {
    const parsed = siteContentSchema.parse({ ...DEFAULT_SITE_CONTENT, heroTitle: "  Novo título  " });
    expect(parsed.heroTitle).toBe("Novo título");
  });

  it("recusa textos vazios ou acima dos limites", () => {
    expect(siteContentSchema.safeParse({ ...DEFAULT_SITE_CONTENT, heroTitle: "   " }).success).toBe(false);
    expect(siteContentSchema.safeParse({ ...DEFAULT_SITE_CONTENT, megaDescription: "a".repeat(601) }).success).toBe(false);
    expect(siteContentSchema.safeParse({ ...DEFAULT_SITE_CONTENT, productsTagline: "a".repeat(181) }).success).toBe(false);
  });
});
