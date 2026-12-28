import { Link } from "@tanstack/react-router";
import { Menu, ShoppingCart } from "lucide-react";
import { useState } from "react";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Logo } from "@/components/Logo";
import { useCart } from "@/lib/store";
import { GAMES } from "@/lib/games";

const NAV = [
  { to: "/", label: "Início" },
  { to: "/resultados", label: "Resultados" },
  { to: "/conferir", label: "Conferir aposta" },
  { to: "/minhas-apostas", label: "Minhas apostas" },
] as const;

export function SiteHeader() {
  const cart = useCart();
  const [open, setOpen] = useState(false);
  const linkClass =
    "catalog-nav-link";
  return (
    <header className="catalog-header">
      <div className="catalog-topbar">
        <div className="catalog-container catalog-topbar-inner">
          <span className="catalog-topbar-caption">Sua sorte acompanha você.</span>
        <Link to="/" aria-label="Sorte Online — página inicial">
          <Logo />
        </Link>
        </div>
      </div>
      <div className="catalog-container catalog-navigation">
        <nav className="hidden items-center gap-1 md:flex" aria-label="Principal">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={linkClass}
              activeOptions={{ exact: item.to === "/" }}
              activeProps={{ className: "catalog-nav-link catalog-nav-active" }}
            >
              {item.label}
            </Link>
          ))}
          {GAMES.map((game) => (
            <Link key={game.id} to="/jogos/$gameId" params={{ gameId: game.id }} className={linkClass}>
              {game.name}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link
            to="/carrinho"
            className="catalog-cart"
          >
            <ShoppingCart className="size-4" aria-hidden="true" />
            <span>Carrinho</span>
              <span className="font-bold">
                {cart.length}
              </span>
          </Link>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <button
                type="button"
                aria-label="Abrir menu"
                className="catalog-menu-button md:hidden"
              >
                <Menu className="size-5" />
              </button>
            </SheetTrigger>
            <SheetContent side="right" className="w-72 bg-primary text-primary-foreground">
              <SheetTitle className="sr-only">Menu</SheetTitle>
              <nav className="mt-10 flex flex-col gap-1" aria-label="Menu móvel">
                {NAV.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setOpen(false)}
                    className="rounded-xl px-4 py-3 font-display text-lg font-semibold hover:bg-primary-foreground/10"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
