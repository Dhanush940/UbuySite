import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ChevronDown,
  ChevronRight,
  Heart,
  Menu,
  Search,
  ShoppingBag,
  ShoppingCart,
  Store,
  UserCircle,
  X,
} from "lucide-react";
import { useAppSelector } from "@/store";
import { categoriesData } from "@/data/categories";
import { Navbar } from "./Navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface HeaderProps {
  onOpenCart?: () => void;
  onOpenWishlist?: () => void;
  cartCount?: number;
  wishlistCount?: number;
}

export function Header({
  onOpenCart,
  onOpenWishlist,
  cartCount = 0,
  wishlistCount = 0,
}: HeaderProps) {
  const { isAuthenticated, user, isSeller } = useAppSelector(
    (state) => state.auth
  );
  const [searchTerm, setSearchTerm] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const query = searchTerm.trim();
    if (query) {
      navigate(`/products?search=${encodeURIComponent(query)}`);
      setMobileMenuOpen(false);
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur-sm">
      {/* Top Bar */}
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Mobile Menu Toggle */}
        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden"
          onClick={() => setMobileMenuOpen(true)}
          aria-label="Open menu"
        >
          <Menu className="h-5 w-5" />
        </Button>

        {/* Brand Logo */}
        <Link
          to="/"
          className="flex items-center gap-2 text-xl font-bold tracking-tight text-foreground"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <ShoppingBag className="h-5 w-5" />
          </span>
          <span>UBuy</span>
        </Link>

        {/* Desktop Search */}
        <form
          onSubmit={handleSearchSubmit}
          className="hidden flex-1 max-w-xl items-center lg:flex"
        >
          <div className="relative w-full">
            <Input
              type="search"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pr-10"
              aria-label="Search products"
            />
            <button
              type="submit"
              aria-label="Submit search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            >
              <Search className="h-4 w-4" />
            </button>
          </div>
        </form>

        {/* Seller CTA + Actions */}
        <div className="flex items-center gap-2">
          <Button
            asChild
            variant="secondary"
            size="sm"
            className="hidden sm:inline-flex"
          >
            <Link to={isSeller ? "/dashboard" : "/shop-create"}>
              <Store className="h-4 w-4" />
              {isSeller ? "Dashboard" : "Become Seller"}
              <ChevronRight className="h-3.5 w-3.5" />
            </Link>
          </Button>

          <Button
            variant="ghost"
            size="icon"
            className="relative"
            onClick={onOpenWishlist}
            aria-label="Open wishlist"
          >
            <Heart className="h-5 w-5" />
            {wishlistCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-emerald-500 px-1 text-[10px] font-bold text-white">
                {wishlistCount}
              </span>
            )}
          </Button>

          <Button
            variant="ghost"
            size="icon"
            className="relative"
            onClick={onOpenCart}
            aria-label="Open cart"
          >
            <ShoppingCart className="h-5 w-5" />
            {cartCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-emerald-500 px-1 text-[10px] font-bold text-white">
                {cartCount}
              </span>
            )}
          </Button>

          {isAuthenticated && user ? (
            <Link to="/profile" aria-label="User profile">
              <Avatar className="h-8 w-8 border">
                <AvatarImage src={user.avatar?.url} alt={user.name} />
                <AvatarFallback>
                  {user.name?.slice(0, 2).toUpperCase() || "U"}
                </AvatarFallback>
              </Avatar>
            </Link>
          ) : (
            <Button asChild variant="ghost" size="icon" aria-label="Sign in">
              <Link to="/login">
                <UserCircle className="h-5 w-5" />
              </Link>
            </Button>
          )}
        </div>
      </div>

      {/* Desktop Secondary Nav */}
      <div className="hidden bg-primary text-primary-foreground lg:block">
        <div className="mx-auto flex h-12 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="secondary"
                size="sm"
                className="h-9 gap-2 rounded-b-none rounded-t-md font-medium"
              >
                <Menu className="h-4 w-4" />
                All Categories
                <ChevronDown className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-60">
              {categoriesData.map((category) => (
                <DropdownMenuItem
                  key={category.id}
                  onClick={() =>
                    navigate(
                      `/products?category=${encodeURIComponent(category.title)}`
                    )
                  }
                >
                  <img
                    src={category.imageUrl}
                    alt=""
                    className="h-5 w-5 rounded object-cover"
                  />
                  <span className="truncate">{category.title}</span>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          <Navbar />

          <div className="text-xs text-primary-foreground/80">
            Free shipping on orders over $100
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/50"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative z-10 flex h-full w-72 flex-col gap-6 bg-background p-5 shadow-xl">
            <div className="flex items-center justify-between">
              <Link
                to="/"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 text-lg font-bold"
              >
                <ShoppingBag className="h-5 w-5 text-primary" />
                UBuy
              </Link>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close menu"
              >
                <X className="h-5 w-5" />
              </Button>
            </div>

            <form onSubmit={handleSearchSubmit}>
              <Input
                type="search"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </form>

            <Navbar vertical onNavigate={() => setMobileMenuOpen(false)} />

            <div className="mt-auto flex flex-col gap-2 border-t pt-4">
              <Button asChild variant="outline" size="sm">
                <Link
                  to={isSeller ? "/dashboard" : "/shop-create"}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <Store className="h-4 w-4" />
                  {isSeller ? "Seller Dashboard" : "Become Seller"}
                </Link>
              </Button>
              {!isAuthenticated && (
                <Button asChild size="sm">
                  <Link to="/login" onClick={() => setMobileMenuOpen(false)}>
                    Sign In
                  </Link>
                </Button>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
