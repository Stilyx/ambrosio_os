import { AppSidebar } from '@/components/sidebar';

export default function Home() {
  return (
    <div className="flex h-screen bg-background text-foreground">
      <AppSidebar />
      {/* O conteúdo principal da página (Header, CameraView, etc.) será movido para dentro do Sidebar/SidebarInset para o layout funcionar */}
    </div>
  );
}
