
import { TrendingUp } from "lucide-react";

const financialData = [
  { month: "Jun", income: 2800000, expenses: 1600000 },
  { month: "Jul", income: 3200000, expenses: 1900000 },
  { month: "Ago", income: 2900000, expenses: 1700000 },
  { month: "Sep", income: 3500000, expenses: 2100000 },
  { month: "Oct", income: 3100000, expenses: 1800000 },
  { month: "Nov", income: 3800000, expenses: 2300000 },
];

const formatCurrency = (amount: number) =>
  new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0,
  }).format(amount);

export default function FinancialChart() {
  const maxValue = Math.max(
    ...financialData.map((item) => item.income)
  );

  return (
    <section className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h3 className="text-lg font-bold">
            Análisis financiero
          </h3>
          <p className="text-sm text-gray-500 mt-1">
            Comparación de ingresos y gastos mensuales.
          </p>
        </div>

        <div className="flex items-center gap-4 text-xs">
          <span className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-sm bg-[#f28c28]" />
            Ingresos
          </span>

          <span className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-sm bg-gray-300" />
            Gastos
          </span>
        </div>
      </div>

      <div className="grid grid-cols-6 gap-3 items-end h-56">
        {financialData.map((item) => (
          <div key={item.month} className="flex flex-col items-center h-full">
            <div className="flex-1 w-full flex items-end justify-center gap-1">
              <div
                title={`Ingresos: ${formatCurrency(item.income)}`}
                className="w-1/3 max-w-7 rounded-t-md bg-[#f28c28]"
                style={{
                  height: `${(item.income / maxValue) * 100}%`,
                }}
              />

              <div
                title={`Gastos: ${formatCurrency(item.expenses)}`}
                className="w-1/3 max-w-7 rounded-t-md bg-gray-300"
                style={{
                  height: `${(item.expenses / maxValue) * 100}%`,
                }}
              />
            </div>

            <span className="text-xs text-gray-500 mt-3">
              {item.month}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-6 pt-5 border-t border-gray-100 flex items-center gap-2">
        <TrendingUp size={18} className="text-green-600" />
        <p className="text-sm text-gray-500">
          Visualiza la evolución de tus finanzas durante los últimos meses.
        </p>
      </div>
    </section>
  );
}
