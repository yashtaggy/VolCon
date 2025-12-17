'use client';

import { useState } from 'react';
import { EventCard } from './components/event-card';
import { EventFilters } from './components/event-filters';
import { events } from '@/lib/data';
import type { Event } from '@/lib/types';

export default function EventsPage() {
  const [filteredEvents, setFilteredEvents] = useState<Event[]>(events.filter(e => e.status === 'active'));

  const handleFilterChange = (filters: { category: string; date: Date | undefined; location: string }) => {
    let updatedEvents = events.filter(e => e.status === 'active');

    if (filters.category && filters.category !== 'all') {
      updatedEvents = updatedEvents.filter(event => event.category.toLowerCase() === filters.category.toLowerCase());
    }

    if (filters.date) {
        const filterDate = new Date(filters.date).setHours(0,0,0,0);
        updatedEvents = updatedEvents.filter(event => {
            const eventDate = new Date(event.date).setHours(0,0,0,0);
            return eventDate === filterDate;
        });
    }

    if (filters.location) {
      updatedEvents = updatedEvents.filter(event =>
        event.location.toLowerCase().includes(filters.location.toLowerCase())
      );
    }

    setFilteredEvents(updatedEvents);
  };
  
  const resetFilters = () => {
    setFilteredEvents(events.filter(e => e.status === 'active'));
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">Browse Events</h1>
        <p className="text-muted-foreground">Find the perfect opportunity to make your contribution.</p>
      </div>
      
      <EventFilters onFilterChange={handleFilterChange} onReset={resetFilters} />
      
      {filteredEvents.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredEvents.map(event => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
            <h3 className="text-xl font-semibold">No Events Found</h3>
            <p className="text-muted-foreground mt-2">Try adjusting your filters or check back later.</p>
        </div>
      )}
    </div>
  );
}
