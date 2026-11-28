
import { PiggyBank, Plus, Target } from "lucide-react";

const goals = [
  {
    id: 1,
    name: "Comprar una motocicleta",
    saved: 1800000,
    target: 5000000,
  },
  {
    id: 2,
    name: "Fondo de emergencia",
    saved: 300000,
    target: 1000000,
  },
];

const formatCurrency = (amount: number) =>
  new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0,
  }).format(amount);

export default function SavingsGoals() {
  return (
    <section className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-bold">Metas de ahorro</h3>
          <p className="text-sm text-gray-500 mt-1">
            Avanza hacia tus objetivos financieros.
          </p>
        </div>

        <div className="w-11 h-11 rounded-xl bg-orange-50 text-[#f28c28] flex items-center justify-center">
          <PiggyBank size={22} />
        </div>
      </div>

      <div className="space-y-6">
        {goals.map((goal) => {
          const percentage = Math.min(
            (goal.saved / goal.target) * 100,
            100
          );

          const remaining = Math.max(
            goal.target - goal.saved,
            0
          );

          return (
            <article key={goal.id}>
              <div className="flex items-center justify-between gap-3 mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-orange-50 text-[#f28c28] flex items-center justify-center">
                    <Target size={20} />
                  </div>

                  <div>
                    <h4 className="font-semibold text-sm">
                      {goal.name}
                    </h4>
                    <p className="text-xs text-gray-400 mt-1">
                      {percentage.toFixed(0)}% completado
                    </p>
                  </div>
                </div>
              </div>

              <div className="w-full h-2.5 bg-gray-100 rounded-full overflow-hidden mb-3">
                <div
                  className="h-full bg-[#f28c28] rounded-full"
                  style={{ width: `${percentage}%` }}
                />
              </div>

              <div className="flex justify-between gap-2 text-xs">
                <span className="text-gray-500">
                  Ahorrado: {formatCurrency(goal.saved)}
                </span>

                <span className="font-semibold text-gray-700">
                  Meta: {formatCurrency(goal.target)}
                </span>
              </div>

              <p className="text-xs text-gray-400 mt-2">
                Te faltan {formatCurrency(remaining)}
              </p>
            </article>
          );
        })}
      </div>

      <button
        className="w-full mt-6 py-3 rounded-xl border border-dashed border-orange-300 text-[#f28c28] font-medium text-sm flex items-center justify-center gap-2 hover:bg-orange-50 transition"
      >
        <Plus size={18} />
        Nueva meta de ahorro
      </button>
    </section>
  );
}
