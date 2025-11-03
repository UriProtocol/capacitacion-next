// components/Sidebar.tsx
"use client";

import { HomeIcon, UsersIcon } from "@heroicons/react/24/outline";
import Link from "next/link";
import { cn } from "@heroui/react";

const navItems = [
  { name: "Home", href: "/dashboard", icon: HomeIcon },
  { name: "Usuarios", href: "/dashboard/users", icon: UsersIcon },
];

export default function Sidebar() {
  return (
    <aside className="w-60 bg-content2 border-r border-divider flex flex-col">
      <div className="px-6 py-4 text-xl font-bold">Mi app</div>
      <nav className="flex flex-col gap-1 px-2">
        {navItems.map(({ name, href, icon: Icon }) => (
          <Link
            key={name}
            href={href}
            className={cn(
              "flex items-center gap-3 px-4 py-2 rounded-lg text-sm font-medium hover:bg-content3 transition-colors"
            )}
          >
            <Icon className="w-5 h-5" />
            {name}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
