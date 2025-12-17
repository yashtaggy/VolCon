import { StatsCards } from './components/stats-cards';
import { EventsChart } from './components/events-chart';
import { events, users, ngos } from '@/lib/data';

export default function AdminDashboardPage() {
  const totalVolunteers = users.filter(u => u.role === 'volunteer').length;
  const totalNgos = ngos.length;
  const totalEvents = events.length;
  const activeEvents = events.filter(e => e.status === 'active').length;
  const completedEvents = events.filter(e => e.status === 'completed').length;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">Admin Dashboard</h1>
        <p className="text-muted-foreground">Platform overview and key metrics.</p>
      </div>
      <StatsCards 
        totalVolunteers={totalVolunteers}
        totalNgos={totalNgos}
        totalEvents={totalEvents}
        activeEvents={activeEvents}
      />
      <EventsChart active={activeEvents} completed={completedEvents} />
    </div>
  );
}
