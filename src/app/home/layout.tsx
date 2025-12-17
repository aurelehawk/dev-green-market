import { UserSidebar } from '@/components/user/UserSidebar';
import { UserNavbar } from '@/components/user/UserNavbar';
import { SidebarProvider } from '@/components/ui/sidebar';

export default function UserLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full">
        <UserSidebar />
        <div className="flex flex-1 flex-col">
          <UserNavbar />
          <main className="flex-1 p-4 sm:p-6">
            {children}
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
