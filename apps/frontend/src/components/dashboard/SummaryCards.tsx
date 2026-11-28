import {
  Wallet,
  TrendingUp,
  TrendingDown,
  PiggyBank,
} from "lucide-react";

const summaries = [
  {
    title: "Balance total",
    amount: "$ 0",
    description: "Dinero disponible en tus cuentas",
    icon: Wallet,
  },
  {
    title: "Ingresos",
    amount: "$ 0",
    description: "Total de ingresos del mes",
    icon: TrendingUp,
  },
  {
    title: "Gastos",
    amount: "$ 0",
    description: "Total de gastos del mes",
    icon: TrendingDown,
  },
  {
    title: "Ahorros",
    amount: "$ 0",
    description: "Total acumulado en ahorros",
    icon: PiggyBank,
  },
];

export default function SummaryCards() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
      {summaries.map((item) => {
        const Icon = item.icon;

        return (
          <article
            key={item.title}
            className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm"
          >
            <div className="flex items-center justify-between mb-5">
              <p className="text-sm text-gray-500 font-medium">
                {item.title}
              </p>

              <div className="w-11 h-11 rounded-xl bg-orange-50 text-[#f28c28] flex items-center justify-center">
                <Icon size={22} strokeWidth={1.8} />
              </div>
            </div>

            <h3 className="text-2xl font-bold mb-2">
              {item.amount}
            </h3>

            <p className="text-xs text-gray-400">
              {item.description}
            </p>
          </article>
        );
      })}
    </div>
  );
}