
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, History, Settings, LogOut } from 'lucide-react';
import { Sidebar, SidebarHeader, SidebarContent, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarFooter } from '@/components/ui/sidebar';
import { Logo } from '../common/Logo';
import { Separator } from '../ui/separator';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Button } from '../ui/button';

const userNavItems = [
  { href: '/home/overview', label: 'Overview', icon: LayoutDashboard },
  { href: '/home/histories', label: 'Order History', icon: History },
  { href: '/home/settings', label: 'Settings', icon: Settings },
];

export function UserSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar>
      <SidebarHeader>
        <Link href="/" aria-label="Home">
            <Logo />
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {userNavItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <Link href={item.href}>
                <SidebarMenuButton 
                  isActive={pathname === item.href} 
                  tooltip={item.label}
                  asChild
                >
                  <div>
                    <item.icon />
                    <span>{item.label}</span>
                  </div>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <Separator />
      <SidebarFooter>
        <div className="flex flex-col gap-2 p-2">
           <div className="flex items-center gap-3">
                <Avatar>
                    <AvatarImage src="https://picsum.photos/seed/user/100/100" />
                    <AvatarFallback>JD</AvatarFallback>
                </Avatar>
                <div className="overflow-hidden">
                    <p className="font-semibold truncate">John Doe</p>
                    <p className="text-xs text-muted-foreground truncate">john.doe@example.com</p>
                </div>
            </div>
            <Link href="/">
                <Button variant="outline" className="w-full">
                    <LogOut className="mr-2 h-4 w-4" />
                    Logout
                </Button>
            </Link>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
