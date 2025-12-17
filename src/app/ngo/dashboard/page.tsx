import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { users, events, ngos } from '@/lib/data';
import { Activity, ArrowRight, Calendar, Users } from 'lucide-react';
import Link from 'next/link';

export default function NGODashboardPage() {
  const currentNgoId = 'ngo-2'; // Mock current NGO
  const ngoEvents = events.filter(e => e.ngoId === currentNgoId);
  const activeEventsCount = ngoEvents.filter(e => e.status === 'active').length;
  const totalVolunteers = new Set(ngoEvents.flatMap(e => e.volunteers)).size;
  
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">NGO Dashboard</h1>
        <p className="text-muted-foreground">Manage your events, volunteers, and organization profile.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Active Events</CardTitle>
                <Activity className="h-6 w-6 text-muted-foreground" />
            </CardHeader>
            <CardContent>
                <div className="text-4xl font-bold">{activeEventsCount}</div>
            </CardContent>
        </Card>
        <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Volunteers</CardTitle>
                <Users className="h-6 w-6 text-muted-foreground" />
            </CardHeader>
            <CardContent>
                <div className="text-4xl font-bold">{totalVolunteers}</div>
            </CardContent>
        </Card>
      </div>
      
      <div className="grid gap-8 md:grid-cols-2">
        <Card>
            <CardHeader>
                <CardTitle>Upcoming Events</CardTitle>
                <CardDescription>A quick look at your next scheduled events.</CardDescription>
            </CardHeader>
            <CardContent>
                 {ngoEvents.filter(e => new Date(e.date) >= new Date()).slice(0, 3).map(event => (
                    <div key={event.id} className="flex items-center justify-between mb-4">
                        <div>
                            <p className="font-semibold">{event.title}</p>
                            <p className="text-sm text-muted-foreground">{new Date(event.date).toLocaleDateString()}</p>
                        </div>
                        <Button variant="ghost" size="sm" asChild>
                            <Link href="/ngo/dashboard/events">Manage <ArrowRight className="ml-2 h-4 w-4"/></Link>
                        </Button>
                    </div>
                 ))}
                 <Button className="w-full mt-4" asChild>
                    <Link href="/ngo/dashboard/events">View All Events</Link>
                 </Button>
            </CardContent>
        </Card>
         <Card>
            <CardHeader>
                <CardTitle>Recent Applicants</CardTitle>
                <CardDescription>Volunteers who recently signed up for your events.</CardDescription>
            </CardHeader>
            <CardContent>
                {/* Mock data for recent applicants */}
                {[users[0], users[1]].slice(0,3).map(user => (
                    <div key={user.id} className="flex items-center space-x-4 mb-4">
                        <div className="flex-shrink-0">
                            <img className="h-10 w-10 rounded-full" src={user.avatarUrl} alt={user.name} />
                        </div>
                        <div>
                            <p className="font-semibold">{user.name}</p>
                            <p className="text-sm text-muted-foreground">{user.email}</p>
                        </div>
                    </div>
                ))}
            </CardContent>
        </Card>
      </div>

    </div>
  );
}
