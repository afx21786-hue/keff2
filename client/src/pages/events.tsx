import Layout from "@/components/layout";
import EventCard from "@/components/event-card";
import { UPCOMING_EVENTS } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { useState } from "react";

const TABS = ["Upcoming", "Past", "Flagship", "Campus"];

export default function Events() {
  const [activeTab, setActiveTab] = useState("Upcoming");

  return (
    <Layout>
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-display font-bold text-primary mb-6">Events</h1>
          <div className="flex flex-wrap justify-center gap-2">
            {TABS.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-2 rounded-full font-medium transition-all ${
                  activeTab === tab 
                    ? "bg-primary text-white shadow-lg" 
                    : "bg-white text-muted-foreground hover:bg-white/50"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-background min-h-screen">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {UPCOMING_EVENTS.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
             {/* Duplicate for demo content filler */}
            {UPCOMING_EVENTS.map((event) => (
              <EventCard key={`dup-${event.id}`} event={{...event, id: event.id + 10, title: event.title + " (Copy)"}} />
            ))}
          </div>
          
          <div className="mt-12 text-center">
            <Button variant="outline" size="lg">Load More Events</Button>
          </div>
        </div>
      </section>
    </Layout>
  );
}
