
import { Wallet, TrendingUp } from "lucide-react";

const budget = {
  total: 2000000,
  spent: 1250000,
};

const available = budget.total - budget.spent;
const percentage = (budget.spent / budget.total) * 100;

const formatCurrency = (amount: number) =>
  new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0,
  }).format(amount);

export default function BudgetOverview() {
  return (
    <section className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-bold">
            Resumen de presupuesto
          </h3>
          <p className="text-sm text-gray-500 mt-1">
            Control de tu presupuesto mensual
          </p>
        </div>

        <div className="w-11 h-11 rounded-xl bg-orange-50 text-[#f28c28] flex items-center justify-center">
          <Wallet size={22} />
        </div>
      </div>

      <div className="mb-6">
        <p className="text-sm text-gray-500 mb-2">
          Presupuesto total
        </p>
        <h4 className="text-3xl font-bold">
          {formatCurrency(budget.total)}
        </h4>
      </div>

      <div className="mb-3 flex justify-between text-sm">
        <span className="text-gray-500">Gastado</span>
        <span className="font-semibold">
          {percentage.toFixed(0)}%
        </span>
      </div>

      <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden mb-6">
        <div
          className="h-full bg-[#f28c28] rounded-full transition-all"
          style={{ width: `${percentage}%` }}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-gray-50 rounded-xl p-4">
          <p className="text-xs text-gray-500 mb-2">
            Dinero gastado
          </p>
          <p className="font-bold text-red-500">
            {formatCurrency(budget.spent)}
          </p>
        </div>

        <div className="bg-orange-50 rounded-xl p-4">
          <p className="text-xs text-gray-500 mb-2">
            Dinero disponible
          </p>
          <p className="font-bold text-[#f28c28]">
            {formatCurrency(available)}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 mt-5 text-xs text-gray-400">
        <TrendingUp size={15} />
        <span>Seguimiento de tus gastos mensuales</span>
      </div>
    </section>
  );
}
