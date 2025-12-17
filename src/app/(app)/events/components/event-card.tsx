import Image from 'next/image';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import type { Event } from '@/lib/types';
import { ngos } from '@/lib/data';
import { Calendar, MapPin, Users } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

interface EventCardProps {
  event: Event;
}

const categoryImageMap: { [key: string]: string } = {
  community: 'event-community',
  environment: 'event-environment',
  health: 'event-health',
  education: 'event-education',
  animals: 'event-animals',
};

export function EventCard({ event }: EventCardProps) {
  const ngo = ngos.find(n => n.id === event.ngoId);
  const imageId = categoryImageMap[event.category.toLowerCase()] || 'event-community';
  const eventImage = PlaceHolderImages.find(img => img.id === imageId);
  
  const spotsLeft = event.volunteerLimit - event.volunteers.length;

  return (
    <Card className="flex flex-col overflow-hidden transition-shadow hover:shadow-lg">
       <CardHeader className="p-0">
         {eventImage && (
            <div className="relative h-40 w-full">
                <Image
                src={eventImage.imageUrl}
                alt={event.title}
                fill
                className="object-cover"
                data-ai-hint={eventImage.imageHint}
                />
                 <Badge variant="secondary" className="absolute top-2 right-2">{event.category}</Badge>
            </div>
         )}
        <div className="p-4">
             <CardTitle className="text-lg font-headline leading-tight">{event.title}</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="flex-grow p-4 pt-0 text-sm text-muted-foreground space-y-2">
         <div className="flex items-center">
            <Calendar className="mr-2 h-4 w-4" />
            <span>{new Date(event.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })} at {event.time}</span>
        </div>
        <div className="flex items-center">
            <MapPin className="mr-2 h-4 w-4" />
            <span>{event.location}</span>
        </div>
         <div className="flex items-center">
            <Users className="mr-2 h-4 w-4" />
            <span>{spotsLeft} spot{spotsLeft !== 1 ? 's' : ''} left</span>
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">View Details</Button>
      </CardFooter>
    </Card>
  );
}
