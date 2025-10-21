'use client';
import {
  Sidebar,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarContent,
  SidebarFooter,
} from '@/components/ui/sidebar';
import {
  LayoutDashboard,
  Wrench,
  Bot,
  FileText,
  Car,
  ChevronRight,
  BarChart,
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const AppSidebar = () => {
  const pathname = usePathname();

  const menuItems = [
    {
      href: '/dashboard',
      label: 'Dashboard',
      icon: LayoutDashboard,
    },
    {
      href: '/maintenance',
      label: 'Maintenance',
      icon: Wrench,
    },
    {
      href: '/chatbot',
      label: 'AI Chatbot',
      icon: Bot,
    },
    {
      href: '/documents',
      label: 'Documents',
      icon: FileText,
    },
    {
      href: '/ai-metrics',
      label: 'AI Metrics',
      icon: BarChart,
    },
  ];
  return (
    <Sidebar>
      <SidebarHeader>
        <div className="flex items-center gap-2">
          <Car className="size-8 text-primary" />
          <div className="flex flex-col">
            <h2 className="text-lg font-semibold tracking-tighter font-headline">
              AutoVerseAI
            </h2>
            <p className="text-xs text-muted-foreground">by Volkswagen</p>
          </div>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <Link href={item.href} legacyBehavior passHref>
                <SidebarMenuButton
                  isActive={pathname === item.href}
                  tooltip={{ children: item.label }}
                >
                  <item.icon />
                  <span>{item.label}</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
        <div className="flex items-center justify-between p-2 rounded-lg cursor-pointer hover:bg-sidebar-accent">
            <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center">
                    <Car className="w-5 h-5 text-muted-foreground" />
                </div>
                <div className="flex flex-col">
                    <span className="text-sm font-semibold">My Garage</span>
                    <span className="text-xs text-muted-foreground">2 Vehicles</span>
                </div>
            </div>
            <ChevronRight className="w-4 h-4 text-muted-foreground" />
        </div>
      </SidebarFooter>
    </Sidebar>
  );
};

export default AppSidebar;
