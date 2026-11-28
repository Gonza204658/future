import Header from "@/components/layout/Header";
import Sidebar from "@/components/layout/Sidebar";
import AhorroContent from "@/components/ahorro/AhorroContent";

export default function AhorroPage() {
  return (
    <main className="min-h-screen bg-[#f8f9fb] text-[#171717]">
      <Header />

      <div className="flex">
        <Sidebar />
        <AhorroContent />
      </div>
    </main>
  );
}
