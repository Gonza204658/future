import {
  ArrowDownLeft,
  ArrowUpRight,
  MoreHorizontal,
} from "lucide-react";

const movements = [
  {
    id: 1,
    name: "Salario",
    category: "Trabajo",
    date: "28 nov. 2026",
    amount: 2500000,
    type: "income",
  },
  {
    id: 2,
    name: "Compra de mercado",
    category: "Alimentación",
    date: "27 nov. 2026",
    amount: 180000,
    type: "expense",
  },
  {
    id: 3,
    name: "Transporte",
    category: "Movilidad",
    date: "26 nov. 2026",
    amount: 45000,
    type: "expense",
  },
  {
    id: 4,
    name: "Venta de productos",
    category: "Negocio",
    date: "25 nov. 2026",
    amount: 120000,
    type: "income",
  },
];

const formatCurrency = (amount: number) =>
  new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0,
  }).format(amount);

export default function RecentMovements() {
  return (
    <section className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-bold">Movimientos recientes</h3>
          <p className="text-sm text-gray-500 mt-1">
            Consulta tus últimos ingresos y gastos.
          </p>
        </div>

        <button
          aria-label="Más opciones"
          className="p-2 rounded-lg hover:bg-gray-100 transition"
        >
          <MoreHorizontal size={21} className="text-gray-500" />
        </button>
      </div>

      <div className="space-y-5">
        {movements.map((movement) => {
          const isIncome = movement.type === "income";
          const Icon = isIncome ? ArrowDownLeft : ArrowUpRight;

          return (
            <article
              key={movement.id}
              className="flex items-center justify-between gap-4"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div
                  className={`w-11 h-11 shrink-0 rounded-xl flex items-center justify-center ${
                    isIncome
                      ? "bg-green-50 text-green-600"
                      : "bg-red-50 text-red-500"
                  }`}
                >
                  <Icon size={21} />
                </div>

                <div className="min-w-0">
                  <p className="font-semibold text-sm truncate">
                    {movement.name}
                  </p>
                  <p className="text-xs text-gray-400 mt-1">
                    {movement.category} · {movement.date}
                  </p>
                </div>
              </div>

              <p
                className={`font-semibold text-sm whitespace-nowrap ${
                  isIncome ? "text-green-600" : "text-red-500"
                }`}
              >
                {isIncome ? "+" : "-"}
                {formatCurrency(movement.amount)}
              </p>
            </article>
          );
        })}
      </div>
    </section>
  );
}