'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { CalendarIcon } from 'lucide-react';
import { Calendar } from '@/components/ui/calendar';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import { events } from '@/lib/data';

interface EventFiltersProps {
  onFilterChange: (filters: { category: string; date: Date | undefined; location: string }) => void;
  onReset: () => void;
}

const categories = [...new Set(events.map(e => e.category))];

export function EventFilters({ onFilterChange, onReset }: EventFiltersProps) {
  const [category, setCategory] = useState<string>('all');
  const [date, setDate] = useState<Date | undefined>(undefined);
  const [location, setLocation] = useState<string>('');

  const handleFilter = () => {
    onFilterChange({ category, date, location });
  };

  const handleReset = () => {
    setCategory('all');
    setDate(undefined);
    setLocation('');
    onReset();
  };

  return (
    <div className="flex flex-col gap-4 rounded-lg border bg-card p-4 sm:flex-row sm:items-end">
      <div className="grid flex-grow gap-4 sm:grid-cols-3">
        <div>
          <label htmlFor="category" className="text-sm font-medium">Category</label>
          <Select value={category} onValueChange={setCategory}>
            <SelectTrigger id="category">
              <SelectValue placeholder="Select category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              {categories.map(cat => <SelectItem key={cat} value={cat.toLowerCase()}>{cat}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
        <div>
           <label htmlFor="date" className="text-sm font-medium">Date</label>
           <Popover>
            <PopoverTrigger asChild>
              <Button
                variant={'outline'}
                className={cn(
                  'w-full justify-start text-left font-normal',
                  !date && 'text-muted-foreground'
                )}
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {date ? format(date, 'PPP') : <span>Pick a date</span>}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0">
              <Calendar
                mode="single"
                selected={date}
                onSelect={setDate}
                initialFocus
              />
            </PopoverContent>
          </Popover>
        </div>
        <div>
          <label htmlFor="location" className="text-sm font-medium">Location</label>
          <Input
            id="location"
            placeholder="Enter a city or zip code"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />
        </div>
      </div>
      <div className="flex gap-2">
        <Button onClick={handleFilter} className="w-full sm:w-auto bg-accent hover:bg-accent/90 text-accent-foreground">Apply Filters</Button>
        <Button onClick={handleReset} variant="outline" className="w-full sm:w-auto">Reset</Button>
      </div>
    </div>
  );
}
