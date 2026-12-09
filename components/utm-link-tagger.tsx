"use client"

import { useEffect } from "react"
import { LANDING_UTM_SOURCE, PLAY_HOST, UTM_PARAMS, campaignFromPath } from "@/lib/play-link"

const UTM_KEY = "gh_utm"

type UtmSet = Partial<Record<(typeof UTM_PARAMS)[number], string>>

function readStored(): UtmSet {
  try {
    return JSON.parse(sessionStorage.getItem(UTM_KEY) || "{}")
  } catch {
    return {}
  }
}

/**
 * Click-time handling for links that leave for play.guesshh.com.
 *
 * 1. Incoming campaign carry-through. Every Play link is already rendered with landing tags
 *    (utm_source=guesshh.com, utm_medium=referral, utm_campaign=<page>, utm_content=<placement>;
 *    see lib/play-link.ts). If the visitor arrived on guesshh.com with their own utm_* (an ad, a
 *    newsletter...), that incoming set REPLACES the landing tags as a whole, so the game is credited
 *    to the original campaign. The incoming set is kept in sessionStorage (this tab/visit only), so
 *    an old campaign does not hijack later organic visits.
 *
 * 2. Analytics. Pushes a `play_cta_click` dataLayer event (page_path, cta_placement, cta_campaign,
 *    link_url) for GTM. GTM's own Link Click trigger still sends the GA4 `play_button_click` event;
 *    this push sends nothing by itself and sets no cookie. GA4 still obeys Consent Mode.
 *
 * Stores only campaign tags, no personal data, and no analytics cookie.
 */
export function UtmLinkTagger() {
  useEffect(() => {
    try {
      // Older builds kept incoming tags in localStorage forever; drop them.
      localStorage.removeItem(UTM_KEY)
    } catch {
      // storage unavailable
    }
    try {
      const query = new URLSearchParams(window.location.search)
      const found: UtmSet = {}
      for (const key of UTM_PARAMS) {
        const value = query.get(key)
        if (value) found[key] = value.slice(0, 100)
      }
      if (found.utm_source && found.utm_source !== LANDING_UTM_SOURCE) {
        sessionStorage.setItem(UTM_KEY, JSON.stringify(found))
      }
    } catch {
      // storage unavailable: links keep their landing tags
    }

    const onClick = (event: MouseEvent) => {
      const anchor = (event.target as Element | null)?.closest?.("a") as HTMLAnchorElement | null
      if (!anchor?.href) return
      let url: URL
      try {
        url = new URL(anchor.href)
      } catch {
        return
      }
      if (url.hostname !== PLAY_HOST) return

      // Landing placement/campaign as rendered, before any incoming-campaign override.
      const placement = url.searchParams.get("utm_content") || "untagged"
      const landingCampaign = url.searchParams.get("utm_campaign") || campaignFromPath(window.location.pathname)

      const stored = readStored()
      if (stored.utm_source) {
        for (const key of UTM_PARAMS) url.searchParams.delete(key)
        for (const key of UTM_PARAMS) {
          const value = stored[key]
          if (value) url.searchParams.set(key, value)
        }
        anchor.href = url.toString()
      }

      // Left click or middle click (open in new tab) only; a right click just opens the menu.
      if (event.button !== 0 && event.button !== 1) return
      const w = window as Window & { dataLayer?: unknown[] }
      w.dataLayer = w.dataLayer || []
      w.dataLayer.push({
        event: "play_cta_click",
        page_path: window.location.pathname,
        cta_placement: placement,
        cta_campaign: landingCampaign,
        link_url: url.toString(),
      })
    }

    document.addEventListener("click", onClick, true)
    document.addEventListener("auxclick", onClick, true)
    return () => {
      document.removeEventListener("click", onClick, true)
      document.removeEventListener("auxclick", onClick, true)
    }
  }, [])

  return null
}
