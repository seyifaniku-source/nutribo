import { ChevronDown, Search } from "lucide-react"

const secondaryNavLinks = [
  { label: "JOURNEY AND PURPOSE", href: "#" },
  { label: "REGENERATION", href: "#" },
  { label: "CONTACT", href: "#" },
]

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background">
      <div className="flex items-center justify-between px-6 py-5 md:px-10 lg:px-12">
        <a
          href="#"
          className="text-lg font-bold text-foreground transition-opacity hover:opacity-70 md:text-xl"
        >
          Natroceutics®
        </a>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-8 md:flex"
        >
          <a
            href="#"
            className="text-sm uppercase tracking-wide text-foreground transition-opacity hover:opacity-70"
          >
            PRODUCTS
          </a>

          <span
            aria-hidden="true"
            className="h-4 w-px bg-foreground/30"
          />

          {secondaryNavLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm uppercase tracking-wide text-foreground transition-opacity hover:opacity-70"
            >
              {link.label}
            </a>
          ))}

          <a
            href="#"
            className="flex items-center gap-1 text-sm uppercase tracking-wide text-foreground transition-opacity hover:opacity-70"
          >
            LOCATE
            <ChevronDown className="size-4" aria-hidden="true" />
          </a>

          <button
            type="button"
            aria-label="Search"
            className="text-foreground transition-opacity hover:opacity-70"
          >
            <Search className="size-4" aria-hidden="true" />
          </button>
        </nav>

        <button
          type="button"
          className="text-sm uppercase tracking-wide text-foreground transition-opacity hover:opacity-70 md:hidden"
        >
          MENU
        </button>
      </div>
    </header>
  )
}
