import { EventForm } from '../components/event-form';

export default function CreateEventPage() {
  return (
    <div className="space-y-8">
       <div>
        <h1 className="text-3xl font-bold font-headline">Create a New Event</h1>
        <p className="text-muted-foreground">Fill out the details below to publish a new volunteer opportunity.</p>
      </div>
      <EventForm />
    </div>
  );
}
