
import { PiggyBank, Plus } from "lucide-react";

export default function AhorroContent() {
  return (
    <section className="flex-1 p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-bold">
            Mis ahorros
          </h2>

          <p className="text-gray-500 mt-2">
            Organiza tus ahorros y trabaja por tus objetivos financieros.
          </p>
        </div>

        <button className="flex items-center gap-2 bg-[#f28c28] text-white px-5 py-3 rounded-xl hover:bg-[#df7818] transition">
          <Plus size={18} />
          Nueva meta
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 min-h-[280px] flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-orange-100 text-[#f28c28] rounded-2xl flex items-center justify-center mx-auto mb-4">
            <PiggyBank size={32} />
          </div>

          <h3 className="text-xl font-bold">
            Tu espacio de ahorro
          </h3>

          <p className="text-gray-500 mt-2">
            Aquí podrás administrar tus metas y aportes de ahorro.
          </p>
        </div>
      </div>
    </section>
  );
}
