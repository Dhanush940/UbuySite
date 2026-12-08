import { BrowserRouter } from "react-router-dom";
import { Provider } from "react-redux";
import { Toaster } from "sonner";
import { store } from "@/store";
import { useGetSellerQuery, useGetUserQuery } from "@/store/api/authApi";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { AppRoutes } from "@/routes/AppRoutes";

function AppShell() {
  useGetUserQuery();
  useGetSellerQuery();

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <AppRoutes />
      </main>
      <Footer />
    </div>
  );
}

export function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <AppShell />
        <Toaster position="bottom-center" richColors />
      </BrowserRouter>
    </Provider>
  );
}

export default App;
