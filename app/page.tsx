import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { HowItWorks } from "@/components/how-it-works"
import { GamePreview } from "@/components/game-preview"
import { Features } from "@/components/features"
import { PlayYourWay } from "@/components/play-your-way"
import { FAQ } from "@/components/faq"
import { BlogTeaser } from "@/components/blog-teaser"
import { CTA } from "@/components/cta"
import { Footer } from "@/components/footer"

const webAppJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Guesshh",
  url: "https://play.guesshh.com",
  applicationCategory: "GameApplication",
  operatingSystem: "Any",
  browserRequirements: "Requires JavaScript. Works in any modern browser.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "EUR",
  },
  description:
    "Free online multiplayer social deduction party game. Find the spy or bluff your way to victory with up to 25 players.",
  screenshot: "https://guesshh.com/og-image.png",
  featureList: [
    "No account required",
    "Up to 25 players",
    "QR code room sharing",
    "Multiple game modes",
    "Progressive Web App",
  ],
}

const softwareAppJsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Guesshh",
  operatingSystem: "Web, iOS, Android",
  applicationCategory: "GameApplication",
  applicationSubCategory: "Party Game",
  url: "https://guesshh.com",
  description:
    "Free multiplayer social deduction party game for 3–25 players. No account needed. Find the spy before they escape!",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "EUR",
  },
  author: {
    "@type": "Organization",
    name: "For You Digital Solutions",
    url: "https://foryoudigitalsolutions.com",
  },
}

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Guesshh",
  alternateName: ["Guesshh game", "Guesshh app", "Guess HH", "Guessh", "Gesshh"],
  url: "https://guesshh.com",
  logo: "https://guesshh.com/icon-512.png",
  parentOrganization: {
    "@type": "Organization",
    name: "For You Digital Solutions",
    url: "https://foryoudigitalsolutions.com",
  },
}

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Guesshh",
  alternateName: ["Guesshh game", "Guesshh app", "Guess HH", "Guessh", "Gesshh"],
  url: "https://guesshh.com",
  inLanguage: "en",
}

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is Guesshh, and how is it spelled?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Guesshh (sometimes typed as Guess HH, Guessh, Gesshh or guesshh.com) is a free online spy and social deduction game. You play it in a browser at play.guesshh.com, with 3 to 25 players and no download or account.",
      },
    },
    {
      "@type": "Question",
      name: "Is Guesshh free to play?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Guesshh is free to play, with no account and no download: just open the link and play. Free games use a starter set of categories and words. An optional Premium pass unlocks the full library of 1,390 words in 17 categories, from \u20ac2.99 for 3 days. You never need it to play.",
      },
    },
    {
      "@type": "Question",
      name: "How many players can join a Guesshh game?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A minimum of 3 players is needed. Up to 25 players can join a single room.",
      },
    },
    {
      "@type": "Question",
      name: "Do I need to download an app to play Guesshh?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No download required. Play directly in any browser. You can optionally install it as a PWA for a native app experience.",
      },
    },
    {
      "@type": "Question",
      name: "Can we play Guesshh remotely with friends?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Enable the Description Phase in settings so everyone types their clues, then discuss over a video call.",
      },
    },
    {
      "@type": "Question",
      name: "How does the spy win in Guesshh?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "If the innocents vote out the wrong person, or if the spy correctly guesses the secret word after being caught, the spy wins.",
      },
    },
    {
      "@type": "Question",
      name: "Does Guesshh have any subscription plans or packages?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes! Guesshh has a generous Free tier that lets anyone jump in and play with no account needed. We also offer a Premium plan that unlocks access to over 1,000 words across a wide range of categories \u2014 perfect for groups who play regularly and want more variety.",
      },
    },
    {
      "@type": "Question",
      name: "Will the word library be updated over time?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Absolutely. We\u2019re continuously growing the word library with new categories and themes. Premium members will always have access to the latest additions as soon as they\u2019re released.",
      },
    },
    {
      "@type": "Question",
      name: "How do I install the Guesshh app on my phone?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Head to the \u201CPlay Your Way\u201D section on this page and follow the steps for your device. Guesshh is a Progressive Web App (PWA) \u2014 no App Store needed. Full installation instructions are listed there for both iPhone and Android.",
      },
    },
  ],
}

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareAppJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <Navbar />
      <main>
        <Hero />
        <HowItWorks />
        <GamePreview />
        <Features />
        <PlayYourWay />
        <FAQ />
        <BlogTeaser />
        <CTA />
      </main>
      <Footer />
    </>
  )
}
