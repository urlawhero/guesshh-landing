/**
 * Single source of truth for links from guesshh.com to the game (play.guesshh.com).
 *
 * Every Play/CTA link carries landing-page attribution so GA4 on the game can show which
 * landing page sent the player, even when the visitor never accepted cookies on guesshh.com:
 *
 *   utm_source   = guesshh.com
 *   utm_medium   = referral
 *   utm_campaign = page slug   ("/" -> home, "/blog/x" -> blog-x, "/seo/en/x" -> seo-en-x)
 *   utm_content  = placement   (hero, nav, footer, inline, cta, ...)
 *
 * Precedence: if the visitor reached guesshh.com through a tagged campaign (ads, newsletter...),
 * that incoming utm_* set replaces these landing tags as a whole at click time (see
 * components/utm-link-tagger.tsx), so paid/campaign attribution is never overwritten by
 * "guesshh.com / referral". Untagged visits (Google organic, AI assistants, direct) keep the
 * landing tags, which is where attribution used to be lost.
 */

export const PLAY_ORIGIN = "https://play.guesshh.com"
export const PLAY_HOST = "play.guesshh.com"

export const LANDING_UTM_SOURCE = "guesshh.com"
export const LANDING_UTM_MEDIUM = "referral"

export const UTM_PARAMS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const

/** Where on the page the link sits. Sent as utm_content. */
export type PlayPlacement =
  | "hero"
  | "nav"
  | "nav-mobile"
  | "header"
  | "footer"
  | "inline"
  | "cta"
  | "play-your-way"

/** "/" -> "home", "/blog/how-to-host-game-night" -> "blog-how-to-host-game-night". */
export function campaignFromPath(path: string | null | undefined): string {
  const clean = (path || "/").split(/[?#]/)[0].replace(/^\/+|\/+$/g, "")
  return clean ? clean.replace(/\/+/g, "-").toLowerCase() : "home"
}

/**
 * Build a tagged link to the game.
 * @param path      the route of the page the link is on, e.g. "/games-like-spyfall"
 * @param placement where the link sits on that page
 * @param lang      optional game language (kept as ?lang=, read by the app)
 */
export function playUrl(path: string, placement: PlayPlacement, lang?: string): string {
  const params = new URLSearchParams()
  if (lang) params.set("lang", lang)
  params.set("utm_source", LANDING_UTM_SOURCE)
  params.set("utm_medium", LANDING_UTM_MEDIUM)
  params.set("utm_campaign", campaignFromPath(path))
  params.set("utm_content", placement)
  return `${PLAY_ORIGIN}/?${params.toString()}`
}
