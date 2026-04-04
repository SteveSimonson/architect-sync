import Sidebar from "@/components/layout/Sidebar";
import TopBar from "@/components/layout/TopBar";
import MobileNav from "@/components/layout/MobileNav";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Sidebar />
      <main className="md:ml-64 min-h-screen pb-20 md:pb-0">
        <TopBar />
        {children}
      </main>
      <MobileNav />
    </>
  );
}
