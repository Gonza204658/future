
import {
  Wallet,
  Plus,
  ChartNoAxesCombined,
  CalendarDays,
} from "lucide-react";

export default function PresupuestoContent() {
  return (
    <section className="flex-1 p-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h2 className="text-3xl font-bold">
            Mi presupuesto
          </h2>

          <p className="text-gray-500 mt-2">
            Organiza tus gastos y controla tus límites mensuales.
          </p>
        </div>

        <button className="flex items-center justify-center gap-2 bg-[#f28c28] text-white px-5 py-3 rounded-xl hover:bg-[#df7818] transition">
          <Plus size={18} />
          Crear presupuesto
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-6">
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <div className="flex items-center gap-2 text-[#f28c28] mb-3">
            <Wallet size={20} />
            <span className="text-sm font-medium">
              Presupuesto mensual
            </span>
          </div>

          <h3 className="text-2xl font-bold">$ 0</h3>

          <p className="text-xs text-gray-400 mt-2">
            Total asignado para el mes.
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <div className="flex items-center gap-2 text-green-600 mb-3">
            <ChartNoAxesCombined size={20} />
            <span className="text-sm font-medium">
              Dinero disponible
            </span>
          </div>

          <h3 className="text-2xl font-bold">$ 0</h3>

          <p className="text-xs text-gray-400 mt-2">
            Dinero restante de tu presupuesto.
          </p>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-bold">
              Distribución de presupuesto
            </h3>

            <p className="text-sm text-gray-500 mt-1">
              Consulta cómo organizas tu dinero.
            </p>
          </div>

          <CalendarDays size={22} className="text-gray-400" />
        </div>

        <div className="min-h-[220px] flex items-center justify-center">
          <div className="text-center">
            <div className="w-14 h-14 rounded-2xl bg-orange-50 text-[#f28c28] flex items-center justify-center mx-auto mb-4">
              <ChartNoAxesCombined size={27} />
            </div>

            <h4 className="font-semibold">
              Aún no tienes presupuestos
            </h4>

            <p className="text-sm text-gray-500 mt-2">
              Crea tu primer presupuesto para comenzar a organizar tus gastos.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
