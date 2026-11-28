
import {
  Search,
  Bell,
  Info,
  ChevronDown,
} from "lucide-react";

export default function Header() {
  return (
    <header className="h-[90px] bg-white border-b border-gray-100 flex items-center justify-between px-8">

      {/* LOGO */}
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-xl bg-[#f28c28] flex items-center justify-center text-white text-2xl font-bold">
          ∩
        </div>

        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            future.
          </h1>
          <p className="text-xs text-gray-500">
            Finanzas personales
          </p>
        </div>
      </div>

      {/* ACCIONES Y PERFIL */}
      <div className="flex items-center gap-4">

        <button
          aria-label="Buscar"
          className="p-3 rounded-full hover:bg-gray-100 transition"
        >
          <Search size={21} />
        </button>

        <button
          aria-label="Notificaciones"
          className="p-3 rounded-full hover:bg-gray-100 relative transition"
        >
          <Bell size={21} />
          <span className="absolute top-2 right-2 w-2 h-2 bg-orange-500 rounded-full" />
        </button>

        <button
          aria-label="Información"
          className="p-3 rounded-full hover:bg-gray-100 transition"
        >
          <Info size={21} />
        </button>

        <button className="flex items-center gap-3 rounded-full border border-gray-100 px-4 py-2 hover:bg-gray-50 transition">

          <span className="w-9 h-9 rounded-full bg-[#f28c28] text-white flex items-center justify-center font-semibold">
            D
          </span>

          <span className="font-medium text-sm">
            Diego González
          </span>

          <ChevronDown size={16} />

        </button>

      </div>
    </header>
  );
}
