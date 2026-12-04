import Image from "next/image"
import { cn } from "@/lib/utils"

interface Props {
  className?: string
}

// Insignia oficial: Google la sirve desde gstatic y la renueva cada año, por eso no se copia a /public
const BADGE_SRC = "https://www.gstatic.com/partners/badge/images/2026/PartnerBadgeClickable.svg"
const PARTNER_URL = "https://www.google.com/partners/agency?id=4336397322"

export function GooglePartnerBadge({ className }: Props) {
  return (
    <a
      href={PARTNER_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="PERRO es Google Partner (abre en una pestaña nueva)"
      className={cn("inline-block transition-transform duration-300 hover:scale-105", className)}
    >
      <Image src={BADGE_SRC} alt="Insignia de Google Partner" width={152} height={146} unoptimized className="h-20 w-auto" />
    </a>
  )
}
