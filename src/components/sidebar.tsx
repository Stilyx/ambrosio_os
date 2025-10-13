
'use client';

import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarInset,
} from '@/components/ui/sidebar';
import { Bot, LayoutDashboard, Terminal, Gamepad2, Settings, Activity } from 'lucide-react';
import { Header } from '@/components/header';
import { CameraView } from '@/components/camera-view';
import { Console } from '@/components/console';
import { MotorControls } from '@/components/motor-controls';


export function AppSidebar() {
  return (
    <SidebarProvider>
      <Sidebar collapsible="icon">
        <SidebarHeader>
            <div className="flex items-center justify-center p-2">
                 <Bot className="w-8 h-8 text-primary" />
            </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton href="#" isActive tooltip="Painel">
                <LayoutDashboard />
                <span>Painel</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton href="#" tooltip="Console">
                <Terminal />
                <span>Console</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton href="#" tooltip="Controles">
                <Gamepad2 />
                <span>Controles</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
             <SidebarMenuItem>
              <SidebarMenuButton href="#" tooltip="Performance">
                <Activity />
                <span>Performance</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarContent>
        <SidebarFooter>
            <SidebarMenu>
                <SidebarMenuItem>
                    <SidebarMenuButton href="#" tooltip="Configurações">
                        <Settings />
                        <span>Configurações</span>
                    </SidebarMenuButton>
                </SidebarMenuItem>
            </SidebarMenu>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <div className="flex flex-col h-full">
            <Header />
            <main className="flex-1 flex flex-col gap-4 p-4 min-h-0">
                <div className="flex-1 flex flex-col lg:flex-row gap-4 h-full min-h-0">
                <div className="flex-1 lg:w-1/2 h-full min-h-0">
                    <CameraView />
                </div>
                <div className="flex-1 lg:w-1/2 h-full min-h-0">
                    <Console />
                </div>
                </div>
                <div className="flex-shrink-0">
                <MotorControls />
                </div>
            </main>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
