
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  Home,
  Wallet,
  ArrowLeftRight,
  ChartNoAxesColumnIncreasing,
  PiggyBank,
} from "lucide-react";

const navigation = [
  {
    label: "Inicio",
    icon: Home,
    href: "/",
  },
  {
    label: "Ahorro",
    icon: PiggyBank,
    href: "/ahorro",
  },
  {
    label: "Movimientos",
    icon: ArrowLeftRight,
    href: "/movimientos",
  },
  {
    label: "Presupuesto",
    icon: ChartNoAxesColumnIncreasing,
    href: "/presupuesto",
  },
  {
    label: "Cuentas",
    icon: Wallet,
    href: "/cuentas",
  },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-[100px] min-h-[calc(100vh-90px)] bg-white border-r border-gray-100 flex flex-col items-center py-7 gap-3">
      {navigation.map((item) => {
        const Icon = item.icon;
        const isActive = pathname === item.href;

        return (
          <Link
            key={item.href}
            href={item.href}
            title={item.label}
            aria-label={item.label}
            aria-current={isActive ? "page" : undefined}
            className={`w-14 h-14 rounded-2xl flex items-center justify-center transition ${
              isActive
                ? "bg-orange-100 text-[#f28c28]"
                : "text-gray-700 hover:bg-orange-50 hover:text-[#f28c28]"
            }`}
          >
            <Icon size={23} strokeWidth={1.8} />
          </Link>
        );
      })}
    </aside>
  );
}
