import { siteConfig } from '@/lib/config';
import { cn } from '@/lib/utils';
import { Logo } from '@/components/logo';
import { Twitter, Github, Linkedin } from 'lucide-react';
import Link from 'next/link';

export function SiteFooter({ className }: React.HTMLAttributes<HTMLElement>) {
  return (
    <footer className={cn('bg-secondary', className)}>
      <div className="container mx-auto px-4 py-12 md:flex md:items-center md:justify-between">
        <div className="flex justify-center space-x-6 md:order-2">
          <Link href="#" className="text-muted-foreground hover:text-foreground">
            <span className="sr-only">Twitter</span>
            <Twitter className="h-6 w-6" />
          </Link>
          <Link href="#" className="text-muted-foreground hover:text-foreground">
            <span className="sr-only">GitHub</span>
            <Github className="h-6 w-6" />
          </Link>
          <Link href="#" className="text-muted-foreground hover:text-foreground">
            <span className="sr-only">LinkedIn</span>
            <Linkedin className="h-6 w-6" />
          </Link>
        </div>
        <div className="mt-8 md:order-1 md:mt-0">
          <div className="flex items-center justify-center">
            <Logo />
          </div>
          <p className="text-center text-xs leading-5 text-muted-foreground mt-2">
            &copy; {new Date().getFullYear()} {siteConfig.name}, Inc. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
