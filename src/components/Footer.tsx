import { FacebookIcon, InstagramIcon } from "@/components/icons"
import { cn } from "@/lib/utils"

// Verbatim product list, rendered inside the scrollable "PRODUCTS" sub-list.
const PRODUCTS = [
  "Activated B-Complex Advanced",
  "Alpha Lipoic Acid Bioactive",
  "APIMILE",
  "Ashwagandha Bioactive",
  "Berberine Complex",
  "Bergamot-HT",
  "Co-Enzyme Q10 Advanced",
  "CoQ10 + PQQ Advanced",
  "Creatine Bioactive",
  "Curcumin Complete",
  "Curcumin Fortified",
  "Glutathione SOD Advanced",
  "Green Tea",
  "Lion's Mane Bioactive",
  "L-Theanine Bioactive",
  "Magnesium Complex",
  "Magnesium Trace Mineral Complex",
  "Milk Thistle",
  "NMN Advanced",
  "NRF2 Complex",
  "Omega 3 Fortified",
  "Omega 3 Pure and Wild",
  "OPTI-VITA Complex",
  "Quercetin Bioactive",
  "Rhodiola Bioactive",
  "Saffron Bioactive",
  "Salvestrol",
  "Vitamin C Complete",
  "Zinc Bioactive",
] as const

const columnHeaderClasses = "text-sm font-semibold tracking-wide text-white uppercase"
const linkClasses = "text-white/90 transition-colors hover:text-white"

export function Footer() {
  return (
    <footer className="w-full bg-footer-dark px-6 py-16 text-white md:px-12 md:py-20">
      <div className="grid grid-cols-1 gap-8 md:grid-cols-4 md:gap-12">
        {/* Column 1: Contact */}
        <div className="flex flex-col gap-4">
          <h3 className={columnHeaderClasses}>Contact</h3>
          <a href="#" className={linkClasses}>
            Get in touch
          </a>
        </div>

        {/* Column 2: Journey and Purpose / Products */}
        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-4">
            <a href="#" className={columnHeaderClasses}>
              Journey and Purpose
            </a>
          </div>
          <div className="flex flex-col gap-4">
            <h3 className={columnHeaderClasses}>Products</h3>
            <ul className="max-h-64 space-y-2 overflow-y-auto pr-2 text-sm">
              {PRODUCTS.map((product) => (
                <li key={product} className="text-white/90">
                  {product}
                </li>
              ))}
            </ul>
            <p className="text-xs text-white/50">Scroll to view more</p>
          </div>
        </div>

        {/* Column 3: Regeneration / Natroceutics Overview */}
        <div className="flex flex-col gap-4">
          <a href="#" className={columnHeaderClasses}>
            Regeneration
          </a>
          <a href="#" className={columnHeaderClasses}>
            Natroceutics Overview
          </a>
        </div>

        {/* Column 4: Social */}
        <div className="flex flex-col gap-4">
          <a href="#" className={cn(columnHeaderClasses, "flex items-center gap-2")}>
            <InstagramIcon className="size-4" />
            Instagram
          </a>
          <a href="#" className={cn(columnHeaderClasses, "flex items-center gap-2")}>
            <FacebookIcon className="size-4" />
            Facebook
          </a>
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-4 border-t border-white/10 pt-6 md:flex-row md:items-center md:justify-between">
        <p className="text-sm text-white/70">© 2025. All Rights Reserved.</p>
        <div className="flex gap-6 text-sm">
          <a href="#" className={linkClasses}>
            Privacy Policy
          </a>
          <a href="#" className={linkClasses}>
            Terms and Conditions
          </a>
        </div>
      </div>
    </footer>
  )
}
