import Link from "next/link";
import { Bell, Plus, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ui/theme-toggle";

const navItems = [
  { href: "/", label: "首页" },
  { href: "/garage", label: "Garage" },
  { href: "/market", label: "二手车" },
  { href: "/clubs", label: "俱乐部" },
  { href: "/map", label: "地图" }
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b glass">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-foreground text-xs text-background">
            GX
          </span>
          <span>GarageX</span>
        </Link>
        <nav className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <Button key={item.href} asChild variant="ghost" size="sm">
              <Link href={item.href}>{item.label}</Link>
            </Button>
          ))}
        </nav>
        <Link
          href="/search"
          className="ml-auto hidden h-10 min-w-72 items-center gap-3 rounded-full border bg-background px-4 text-sm text-muted-foreground lg:flex"
        >
          <Search className="h-4 w-4" />
          搜索品牌、车型、车主、Garage、帖子
        </Link>
        <div className="ml-auto flex items-center gap-1 lg:ml-0">
          <Button asChild size="icon" variant="ghost" aria-label="Create post">
            <Link href="/post/new">
              <Plus className="h-4 w-4" />
            </Link>
          </Button>
          <Button size="icon" variant="ghost" aria-label="Notifications">
            <Bell className="h-4 w-4" />
          </Button>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
