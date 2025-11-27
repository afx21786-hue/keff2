import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import About from "@/pages/about";
import Programs from "@/pages/programs";
import Events from "@/pages/events";
import Contact from "@/pages/contact";
import Membership from "@/pages/membership";
import Resources from "@/pages/resources";
import Partners from "@/pages/partners";
import StartupSupport from "@/pages/startup-support";
import Campus from "@/pages/campus";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/about" component={About} />
      <Route path="/programs" component={Programs} />
      <Route path="/startup-support" component={StartupSupport} />
      <Route path="/campus" component={Campus} />
      <Route path="/events" component={Events} />
      <Route path="/membership" component={Membership} />
      <Route path="/resources" component={Resources} />
      <Route path="/partners" component={Partners} />
      <Route path="/contact" component={Contact} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
