import { createContext, useState, type ReactNode } from "react";

export const CheckoutIdentityContext = createContext<{ name: string; setName: (name: string) => void }>({ name: "", setName: () => {} });

export function CheckoutIdentityProvider({ children }: { children: ReactNode }) {
  const [name, setName] = useState("");
  return <CheckoutIdentityContext.Provider value={{ name, setName }}>{children}</CheckoutIdentityContext.Provider>;
}