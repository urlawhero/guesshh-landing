import Link from "next/link"
import type { Metadata } from "next"
import { ArrowLeft } from "lucide-react"
import { JsonLd } from "@/components/json-ld"
import { SITE_URL } from "@/lib/seo"
import { playUrl } from "@/lib/play-link"

export const metadata: Metadata = {
  alternates: { canonical: "/blog/art-of-the-bluff" },
    title: "The Art of the Bluff: How to Win as the Spy",
    description: "How to bluff as the spy in Guesshh: answer questions with questions, blend into the middle, and use the final guess as your safety net. Three tips to win.",
}

export default function BlogPostPage() {
    return (
       <div className="min-h-screen bg-background py-20 md:py-32">
            <JsonLd
                data={{
                    "@context": "https://schema.org",
                    "@type": "BlogPosting",
                    headline: "The Art of the Bluff: How to Win as the Spy",
                    description: "How to bluff as the spy in Guesshh: answer questions with questions, blend into the middle, and use the final guess as your safety net. Three tips to win.",
                    url: `${SITE_URL}/blog/art-of-the-bluff`,
                    mainEntityOfPage: `${SITE_URL}/blog/art-of-the-bluff`,
                    datePublished: "2026-03-05",
                    dateModified: "2026-03-05",
                    inLanguage: "en",
                    image: `${SITE_URL}/og-image.png`,
                    author: { "@type": "Organization", name: "Guesshh", url: SITE_URL },
                    publisher: { "@type": "Organization", name: "Guesshh", url: SITE_URL },
                    about: { "@type": "WebApplication", name: "Guesshh", url: "https://play.guesshh.com" },
                }}
            />
            <JsonLd
                data={{
                    "@context": "https://schema.org",
                    "@type": "BreadcrumbList",
                    itemListElement: [
                        { "@type": "ListItem", position: 1, name: "Guesshh", item: SITE_URL },
                        { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
                        { "@type": "ListItem", position: 3, name: "The Art of the Bluff", item: `${SITE_URL}/blog/art-of-the-bluff` },
                    ],
                }}
            />
            <div className="container mx-auto px-6">
                <Link href="/blog" className="mb-12 inline-flex items-center gap-2 text-sm text-slate-400 transition-colors hover:text-white">
                    <ArrowLeft className="h-4 w-4" /> Back to Blog
                </Link>
                <header className="mb-16 max-w-3xl mx-auto">
                    <p className="mb-4 text-xs font-semibold text-[#4ade80] uppercase tracking-wider">March 05, 2026</p>
                    <h1 className="mb-6 text-4xl font-bold tracking-tight text-white md:text-5xl leading-tight">The Art of the Bluff</h1>
                    <p className="text-xl text-slate-400">Master the secrets behind becoming an unstoppable spy in Guesshh.</p>
                </header>
                <main className="mx-auto max-w-3xl prose prose-invert prose-slate mb-20">
                    <p>Playing the Spy is the most stressful, adrenaline-pumping role in any social deduction game. When everyone else knows the secret word and you are completely in the dark, one wrong sentence will get you voted out immediately.</p>
                    <h2>1. Answer Questions with Questions</h2>
                    <p>If someone asks you, "Would you find this item in a kitchen?" and you have no idea what the word is, deflect. Say, "It depends on how messy your kitchen is. Would you put yours in a drawer?" This forces them to give <em>you</em> more context.</p>
                    <h2>2. Blend into the Middle</h2>
                    <p>Don't be too quiet, or people will suspect you. Don't be too loud, or you'll draw attention. Agree with the general consensus early on. If someone makes a vague statement about the word, nod and say, "Exactly, that's what I was thinking."</p>
                    <h2>3. The Final Guess is Your Safety Net</h2>
                    <p>Remember, in Guesshh, even if you are caught, you can still win if you guess the secret word. Use the entire game to gather clues. If they catch you, piece together the hints and steal the victory!</p>
                    <p>Want to try these tricks on a whole room? Read <Link href="/blog/how-to-host-game-night">how to host a game night</Link> to set up an evening built around a few spy rounds, or pick a warm-up from our <Link href="/party-games-for-groups">party games for groups</Link> list.</p>
                    <h2>Keep Reading</h2>
                    <ul>
                        <li><Link href="/how-to-play">How to play Guesshh</Link></li>
                        <li><Link href="/blog/how-to-host-game-night">How to host the perfect game night</Link></li>
                        <li><Link href="/games-like-spyfall">Games like Spyfall</Link></li>
                        <li><Link href="/blog">All Guesshh blog articles</Link></li>
                    </ul>
                </main>
                <div className="mx-auto max-w-3xl bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-8 text-center">
                    <h3 className="mb-4 text-2xl font-bold text-white">Think you can fool your friends?</h3>
                    <Link href={playUrl("/blog/art-of-the-bluff", "cta")} className="inline-flex h-12 items-center justify-center rounded-full bg-[#4ade80] px-8 font-bold text-[#050816] transition-transform hover:scale-105">Play as the Spy Now</Link>
                </div>
            </div>
        </div>
    )
}
