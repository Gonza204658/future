
import Header from "@/components/layout/Header";
import Sidebar from "@/components/layout/Sidebar";
import CuentasContent from "@/components/cuentas/CuentasContent";

export default function CuentasPage() {
  return (
    <main className="min-h-screen bg-[#f8f9fb] text-[#171717]">
      <Header />

      <div className="flex">
        <Sidebar />
        <CuentasContent />
      </div>
    </main>
  );
}
