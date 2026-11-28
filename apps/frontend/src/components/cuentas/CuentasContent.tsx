
import {
  Wallet,
  CreditCard,
  Banknote,
  Plus,
  MoreHorizontal,
} from "lucide-react";

export default function CuentasContent() {
  return (
    <section className="flex-1 p-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h2 className="text-3xl font-bold">
            Mis cuentas
          </h2>

          <p className="text-gray-500 mt-2">
            Administra tus cuentas y controla tu dinero disponible.
          </p>
        </div>

        <button className="flex items-center justify-center gap-2 bg-[#f28c28] text-white px-5 py-3 rounded-xl hover:bg-[#df7818] transition">
          <Plus size={18} />
          Agregar cuenta
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-6">
        <p className="text-sm text-gray-500">
          Saldo total de tus cuentas
        </p>

        <h3 className="text-3xl font-bold mt-2">
          $ 0
        </h3>

        <p className="text-xs text-gray-400 mt-2">
          Suma del dinero disponible en todas tus cuentas.
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-bold">
              Tus cuentas registradas
            </h3>

            <p className="text-sm text-gray-500 mt-1">
              Consulta y administra tus cuentas financieras.
            </p>
          </div>

          <button
            aria-label="Más opciones"
            className="p-2 rounded-lg hover:bg-gray-100 transition"
          >
            <MoreHorizontal size={21} className="text-gray-500" />
          </button>
        </div>

        <div className="min-h-[220px] flex items-center justify-center">
          <div className="text-center">
            <div className="w-16 h-16 bg-orange-100 text-[#f28c28] rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Wallet size={32} />
            </div>

            <h4 className="font-semibold">
              Aún no tienes cuentas registradas
            </h4>

            <p className="text-sm text-gray-500 mt-2">
              Agrega tu primera cuenta para comenzar a organizar tu dinero.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-6">
        <div className="bg-white rounded-2xl border border-gray-100 p-5 flex items-center gap-3">
          <div className="w-11 h-11 bg-orange-50 text-[#f28c28] rounded-xl flex items-center justify-center">
            <Wallet size={21} />
          </div>

          <div>
            <h4 className="font-semibold text-sm">
              Cuentas de ahorro
            </h4>
            <p className="text-xs text-gray-400">
              Administra tu dinero ahorrado.
            </p>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 p-5 flex items-center gap-3">
          <div className="w-11 h-11 bg-orange-50 text-[#f28c28] rounded-xl flex items-center justify-center">
            <CreditCard size={21} />
          </div>

          <div>
            <h4 className="font-semibold text-sm">
              Cuentas corrientes
            </h4>
            <p className="text-xs text-gray-400">
              Controla tus cuentas bancarias.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
