
import Header from "@/components/layout/Header";
import Sidebar from "@/components/layout/Sidebar";
import PresupuestoContent from "@/components/presupuesto/PresupuestoContent";

export default function PresupuestoPage() {
  return (
    <main className="min-h-screen bg-[#f8f9fb] text-[#171717]">
      <Header />

      <div className="flex">
        <Sidebar />
        <PresupuestoContent />
      </div>
    </main>
  );
}
