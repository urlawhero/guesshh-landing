"use client"

import Image from "next/image"
import Link from "next/link"
import { useCookieConsent } from "@/hooks/useCookieConsent"
import { usePlayUrl } from "@/components/play-link"
import { PLAY_ORIGIN } from "@/lib/play-link"

const siteLinks = [
  { label: "How It Works", href: "/#how-it-works" },
  { label: "Features", href: "/#features" },
  { label: "FAQ", href: "/#faq" },
  { label: "Play", href: PLAY_ORIGIN },
  { label: "Games to Play With Friends", href: "/seo/en/games-to-play-with-friends" },
  { label: "Spyfall Alternative", href: "/seo/en/spyfall-alternative" },
  { label: "Online Social Deduction Game", href: "/online-social-deduction-game" },
  { label: "Games Like Spyfall", href: "/games-like-spyfall" },
  { label: "Impostor Game Online", href: "/impostor-game-online" },
  { label: "Chameleon Game Online", href: "/chameleon-game-online" },
  { label: "Undercover Game Online", href: "/undercover-game-online" },
  { label: "How to Play", href: "/how-to-play" },
  { label: "Party Games for Groups", href: "/party-games-for-groups" },
  { label: "IO Games to Play With Friends", href: "/io-games-to-play-with-friends" },
  { label: "Blog", href: "/blog" },
  { label: "How to Host a Game Night", href: "/blog/how-to-host-game-night" },
  { label: "The Art of the Bluff", href: "/blog/art-of-the-bluff" },
]

const legalLinks = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
  { label: "Cookies", href: "/cookies" },
]

export function Footer() {
  const { openPreferences } = useCookieConsent()
  const playHref = usePlayUrl("footer")
  const navLinks = siteLinks.map((link) => (link.href === PLAY_ORIGIN ? { ...link, href: playHref } : link))

  return (
    <footer className="border-t-2 border-green-400/30 bg-background px-6 py-16">
      <div className="mx-auto max-w-6xl">

        {/* Desktop layout: 3 columns */}
        <div className="hidden md:grid md:grid-cols-3 md:gap-12">

          {/* Left column: Navigation */}
          <div className="flex flex-col gap-5">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">
              Navigate
            </h3>
            <p className="text-xs leading-relaxed text-zinc-600">
              Guesshh is a free multiplayer social deduction game. No account
              needed — just gather your friends and play.
            </p>
            <nav className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="w-fit text-sm text-zinc-400 transition-colors hover:text-primary"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Center column: Logo + tagline */}
          <div className="flex flex-col items-center gap-4">
            <Link href="/" aria-label="Guesshh home">
              <Image
                src="/guesshh-logo-nb.webp"
                alt="Guesshh"
                width={200}
                height={68}
                className="h-20 w-auto"
              />
            </Link>
            <p className="text-center text-sm text-zinc-500">
              The party game that reveals your inner spy.
            </p>
          </div>

          {/* Right column: Legal + social */}
          <div className="flex flex-col items-end gap-5">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">
              Legal
            </h3>
            <nav className="flex flex-col items-end gap-3">
              {legalLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="w-fit text-sm text-zinc-400 transition-colors hover:text-primary"
                >
                  {link.label}
                </Link>
              ))}
              {/* Cookie Settings — opens the preferences modal */}
              <button
                onClick={openPreferences}
                className="w-fit text-sm text-zinc-400 transition-colors hover:text-primary"
              >
                Cookie Settings
              </button>
            </nav>

            <div className="mt-2 flex items-center gap-3">
              <span className="text-xs text-zinc-500">Follow us for updates →</span>
              <a
                href="https://x.com/gaborone_dev"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow us on X"
                className="text-zinc-500 transition-colors hover:text-primary"
              >
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href="https://instagram.com/guesshh"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow us on Instagram"
                className="text-zinc-500 transition-colors hover:text-primary"
              >
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Mobile layout: stacked */}
        <div className="flex flex-col items-center gap-8 md:hidden">
          <Link href="/" aria-label="Guesshh home">
            <Image
              src="/guesshh-logo-nb.webp"
              alt="Guesshh"
              width={180}
              height={62}
              className="h-16 w-auto"
            />
          </Link>

          <p className="text-center text-sm text-zinc-500">
            The party game that reveals your inner spy.
          </p>

          <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-zinc-400 transition-colors hover:text-primary"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="h-px w-16 bg-border/40" aria-hidden="true" />

          <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
            {legalLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-zinc-400 transition-colors hover:text-primary"
              >
                {link.label}
              </Link>
            ))}
            {/* Cookie Settings — opens the preferences modal */}
            <button
              onClick={openPreferences}
              className="text-sm text-zinc-400 transition-colors hover:text-primary"
            >
              Cookie Settings
            </button>
          </nav>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center gap-2 border-t border-slate-800 pt-8">
          <p className="text-sm text-zinc-500">
            &copy; {new Date().getFullYear()} Guesshh. All rights reserved.
          </p>
          <p className="text-xs text-zinc-600">
            Developed by{" "}
            <a
              href="https://foryoudigitalsolutions.com/en/?utm_source=guesshh&utm_medium=footer_credit&utm_campaign=project_footer&utm_content=guesshh"
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-600 transition-colors hover:text-green-400"
            >
              For You Digital Solutions
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
