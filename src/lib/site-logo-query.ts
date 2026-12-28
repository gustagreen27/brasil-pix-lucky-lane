import { queryOptions } from "@tanstack/react-query";
import { getSiteSettings } from "./site-logo.functions";

export const siteSettingsOptions = () => queryOptions({
  queryKey: ["site-settings"],
  queryFn: () => getSiteSettings(),
  staleTime: 5 * 60 * 1000,
});
