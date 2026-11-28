import Header from "@/components/layout/Header";
import Sidebar from "@/components/layout/Sidebar";
import DashboardContent from "@/components/dashboard/DashboardContent";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f8f9fb] text-[#171717]">
      <Header />

      <div className="flex">
        <Sidebar />
        <DashboardContent />
      </div>
    </main>
  );
}