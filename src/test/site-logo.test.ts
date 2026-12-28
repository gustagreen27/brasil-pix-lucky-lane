import { describe, expect, it } from "vitest";
import { logoUrlSchema, validateLogoFile } from "@/lib/site-logo";

describe("Logo administrativa", () => {
  it("aceita link HTTPS de imagem", () => expect(logoUrlSchema.parse("https://example.com/logo.png")).toBe("https://example.com/logo.png"));
  it("recusa links inseguros e credenciais", () => {
    for (const url of ["javascript:alert(1)", "http://example.com/logo.png", "https://user:pass@example.com/logo.png"]) expect(logoUrlSchema.safeParse(url).success).toBe(false);
  });
  it("aceita PNG, JPG e WebP até 2 MB", () => {
    for (const type of ["image/png", "image/jpeg", "image/webp"]) expect(() => validateLogoFile({ type, size: 2 * 1024 * 1024 })).not.toThrow();
  });
  it("recusa outros formatos e arquivos vazios ou maiores que 2 MB", () => {
    for (const file of [{ type: "image/svg+xml", size: 100 }, { type: "image/png", size: 0 }, { type: "image/png", size: 2 * 1024 * 1024 + 1 }]) expect(() => validateLogoFile(file)).toThrow();
  });
});
