'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu } from 'lucide-react';

import { siteConfig } from '@/lib/config';
import type { MainNavItem } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from '@/components/ui/sheet';
import { Logo } from './logo';

export function MobileNav() {
  const [open, setOpen] = React.useState(false);
  const pathname = usePathname();

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          className="mr-2 px-0 text-base hover:bg-transparent focus-visible:bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 lg:hidden"
        >
          <Menu className="h-6 w-6" />
          <span className="sr-only">Toggle Menu</span>
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="pr-0">
        <Logo />
        <div className="flex flex-col h-full">
          <div className="my-4 h-[calc(100vh-8rem)] pb-10 pl-6">
            <div className="flex flex-col space-y-3">
              {siteConfig.mainNav.map(
                (item) =>
                  item.href && (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={cn(
                        'text-muted-foreground transition-colors hover:text-foreground',
                        pathname === item.href && 'text-foreground'
                      )}
                      onClick={() => setOpen(false)}
                    >
                      {item.title}
                    </Link>
                  )
              )}
            </div>
          </div>
          <div className="flex flex-col space-y-2 p-4 border-t">
             <Button asChild variant="ghost">
              <Link href="/login" onClick={() => setOpen(false)}>Log in</Link>
            </Button>
            <Button asChild className="bg-accent hover:bg-accent/90 text-accent-foreground">
              <Link href="/signup" onClick={() => setOpen(false)}>Sign up</Link>
            </Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
