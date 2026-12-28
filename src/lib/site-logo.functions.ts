import { createServerFn } from "@tanstack/react-start";
import { readPublicSiteSettings } from "./site-logo.server";

export const getSiteSettings = createServerFn({ method: "GET" }).handler(async () => readPublicSiteSettings());
