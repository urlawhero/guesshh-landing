"use client"

import type { AnchorHTMLAttributes } from "react"
import { usePathname } from "next/navigation"
import { playUrl, type PlayPlacement } from "@/lib/play-link"

/** Tagged play.guesshh.com URL for the current route (works in SSR/static prerender). */
export function usePlayUrl(placement: PlayPlacement, lang?: string): string {
  const pathname = usePathname()
  return playUrl(pathname || "/", placement, lang)
}

type PlayLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  placement: PlayPlacement
  lang?: string
  /** Route of the page; defaults to the current pathname. */
  path?: string
}

/** <a> to the game with landing attribution. Use for shared layouts that serve many routes. */
export function PlayLink({ placement, lang, path, children, ...rest }: PlayLinkProps) {
  const pathname = usePathname()
  return (
    <a href={playUrl(path || pathname || "/", placement, lang)} {...rest}>
      {children}
    </a>
  )
}
