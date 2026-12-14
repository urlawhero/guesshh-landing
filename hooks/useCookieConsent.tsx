"use client"

import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  useRef,
  type ReactNode,
} from "react"

const CONSENT_KEY = "guesshh_landing_consent"

interface ConsentData {
  consent_given: boolean
  analytics: boolean
  consent_date: string
}

interface CookieConsentContextType {
  consentGiven: boolean
  analytics: boolean
  bannerVisible: boolean
  preferencesOpen: boolean
  acceptAll: () => void
  savePreferences: (analyticsEnabled: boolean) => void
  openPreferences: () => void
  closePreferences: () => void
}

const CookieConsentContext = createContext<CookieConsentContextType | null>(null)

function fireGtagConsent(analyticsEnabled: boolean) {
  if (
    typeof window !== "undefined" &&
    typeof (window as Window & { gtag?: Function }).gtag !== "undefined"
  ) {
    ;(window as Window & { gtag?: Function }).gtag?.("consent", "update", {
      analytics_storage: analyticsEnabled ? "granted" : "denied",
    })
  }
}

/**
 * Hits sent while analytics_storage is 'denied' never show up in GA4 reports. When a visitor accepts
 * AFTER landing, re-send the landing page_view with the ORIGINAL page_location / page_referrer so the
 * visit (and its traffic source, e.g. google organic) is recorded. Runs at most once per page load.
 */
function resendLandingPageView(landing: { href: string; referrer: string; title: string }) {
  if (typeof window === "undefined") return
  const gtag = (window as Window & { gtag?: (...args: unknown[]) => void }).gtag
  if (typeof gtag !== "function") return
  gtag("event", "page_view", {
    send_to: "G-MFDCQ8G654",
    page_location: landing.href,
    page_referrer: landing.referrer,
    page_title: landing.title,
  })
  // If the visitor already moved to another page before accepting, record the current page too.
  if (window.location.href !== landing.href) {
    gtag("event", "page_view", {
      send_to: "G-MFDCQ8G654",
      page_location: window.location.href,
      page_referrer: landing.href,
      page_title: document.title,
    })
  }
}

export function CookieConsentProvider({ children }: { children: ReactNode }) {
  const [consentGiven, setConsentGiven] = useState(false)
  const [analytics, setAnalytics] = useState(false)
  const [bannerVisible, setBannerVisible] = useState(false)
  const [preferencesOpen, setPreferencesOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  // Snapshot of the first page of this visit (taken at mount, before any client-side navigation)
  const landingRef = useRef<{ href: string; referrer: string; title: string } | null>(null)
  // True when analytics is already granted for this page load (saved choice) or the resend already ran
  const analyticsGrantedRef = useRef(false)

  useEffect(() => {
    setMounted(true)
    landingRef.current = {
      href: window.location.href,
      referrer: document.referrer,
      title: document.title,
    }
    const stored = localStorage.getItem(CONSENT_KEY)
    if (stored) {
      try {
        const data: ConsentData = JSON.parse(stored)
        setConsentGiven(data.consent_given)
        setAnalytics(data.analytics)
        // The inline default script already applied a saved "granted" choice before GTM loaded,
        // so the landing page_view was sent normally and must not be re-sent.
        analyticsGrantedRef.current = data.consent_given === true && data.analytics === true
        fireGtagConsent(data.analytics)
      } catch {
        // Corrupted data — treat as no consent
        localStorage.removeItem(CONSENT_KEY)
        setTimeout(() => setBannerVisible(true), 900)
      }
    } else {
      // Delay banner so it does NOT affect LCP score
      setTimeout(() => setBannerVisible(true), 900)
    }
  }, [])

  const saveConsent = useCallback((analyticsEnabled: boolean) => {
    const data: ConsentData = {
      consent_given: true,
      analytics: analyticsEnabled,
      consent_date: new Date().toISOString(),
    }
    localStorage.setItem(CONSENT_KEY, JSON.stringify(data))
    setConsentGiven(true)
    setAnalytics(analyticsEnabled)
    setBannerVisible(false)
    setPreferencesOpen(false)
    fireGtagConsent(analyticsEnabled)
    // Fresh grant on a page that loaded while denied: record the landing visit now (consent update first).
    if (analyticsEnabled && !analyticsGrantedRef.current && landingRef.current) {
      analyticsGrantedRef.current = true
      resendLandingPageView(landingRef.current)
    }
  }, [])

  const acceptAll = useCallback(() => saveConsent(true), [saveConsent])
  const savePreferences = useCallback(
    (analyticsEnabled: boolean) => saveConsent(analyticsEnabled),
    [saveConsent]
  )
  const openPreferences = useCallback(() => setPreferencesOpen(true), [])
  const closePreferences = useCallback(() => setPreferencesOpen(false), [])

  // Do not render context until mounted to prevent SSR/hydration mismatch
  if (!mounted) return <>{children}</>

  return (
    <CookieConsentContext.Provider
      value={{
        consentGiven,
        analytics,
        bannerVisible,
        preferencesOpen,
        acceptAll,
        savePreferences,
        openPreferences,
        closePreferences,
      }}
    >
      {children}
    </CookieConsentContext.Provider>
  )
}

export function useCookieConsent(): CookieConsentContextType {
  const ctx = useContext(CookieConsentContext)

  // During SSR / static prerender, context is null.
  // Return safe no-op fallbacks so the build never throws.
  if (!ctx) {
    return {
      consentGiven: false,
      analytics: false,
      bannerVisible: false,
      preferencesOpen: false,
      acceptAll: () => {},
      savePreferences: () => {},
      openPreferences: () => {},
      closePreferences: () => {},
    }
  }

  return ctx
}

