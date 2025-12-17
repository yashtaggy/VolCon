import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { users, events, ngos } from '@/lib/data';
import { ArrowRight, Calendar, MapPin } from 'lucide-react';
import VolunteerMatcher from './components/volunteer-matcher';

export default function DashboardPage() {
  const currentUser = users.find(u => u.role === 'volunteer')!;
  const upcomingEvents = events.filter(e => e.volunteers.includes(currentUser.id) && new Date(e.date) >= new Date());

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">Welcome back, {currentUser.name.split(' ')[0]}!</h1>
        <p className="text-muted-foreground">Here's what's happening. Let's make a difference today.</p>
      </div>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        <div className="lg:col-span-2">
            <Card>
                <CardHeader>
                    <CardTitle>AI-Powered Recommendations</CardTitle>
                    <CardDescription>Discover events perfectly matched to your interests and availability.</CardDescription>
                </CardHeader>
                <CardContent>
                    <VolunteerMatcher user={currentUser} />
                </CardContent>
            </Card>
        </div>
        
        <Card>
          <CardHeader>
            <CardTitle>Your Upcoming Events</CardTitle>
            <CardDescription>You've registered for {upcomingEvents.length} event(s).</CardDescription>
          </CardHeader>
          <CardContent>
            {upcomingEvents.length > 0 ? (
              <ul className="space-y-4">
                {upcomingEvents.map(event => {
                  const ngo = ngos.find(n => n.id === event.ngoId);
                  return (
                    <li key={event.id} className="flex items-start space-x-4">
                       <div className="flex-shrink-0 mt-1 p-2 bg-primary/10 rounded-md">
                        <Calendar className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-semibold">{event.title}</h4>
                        <p className="text-sm text-muted-foreground">{new Date(event.date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
                        <p className="text-sm text-muted-foreground">{ngo?.name}</p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <div className="text-center text-muted-foreground py-8">
                <p>You have no upcoming events.</p>
                <Button asChild variant="link" className="mt-2">
                  <Link href="/events">Browse Events <ArrowRight className="ml-2 h-4 w-4" /></Link>
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

    </div>
  );
}
