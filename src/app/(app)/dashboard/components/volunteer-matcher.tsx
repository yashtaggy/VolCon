'use client';

import { useState } from 'react';
import { Wand2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { volunteerEventMatcher } from '@/ai/flows/volunteer-event-matcher';
import type { User, Event } from '@/lib/types';
import { events as allEvents } from '@/lib/data';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Skeleton } from '@/components/ui/skeleton';

interface VolunteerMatcherProps {
  user: User;
}

export default function VolunteerMatcher({ user }: VolunteerMatcherProps) {
  const [matchedEvents, setMatchedEvents] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleMatchEvents = async () => {
    setIsLoading(true);
    setError(null);
    setMatchedEvents(null);

    try {
      const eventDetailsString = allEvents
        .map(e => `ID: ${e.id}, Title: ${e.title}, Category: ${e.category}, Date: ${e.date}, Time: ${e.time}, Location: ${e.location}`)
        .join('; ');
      
      const result = await volunteerEventMatcher({
        volunteerInterests: user.interests?.join(', ') || 'General',
        volunteerAvailability: user.availability?.join(', ') || 'Anytime',
        eventDetails: eventDetailsString,
      });

      setMatchedEvents(result.matchedEvents);
    } catch (e) {
      setError('Could not fetch event recommendations. Please try again later.');
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <Button onClick={handleMatchEvents} disabled={isLoading}>
        <Wand2 className="mr-2 h-4 w-4" />
        {isLoading ? 'Finding Your Perfect Match...' : 'Find Matching Events'}
      </Button>
      
      {isLoading && (
        <div className="space-y-2">
            <Skeleton className="h-6 w-3/4" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
        </div>
      )}

      {error && (
        <Alert variant="destructive">
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {matchedEvents && (
        <Alert>
            <Wand2 className="h-4 w-4" />
            <AlertTitle>Your Top Matches!</AlertTitle>
            <AlertDescription className="whitespace-pre-wrap">
                {matchedEvents}
            </AlertDescription>
        </Alert>
      )}
    </div>
  );
}
