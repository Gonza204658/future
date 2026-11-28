
import Header from "@/components/layout/Header";
import Sidebar from "@/components/layout/Sidebar";
import MovimientosContent from "@/components/movimientos/MovimientosContent";

export default function MovimientosPage() {
  return (
    <main className="min-h-screen bg-[#f8f9fb] text-[#171717]">
      <Header />

      <div className="flex">
        <Sidebar />
        <MovimientosContent />
      </div>
    </main>
  );
}
