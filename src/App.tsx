import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index";

// Single page; no router, so the same build works at / and at /portfolio1/.
const App = () => (
  <TooltipProvider>
    <Toaster />
    <Index />
  </TooltipProvider>
);

export default App;
