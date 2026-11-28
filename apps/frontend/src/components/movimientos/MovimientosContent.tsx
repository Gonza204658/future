
import {
  ArrowDownLeft,
  ArrowUpRight,
  ArrowLeftRight,
  Plus,
  Search,
  Filter,
} from "lucide-react";

export default function MovimientosContent() {
  return (
    <section className="flex-1 p-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h2 className="text-3xl font-bold">
            Mis movimientos
          </h2>

          <p className="text-gray-500 mt-2">
            Consulta y administra tus ingresos y gastos.
          </p>
        </div>

        <button className="flex items-center justify-center gap-2 bg-[#f28c28] text-white px-5 py-3 rounded-xl hover:bg-[#df7818] transition">
          <Plus size={18} />
          Registrar movimiento
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-6">
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <div className="flex items-center gap-2 text-green-600 mb-3">
            <ArrowDownLeft size={20} />
            <span className="text-sm font-medium">Ingresos</span>
          </div>
          <h3 className="text-2xl font-bold">$ 0</h3>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <div className="flex items-center gap-2 text-red-500 mb-3">
            <ArrowUpRight size={20} />
            <span className="text-sm font-medium">Gastos</span>
          </div>
          <h3 className="text-2xl font-bold">$ 0</h3>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <div className="flex items-center gap-2 text-[#f28c28] mb-3">
            <ArrowLeftRight size={20} />
            <span className="text-sm font-medium">Balance</span>
          </div>
          <h3 className="text-2xl font-bold">$ 0</h3>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h3 className="text-lg font-bold">
              Historial de movimientos
            </h3>
            <p className="text-sm text-gray-500 mt-1">
              Todos tus ingresos y gastos registrados.
            </p>
          </div>

          <div className="flex gap-2">
            <button className="flex items-center gap-2 border border-gray-200 rounded-xl px-4 py-2 text-sm hover:bg-gray-50">
              <Filter size={17} />
              Filtrar
            </button>

            <button
              aria-label="Buscar movimientos"
              className="p-2 border border-gray-200 rounded-xl hover:bg-gray-50"
            >
              <Search size={19} />
            </button>
          </div>
        </div>

        <div className="min-h-[220px] flex items-center justify-center">
          <div className="text-center">
            <div className="w-14 h-14 rounded-2xl bg-orange-50 text-[#f28c28] flex items-center justify-center mx-auto mb-4">
              <ArrowLeftRight size={27} />
            </div>

            <h4 className="font-semibold">
              Aún no tienes movimientos
            </h4>

            <p className="text-sm text-gray-500 mt-2">
              Cuando registres ingresos o gastos, aparecerán aquí.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
