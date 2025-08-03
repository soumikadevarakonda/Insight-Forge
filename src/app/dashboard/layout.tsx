"use client";

import { usePathname } from "next/navigation";
import { SidebarProvider, Sidebar, SidebarHeader, SidebarContent, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarTrigger, SidebarInset } from "@/components/ui/sidebar";
import { Bot, LayoutDashboard, LineChart, Wrench, Settings, HardHat } from "lucide-react";
import DashboardHeader from "@/components/dashboard-header";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <SidebarProvider>
      <div className="flex min-h-screen">
        <Sidebar collapsible="icon">
          <SidebarHeader className="p-4">
            <div className="flex items-center gap-2.5">
              <div className="bg-primary/20 p-2 rounded-lg">
                <HardHat className="w-7 h-7 text-accent" />
              </div>
              <h1 className="text-xl font-headline font-bold text-white group-data-[collapsible=icon]:hidden">Insight Forge</h1>
            </div>
          </SidebarHeader>
          <SidebarContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton href="/dashboard" isActive={pathname === '/dashboard'} tooltip={{ children: "Dashboard" }}>
                  <LayoutDashboard />
                  <span className="group-data-[collapsible=icon]:hidden">Dashboard</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton href="/dashboard/robots" isActive={pathname.startsWith('/dashboard/robots')} tooltip={{ children: "Robots" }}>
                  <Bot />
                  <span className="group-data-[collapsible=icon]:hidden">Robots</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton href="/dashboard/analytics" isActive={pathname.startsWith('/dashboard/analytics')} tooltip={{ children: "Analytics" }}>
                  <LineChart />
                  <span className="group-data-[collapsible=icon]:hidden">Analytics</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton href="/dashboard/maintenance" isActive={pathname.startsWith('/dashboard/maintenance')} tooltip={{ children: "Maintenance" }}>
                  <Wrench />
                  <span className="group-data-[collapsible=icon]:hidden">Maintenance</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton href="/dashboard/settings" isActive={pathname.startsWith('/dashboard/settings')} tooltip={{ children: "Settings" }}>
                  <Settings />
                  <span className="group-data-[collapsible=icon]:hidden">Settings</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarContent>
        </Sidebar>
        <SidebarInset className="bg-background flex flex-col">
          <DashboardHeader />
          <main className="flex-1 overflow-y-auto p-4 md:p-6">
            {children}
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
