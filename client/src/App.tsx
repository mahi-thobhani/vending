import { Switch, Route, Link } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Flowchart from "@/pages/Flowchart";
import VVMPrototype from "@/pages/VVMPrototype";
import { Button } from "@/components/ui/button";

function Navigation() {
  return (
    <div className="fixed top-4 right-4 z-50 flex gap-2">
      <Link href="/">
        <Button variant="outline" size="sm" className="bg-background/80 backdrop-blur-sm">Prototype</Button>
      </Link>
      <Link href="/flow">
        <Button variant="outline" size="sm" className="bg-background/80 backdrop-blur-sm">Flow Logic</Button>
      </Link>
    </div>
  );
}

function Router() {
  return (
    <Switch>
      {/* Main Prototype Route */}
      <Route path="/" component={VVMPrototype}/>
      <Route path="/flow" component={Flowchart}/>
      {/* Fallback to 404 */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Navigation />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
