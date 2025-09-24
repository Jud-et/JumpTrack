import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function TopNav() {
  return (
    <header className="sticky top-0 z-40 flex h-14 items-center justify-between border-b bg-background px-4">
      <div className="flex items-center gap-3">
        <Link href="/" className="font-semibold">JumpTrack</Link>
        <nav className="hidden md:flex items-center gap-3 text-sm text-muted-foreground">
          <Link href="/(dashboard)/dashboard">Dashboard</Link>
          <Link href="/sessions">Sessions</Link>
          <Link href="/hydration">Hydration</Link>
          <Link href="/stretching">Stretching</Link>
          <Link href="/goals">Goals</Link>
          <Link href="/reminders">Reminders</Link>
          <Link href="/charts">Charts</Link>
        </nav>
      </div>
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="sm">Sign in</Button>
      </div>
    </header>
  );
}
