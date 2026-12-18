import { Link, useLocation } from "react-router-dom";
import { navItems } from "@/data/navigation";
import { cn } from "@/lib/utils";

interface NavbarProps {
  onNavigate?: () => void;
  vertical?: boolean;
}

export function Navbar({ onNavigate, vertical = false }: NavbarProps) {
  const { pathname } = useLocation();

  return (
    <nav
      aria-label="Main navigation"
      className={cn(
        "flex",
        vertical ? "flex-col gap-3" : "items-center gap-6"
      )}
    >
      {navItems.map((item) => {
        const isActive = pathname === item.url;
        return (
          <Link
            key={item.url}
            to={item.url}
            onClick={onNavigate}
            className={cn(
              "text-sm font-medium transition-colors",
              vertical
                ? isActive
                  ? "text-primary font-semibold"
                  : "text-foreground hover:text-primary"
                : isActive
                  ? "text-emerald-300 font-semibold"
                  : "text-primary-foreground/90 hover:text-primary-foreground"
            )}
          >
            {item.title}
          </Link>
        );
      })}
    </nav>
  );
}
