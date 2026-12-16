import { useState } from "react";
import { Link } from "react-router-dom";
import { ShoppingBag } from "lucide-react";
import { toast } from "sonner";
import {
  footerCompanyLinks,
  footerProductLinks,
  footerSupportLinks,
} from "@/data/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function Footer() {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    toast.success("Subscribed to UBuy updates!");
    setEmail("");
  };

  return (
    <footer className="border-t bg-slate-950 text-slate-200">
      {/* Newsletter Banner */}
      <div className="bg-primary text-primary-foreground">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-4 py-8 sm:px-6 md:flex-row md:items-center lg:px-8">
          <h2 className="text-xl font-semibold sm:text-2xl">
            <span className="text-emerald-300">Subscribe</span> for news about
            new events and offers
          </h2>
          <form
            onSubmit={handleSubscribe}
            className="flex w-full max-w-md gap-2"
          >
            <Input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email..."
              className="bg-background text-foreground"
              aria-label="Newsletter email"
            />
            <Button
              type="submit"
              className="bg-emerald-500 text-white hover:bg-emerald-600"
            >
              Subscribe
            </Button>
          </form>
        </div>
      </div>

      {/* Links Grid */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div className="space-y-3">
          <Link to="/" className="flex items-center gap-2 text-lg font-bold text-white">
            <ShoppingBag className="h-5 w-5 text-emerald-400" />
            UBuy
          </Link>
          <p className="text-sm text-slate-400">
            A modern multi-vendor marketplace connecting buyers and independent
            shops.
          </p>
        </div>

        <div>
          <h3 className="mb-3 text-sm font-semibold text-white">Company</h3>
          <ul className="space-y-2 text-sm text-slate-400">
            {footerProductLinks.map((item) => (
              <li key={item.name}>
                {item.link ? (
                  <Link
                    to={item.link}
                    className="transition-colors hover:text-emerald-400"
                  >
                    {item.name}
                  </Link>
                ) : (
                  <span>{item.name}</span>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-3 text-sm font-semibold text-white">Shop</h3>
          <ul className="space-y-2 text-sm text-slate-400">
            {footerCompanyLinks.map((item) => (
              <li key={item.name}>
                {item.link ? (
                  <Link
                    to={item.link}
                    className="transition-colors hover:text-emerald-400"
                  >
                    {item.name}
                  </Link>
                ) : (
                  <span>{item.name}</span>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-3 text-sm font-semibold text-white">Support</h3>
          <ul className="space-y-2 text-sm text-slate-400">
            {footerSupportLinks.map((item) => (
              <li key={item.name}>
                {item.link ? (
                  <Link
                    to={item.link}
                    className="transition-colors hover:text-emerald-400"
                  >
                    {item.name}
                  </Link>
                ) : (
                  <span>{item.name}</span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-800">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-6 text-xs text-slate-400 sm:flex-row sm:px-6 lg:px-8">
          <span>© {new Date().getFullYear()} UBuy. All rights reserved.</span>
          <span>Terms · Privacy Policy</span>
        </div>
      </div>
    </footer>
  );
}
