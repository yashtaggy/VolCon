'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
  SidebarTrigger,
  useSidebar,
} from '@/components/ui/sidebar';
import { Logo } from '../logo';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Home, Search, Calendar, User, Settings, LogOut, LayoutDashboard, Building, Shield } from 'lucide-react';
import type { User as UserType } from '@/lib/types';
import { users } from '@/lib/data';

interface AppShellProps {
  children: React.ReactNode;
  userRole: 'volunteer' | 'ngo_admin' | 'platform_admin';
}

const volunteerNav = [
  { href: '/dashboard', label: 'Dashboard', icon: Home },
  { href: '/events', label: 'Browse Events', icon: Search },
  { href: '/my-events', label: 'My Events', icon: Calendar },
  { href: '/profile', label: 'Profile', icon: User },
];

const ngoNav = [
    { href: '/ngo/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/ngo/dashboard/events', label: 'Events', icon: Calendar },
    { href: '/ngo/dashboard/volunteers', label: 'Volunteers', icon: User },
    { href: '/ngo/dashboard/profile', label: 'NGO Profile', icon: Building },
]

const adminNav = [
    { href: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/admin/dashboard/users', label: 'Users', icon: User },
    { href: '/admin/dashboard/ngos', label: 'NGOs', icon: Building },
    { href: '/admin/dashboard/settings', label: 'Settings', icon: Settings },
]

const navItems = {
  volunteer: volunteerNav,
  ngo_admin: ngoNav,
  platform_admin: adminNav,
};

// Mock current user
const getCurrentUser = (role: AppShellProps['userRole']): UserType => {
  if (role === 'volunteer') return users.find(u => u.role === 'volunteer')!;
  if (role === 'ngo_admin') return users.find(u => u.role === 'ngo_admin')!;
  return users.find(u => u.role === 'platform_admin')!;
}


export function AppShell({ children, userRole }: AppShellProps) {
  const pathname = usePathname();
  const currentUser = getCurrentUser(userRole);
  const currentNav = navItems[userRole];

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <Logo />
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            {currentNav.map((item) => (
              <SidebarMenuItem key={item.href}>
                <SidebarMenuButton
                  asChild
                  isActive={pathname === item.href}
                  tooltip={{ children: item.label, side:'right' }}
                >
                  <Link href={item.href}>
                    <item.icon />
                    <span>{item.label}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarContent>
        <SidebarFooter>
           <SidebarMenu>
                <SidebarMenuItem>
                    <SidebarMenuButton asChild tooltip={{children: 'Settings', side: 'right'}}>
                        <Link href="#">
                            <Settings />
                            <span>Settings</span>
                        </Link>
                    </SidebarMenuButton>
                </SidebarMenuItem>
            </SidebarMenu>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <header className="flex h-16 items-center justify-between border-b px-6">
          <div className="flex items-center gap-4">
            <SidebarTrigger className="md:hidden" />
            <h1 className="text-lg font-semibold font-headline">
              {currentNav.find(item => item.href === pathname)?.label || 'Dashboard'}
            </h1>
          </div>
          <UserNav user={currentUser} />
        </header>
        <main className="flex-1 p-6 bg-background/80">
            {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}

function UserNav({ user }: { user: UserType }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="relative h-10 w-10 rounded-full">
          <Avatar className="h-9 w-9">
            <AvatarImage src={user.avatarUrl} alt={user.name} />
            <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
          </Avatar>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" align="end" forceMount>
        <DropdownMenuLabel className="font-normal">
          <div className="flex flex-col space-y-1">
            <p className="text-sm font-medium leading-none">{user.name}</p>
            <p className="text-xs leading-none text-muted-foreground">
              {user.email}
            </p>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <User className="mr-2 h-4 w-4" />
          <span>Profile</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <Settings className="mr-2 h-4 w-4" />
          <span>Settings</span>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <Link href="/">
            <LogOut className="mr-2 h-4 w-4" />
            <span>Log out</span>
          </Link>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
