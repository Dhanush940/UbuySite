import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Provider } from "react-redux";
import { Toaster } from "sonner";
import { ShoppingBag, ArrowRight } from "lucide-react";
import { store } from "@/store";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";

function HomePlaceholder() {
  return (
    <section className="mx-auto flex max-w-7xl flex-col items-center justify-center gap-6 px-4 py-24 text-center sm:px-6 lg:px-8">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
        <ShoppingBag className="h-7 w-7" />
      </div>
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          UBuy Marketplace
        </h1>
        <p className="max-w-md text-muted-foreground">
          Revamped with React 19, TypeScript, Vite, Tailwind CSS, shadcn/ui, and
          Redux Toolkit.
        </p>
      </div>
      <Button asChild>
        <a href="/products">
          Explore Products
          <ArrowRight className="h-4 w-4" />
        </a>
      </Button>
    </section>
  );
}

export function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <div className="flex min-h-screen flex-col">
          <Header />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePlaceholder />} />
            </Routes>
          </main>
          <Footer />
        </div>
        <Toaster position="bottom-center" richColors />
      </BrowserRouter>
    </Provider>
  );
}

export default App;
