import { Link } from "react-router-dom";
import { ShoppingBag, Store, X } from "lucide-react";
import { Navbar } from "../Navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface MobileNavDrawerProps {
  open: boolean;
  onClose: () => void;
  searchTerm: string;
  onSearchChange: (value: string) => void;
  onSearchSubmit: (e: React.FormEvent) => void;
  isSeller: boolean;
  isAuthenticated: boolean;
}

export function MobileNavDrawer({
  open,
  onClose,
  searchTerm,
  onSearchChange,
  onSearchSubmit,
  isSeller,
  isAuthenticated,
}: MobileNavDrawerProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex lg:hidden">
      <div className="fixed inset-0 bg-black/50" onClick={onClose} />
      <div className="relative z-10 flex h-full w-72 flex-col gap-6 bg-background p-5 shadow-xl">
        <div className="flex items-center justify-between">
          <Link
            to="/"
            onClick={onClose}
            className="flex items-center gap-2 text-lg font-bold"
          >
            <ShoppingBag className="h-5 w-5 text-primary" />
            UBuy
          </Link>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            aria-label="Close menu"
          >
            <X className="h-5 w-5" />
          </Button>
        </div>

        <form onSubmit={onSearchSubmit}>
          <Input
            type="search"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </form>

        <Navbar vertical onNavigate={onClose} />

        <div className="mt-auto flex flex-col gap-2 border-t pt-4">
          <Button asChild variant="outline" size="sm">
            <Link to={isSeller ? "/dashboard" : "/shop-create"} onClick={onClose}>
              <Store className="h-4 w-4" />
              {isSeller ? "Seller Dashboard" : "Become Seller"}
            </Link>
          </Button>
          {!isAuthenticated && (
            <Button asChild size="sm">
              <Link to="/login" onClick={onClose}>
                Sign In
              </Link>
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
