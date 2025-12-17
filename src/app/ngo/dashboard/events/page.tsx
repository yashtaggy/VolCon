import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';
import Link from 'next/link';
import { EventsDataTable } from './components/events-data-table';
import { events } from '@/lib/data';

export default function NGOEventsPage() {
  // Mock: In a real app, this would be fetched for the logged-in NGO
  const ngoEvents = events.filter(e => e.ngoId === 'ngo-2'); 

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold font-headline">Manage Events</h1>
          <p className="text-muted-foreground">Create, update, and oversee all your volunteer events.</p>
        </div>
        <Button asChild>
          <Link href="/ngo/dashboard/events/create">
            <PlusCircle className="mr-2 h-4 w-4" />
            Create Event
          </Link>
        </Button>
      </div>
      <EventsDataTable data={ngoEvents} />
    </div>
  );
}
