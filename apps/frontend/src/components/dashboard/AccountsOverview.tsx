
import {
  Wallet,
  CreditCard,
  Banknote,
  Plus,
  MoreHorizontal,
} from "lucide-react";

const accounts = [
  {
    id: 1,
    name: "Cuenta principal",
    bank: "Cuenta de ahorros",
    balance: 2500000,
    icon: Wallet,
  },
  {
    id: 2,
    name: "Efectivo",
    bank: "Dinero en efectivo",
    balance: 350000,
    icon: Banknote,
  },
  {
    id: 3,
    name: "Cuenta secundaria",
    bank: "Cuenta corriente",
    balance: 1200000,
    icon: CreditCard,
  },
];

const formatCurrency = (amount: number) =>
  new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0,
  }).format(amount);

export default function AccountsOverview() {
  const totalBalance = accounts.reduce(
    (total, account) => total + account.balance,
    0
  );

  return (
    <section className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-bold">Mis cuentas</h3>
          <p className="text-sm text-gray-500 mt-1">
            Consulta el dinero que tienes disponible.
          </p>
        </div>

        <button
          aria-label="Más opciones"
          className="p-2 rounded-lg hover:bg-gray-100 transition"
        >
          <MoreHorizontal size={21} className="text-gray-500" />
        </button>
      </div>

      <div className="bg-orange-50 rounded-xl p-5 mb-5">
        <p className="text-sm text-gray-500">
          Saldo total en tus cuentas
        </p>

        <h4 className="text-2xl font-bold text-[#f28c28] mt-2">
          {formatCurrency(totalBalance)}
        </h4>
      </div>

      <div className="space-y-4">
        {accounts.map((account) => {
          const Icon = account.icon;

          return (
            <article
              key={account.id}
              className="flex items-center justify-between gap-3"
            >
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-gray-50 text-gray-600 flex items-center justify-center">
                  <Icon size={21} />
                </div>

                <div>
                  <p className="font-semibold text-sm">
                    {account.name}
                  </p>

                  <p className="text-xs text-gray-400 mt-1">
                    {account.bank}
                  </p>
                </div>
              </div>

              <p className="font-semibold text-sm whitespace-nowrap">
                {formatCurrency(account.balance)}
              </p>
            </article>
          );
        })}
      </div>

      <button
        className="w-full mt-6 py-3 rounded-xl border border-dashed border-orange-300 text-[#f28c28] font-medium text-sm flex items-center justify-center gap-2 hover:bg-orange-50 transition"
      >
        <Plus size={18} />
        Agregar cuenta
      </button>
    </section>
  );
}
