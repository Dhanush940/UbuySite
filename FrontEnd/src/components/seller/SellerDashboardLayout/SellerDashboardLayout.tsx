import type { ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Banknote,
  CalendarPlus,
  LayoutDashboard,
  Package,
  PackagePlus,
  RotateCcw,
  Settings,
  ShoppingBag,
  Tag,
  Ticket,
} from "lucide-react";
import { ROUTES } from "@/routes/paths";
import { cn } from "@/lib/utils";
import { Card } from "@/components/ui/card";

const NAV_ITEMS = [
  { label: "Dashboard", to: ROUTES.DASHBOARD, icon: LayoutDashboard },
  { label: "All Orders", to: ROUTES.DASHBOARD_ORDERS, icon: ShoppingBag },
  { label: "All Products", to: ROUTES.DASHBOARD_PRODUCTS, icon: Package },
  {
    label: "Create Product",
    to: ROUTES.DASHBOARD_CREATE_PRODUCT,
    icon: PackagePlus,
  },
  { label: "All Events", to: ROUTES.DASHBOARD_EVENTS, icon: Tag },
  {
    label: "Create Event",
    to: ROUTES.DASHBOARD_CREATE_EVENT,
    icon: CalendarPlus,
  },
  { label: "Withdraw Money", to: ROUTES.DASHBOARD_WITHDRAW, icon: Banknote },
  { label: "Discount Codes", to: ROUTES.DASHBOARD_COUPONS, icon: Ticket },
  { label: "Refunds", to: ROUTES.DASHBOARD_REFUNDS, icon: RotateCcw },
  { label: "Settings", to: ROUTES.SHOP_SETTINGS, icon: Settings },
] as const;

interface SellerDashboardLayoutProps {
  title: string;
  description?: string;
  actions?: ReactNode;
  children: ReactNode;
}

export function SellerDashboardLayout({
  title,
  description,
  actions,
  children,
}: SellerDashboardLayoutProps) {
  const { pathname } = useLocation();

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="grid gap-6 lg:grid-cols-12">
        <aside className="lg:col-span-3">
          <Card className="p-2">
            <nav aria-label="Seller dashboard navigation" className="space-y-1">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.to;
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={cn(
                      "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                      isActive
                        ? "bg-primary text-primary-foreground"
                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                    )}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>
          </Card>
        </aside>

        <section className="space-y-6 lg:col-span-9">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
              {description && (
                <p className="text-sm text-muted-foreground">{description}</p>
              )}
            </div>
            {actions}
          </div>
          {children}
        </section>
      </div>
    </div>
  );
}
