import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Layout/Header";
import Footer from "./components/Layout/Footer";
import WalkingBird from "./components/Animation/WalkingBird";
import AIRoosterBot from "./components/Chat/AIRoosterBot";
import { CartProvider } from "./hooks/useCart";
import Home from "./pages/Home";
import Products from "./pages/Products";
import Services from "./pages/Services";
import Videos from "./pages/Videos";
import Articles from "./pages/Articles";
import Contact from "./pages/Contact";
import Cart from "./pages/Cart";
import Marketplace from "./pages/Marketplace";
import AboutUs from "./pages/AboutUs";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <CartProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Header />
          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/products" element={<Products />} />
              <Route path="/services" element={<Services />} />
              <Route path="/videos" element={<Videos />} />
              <Route path="/articles" element={<Articles />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/AboutUs" element={<AboutUs />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/marketplace" element={<Marketplace />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <Footer />
          <WalkingBird />
          <AIRoosterBot />
        </BrowserRouter>
      </TooltipProvider>
    </CartProvider>
  </QueryClientProvider>
);

export default App;