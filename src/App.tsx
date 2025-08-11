import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import Layout from "./components/layout/Layout";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import CoursePage from "./pages/courses/CoursePage";
import Admission from "./pages/Admission";
import Contact from "./pages/Contact";
import About from "./pages/About";
import Terms from "./pages/policies/Terms";
import Privacy from "./pages/policies/Privacy";
import Cancellation from "./pages/policies/Cancellation";
import Refund from "./pages/policies/Refund";

const queryClient = new QueryClient();

const App = () => (
  <BrowserRouter>
    <QueryClientProvider client={queryClient}>
      <HelmetProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <Routes>
            <Route element={<Layout />}>
              <Route path="/" element={<Index />} />
              <Route path="/courses/:slug" element={<CoursePage />} />
              <Route path="/admission" element={<Admission />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/about" element={<About />} />
              <Route path="/policies/terms" element={<Terms />} />
              <Route path="/policies/privacy" element={<Privacy />} />
              <Route path="/policies/cancellation" element={<Cancellation />} />
              <Route path="/policies/refund" element={<Refund />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </TooltipProvider>
      </HelmetProvider>
    </QueryClientProvider>
  </BrowserRouter>
);

export default App;
