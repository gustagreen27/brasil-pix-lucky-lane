import { z } from "zod";

export const logoUrlSchema = z.string().trim().url().refine((value) => {
  const url = new URL(value);
  return url.protocol === "https:" && !url.username && !url.password;
}, "Use um link HTTPS de imagem, sem credenciais.");

export function validateLogoFile(file: Pick<File, "size" | "type">) {
  if (!["image/png", "image/jpeg", "image/webp"].includes(file.type)) {
    throw new Error("Envie uma imagem PNG, JPG ou WebP.");
  }
  if (file.size === 0 || file.size > 2 * 1024 * 1024) {
    throw new Error("A imagem deve ter até 2 MB e não pode estar vazia.");
  }
}
