import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/shadcn";

const links = [
  { href: "/", label: "Home" },
  { href: "/(dashboard)/dashboard", label: "Dashboard" },
  { href: "/sessions", label: "Sessions" },
  { href: "/hydration", label: "Hydration" },
  { href: "/stretching", label: "Stretching" },
  { href: "/goals", label: "Goals" },
  { href: "/reminders", label: "Reminders" },
  { href: "/charts", label: "Charts" },
];

export function Sidebar() {
  const pathname = usePathname();
  return (
    <aside className="w-56 shrink-0 border-r">
      <nav className="p-4 space-y-1">
        {links.map((l) => (
          <Link key={l.href} href={l.href} className={cn("block rounded px-3 py-2 text-sm hover:bg-accent", pathname === l.href && "bg-accent")}>{l.label}</Link>
        ))}
      </nav>
    </aside>
  );
}
