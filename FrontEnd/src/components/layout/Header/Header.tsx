import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ChevronRight,
  Heart,
  Menu,
  Search,
  ShoppingBag,
  ShoppingCart,
  Store,
  UserCircle,
} from "lucide-react";
import { useAppSelector } from "@/store";
import { useGetSellerQuery, useGetUserQuery } from "@/store/api/authApi";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { DesktopCategoryNav } from "../DesktopCategoryNav";
import { MobileNavDrawer } from "../MobileNavDrawer";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { WishlistDrawer } from "@/components/wishlist/WishlistDrawer";

interface HeaderProps {
  onOpenCart?: () => void;
  onOpenWishlist?: () => void;
  cartCount?: number;
  wishlistCount?: number;
}

export function Header({
  onOpenCart,
  onOpenWishlist,
  cartCount,
  wishlistCount,
}: HeaderProps) {
  const { data: userData, isError: isUserError } = useGetUserQuery();
  const { data: sellerData, isError: isSellerError } = useGetSellerQuery();
  const user = isUserError ? null : (userData ?? null);
  const isAuthenticated = Boolean(user);
  const isSeller = !isSellerError && Boolean(sellerData);
  const storeCartCount = useAppSelector(
    (state) => state.cart?.items.length ?? 0,
  );
  const storeWishlistCount = useAppSelector(
    (state) => state.wishlist?.items.length ?? 0,
  );
  const resolvedCartCount = cartCount ?? storeCartCount;
  const resolvedWishlistCount = wishlistCount ?? storeWishlistCount;

  const [searchTerm, setSearchTerm] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const navigate = useNavigate();

  const handleOpenCart = onOpenCart ?? (() => setCartOpen(true));
  const handleOpenWishlist = onOpenWishlist ?? (() => setWishlistOpen(true));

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
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden"
          onClick={() => setMobileMenuOpen(true)}
          aria-label="Open menu"
        >
          <Menu className="h-5 w-5" />
        </Button>

        <Link
          to="/"
          className="flex items-center gap-2 text-xl font-bold tracking-tight text-foreground"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <ShoppingBag className="h-5 w-5" />
          </span>
          <span>UBuy</span>
        </Link>

        <form
          onSubmit={handleSearchSubmit}
          className="hidden max-w-xl flex-1 items-center lg:flex"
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
            onClick={handleOpenWishlist}
            aria-label="Open wishlist"
          >
            <Heart className="h-5 w-5" />
            {resolvedWishlistCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-emerald-500 px-1 text-[10px] font-bold text-white">
                {resolvedWishlistCount}
              </span>
            )}
          </Button>

          <Button
            variant="ghost"
            size="icon"
            className="relative"
            onClick={handleOpenCart}
            aria-label="Open cart"
          >
            <ShoppingCart className="h-5 w-5" />
            {resolvedCartCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-emerald-500 px-1 text-[10px] font-bold text-white">
                {resolvedCartCount}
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

      <DesktopCategoryNav />

      <MobileNavDrawer
        open={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        onSearchSubmit={handleSearchSubmit}
        isSeller={isSeller}
        isAuthenticated={isAuthenticated}
      />

      {!onOpenCart && (
        <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
      )}
      {!onOpenWishlist && (
        <WishlistDrawer
          open={wishlistOpen}
          onClose={() => setWishlistOpen(false)}
        />
      )}
    </header>
  );
}
