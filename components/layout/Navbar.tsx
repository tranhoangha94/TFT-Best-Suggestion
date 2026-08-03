"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Trophy, LayoutGrid, Hammer, Bot } from "lucide-react";

const NAV_ITEMS: {
  href: string;
  label: string;
  icon: typeof Trophy;
  accent?: boolean;
}[] = [
  { href: "/", label: "Đội Hình Meta", icon: Trophy },
  { href: "/builder", label: "Tự Dựng Board", icon: LayoutGrid },
  { href: "/items", label: "Công Thức Đồ", icon: Hammer },
  { href: "/coach", label: "Trợ Lý AI Coach", icon: Bot, accent: true },
];

export function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 w-full bg-slate-950/90 border-b border-slate-800 backdrop-blur-md shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 via-orange-500 to-red-600 flex items-center justify-center text-slate-950 font-black text-xl shadow-md shadow-amber-500/20">
              DT
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-xl font-extrabold tracking-tight text-white group-hover:text-amber-100 transition-colors">
                  ĐẤU TRƯỜNG CHÂN LÝ{" "}
                  <span className="text-amber-400">META</span>
                </h1>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/40">
                  MÙA 17 THẦN KHÔNG GIAN · 17.8
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Top Đội Hình Cực Mạnh • Sơ Đồ Ô Hex • Trang Bị BiS • Lõi Hextech •
                Thống Kê Winrate
              </p>
            </div>
          </Link>

          <nav className="flex items-center gap-1.5 bg-slate-900/90 p-1.5 rounded-xl border border-slate-800 overflow-x-auto">
            {NAV_ITEMS.map(({ href, label, icon: Icon, accent }) => {
              const isActive =
                href === "/" ? pathname === "/" : pathname.startsWith(href);

              if (accent) {
                return (
                  <Link
                    key={href}
                    href={href}
                    className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-bold transition-all relative overflow-hidden group shrink-0 ${
                      isActive
                        ? "bg-gradient-to-r from-violet-600 via-indigo-600 to-blue-600 text-white shadow-md shadow-violet-500/20"
                        : "bg-violet-950/40 text-violet-300 hover:bg-violet-900/60 border border-violet-800/50"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{label}</span>
                    <span className="flex h-2 w-2 relative">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-violet-400 opacity-75" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-violet-300" />
                    </span>
                  </Link>
                );
              }

              return (
                <Link
                  key={href}
                  href={href}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold transition-all shrink-0 ${
                    isActive
                      ? "bg-amber-500 text-slate-950 shadow-md font-bold"
                      : "text-slate-300 hover:text-white hover:bg-slate-800"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{label}</span>
                </Link>
              );
            })}
          </nav>
        </div>
      </div>
    </header>
  );
}
