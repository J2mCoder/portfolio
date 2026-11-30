import Link from "next/link";
import { nav, site } from "@/lib/site";
import { ThemeToggle } from "@/components/theme-toggle";
import { MobileNav } from "@/components/mobile-nav";
export function SiteHeader() {
    return (<header className="relative mx-auto flex w-full max-w-2xl items-center justify-between px-4 pt-2">
      <Link href="/" className="font-pixel text-sm uppercase hover:text-primary">
        {site.handle}
        <span className="text-muted-foreground">.dev</span>
      </Link>
      <div className="flex items-center gap-1 sm:gap-4">
        <nav aria-label="Navigation principale" className="hidden sm:block">
          <ul className="flex items-center gap-1">
            {nav.map((item) => (<li key={item.href}>
                <Link href={item.href} className="rounded-md px-2 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground sm:px-3">
                  {item.label}
                </Link>
              </li>))}
          </ul>
        </nav>
        <MobileNav />
        <ThemeToggle />
      </div>
    </header>);
}
