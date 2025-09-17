"use client";

import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Gauge, Cpu, Settings, Wrench, Code, BookOpen } from "lucide-react";
import AppLogo from "@/components/app-logo";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { BetaDisclaimerDialog } from "@/components/beta-disclaimer-dialog";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [showDisclaimer, setShowDisclaimer] = useState(false);

  useEffect(() => {
    const hasAcknowledged = localStorage.getItem("beta-ack");
    if (hasAcknowledged !== "true") {
      setShowDisclaimer(true);
    }
  }, []);

  const handleAcknowledge = () => {
    localStorage.setItem("beta-ack", "true");
    setShowDisclaimer(false);
  };


  const navItems = [
    { href: "/dashboard", icon: <Gauge className="text-icon"/>, label: "Dashboard" },
    { href: "/setup", icon: <Wrench className="text-icon"/>, label: "Automated Setup" },
    { href: "/learning-hub", icon: <BookOpen className="text-icon"/>, label: "Learning Hub" },
    { href: "/developer", icon: <Code className="text-icon"/>, label: "Developer" },
    { href: "/settings", icon: <Settings className="text-icon"/>, label: "Settings" },
  ];

  return (
    <SidebarProvider>
      <Sidebar className="border-r-2 border-sidebar-border shadow-[0_0_15px_hsl(var(--lavender)_/_0.75)]">
        <SidebarHeader>
          <div className="flex items-center gap-3 p-1">
            <AppLogo className="text-primary" />
            <span className="text-xl font-bold font-headline underline text-glow">
              HashForge
            </span>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <div className="m-2 flex flex-1 flex-col rounded-lg border-2 border-primary shadow-[0_0_15px_hsl(var(--lavender)_/_0.75)]">
            <SidebarMenu>
              {navItems.map((item) => (
                <SidebarMenuItem key={item.href}>
                  <SidebarMenuButton
                    asChild
                    isActive={pathname.startsWith(item.href)}
                    tooltip={item.label}
                    className="font-bold underline text-glow"
                  >
                    <Link href={item.href}>
                      {item.icon}
                      <span>{item.label}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </div>
        </SidebarContent>
      </Sidebar>
      <SidebarInset className={cn("border-2 border-lavender m-2 rounded-lg shadow-[0_0_15px_hsl(var(--lavender)_/_0.75)]")}>
         {showDisclaimer && <BetaDisclaimerDialog onAcknowledge={handleAcknowledge} />}
        <header className="flex h-14 items-center justify-between border-b-2 border-sidebar-border px-4 md:justify-end">
          <SidebarTrigger className="md:hidden" />
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
               <Link href="/settings" className="relative px-4 py-2 text-sm font-headline underline text-lavender hover:text-lavender/80 text-glow">
                Solo Miner
              </Link>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56" align="end" forceMount>
              <DropdownMenuLabel className="font-normal">
                <div className="flex flex-col space-y-1">
                  <p className="text-sm font-medium leading-none">Solo Miner</p>
                  <p className="text-xs leading-none text-muted-foreground">
                    miner@example.com
                  </p>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>Profile</DropdownMenuItem>
              <DropdownMenuItem>Billing</DropdownMenuItem>
              <DropdownMenuItem>Settings</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem>Log out</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </header>
        <main className="flex-1 overflow-y-auto p-4 md:p-6">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}
