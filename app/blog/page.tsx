import Link from "next/link"
import Image from "next/image"
import type { Metadata } from "next"
import { ArrowLeft } from "lucide-react"
import { JsonLd } from "@/components/json-ld"
import { SITE_URL } from "@/lib/seo"

export const metadata: Metadata = {
  alternates: { canonical: "/blog" },
    title: "Guesshh Blog | Stories, Tips & Updates",
    description: "The latest news, strategy guides, and party tips from the Guesshh team.",
}

const posts = [
    {
        title: "How to Host the Perfect Game Night",
        slug: "how-to-host-game-night",
        date: "March 11, 2026",
        iso: "2026-03-11",
        excerpt: "Everything you need to know about organizing a memorable game night with friends.",
        image: "/og-image.png"
    },
    {
        title: "The Art of the Bluff",
        slug: "art-of-the-bluff",
        date: "March 05, 2026",
        iso: "2026-03-05",
        excerpt: "Master the secrets behind becoming an unstoppable spy in Guesshh.",
        image: "/og-image.png"
    }
]

export default function BlogIndexPage() {
    return (
        <div className="min-h-screen bg-background py-20 md:py-32">
            <JsonLd
                data={{
                    "@context": "https://schema.org",
                    "@type": "Blog",
                    name: "Guesshh Blog",
                    description: "The latest news, strategy guides, and party tips from the Guesshh team.",
                    url: `${SITE_URL}/blog`,
                    inLanguage: "en",
                    publisher: { "@type": "Organization", name: "Guesshh", url: SITE_URL },
                    blogPost: posts.map((post) => ({
                        "@type": "BlogPosting",
                        headline: post.title,
                        url: `${SITE_URL}/blog/${post.slug}`,
                        datePublished: post.iso,
                        description: post.excerpt,
                    })),
                }}
            />
            <JsonLd
                data={{
                    "@context": "https://schema.org",
                    "@type": "BreadcrumbList",
                    itemListElement: [
                        { "@type": "ListItem", position: 1, name: "Guesshh", item: SITE_URL },
                        { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
                    ],
                }}
            />
            <div className="container mx-auto px-6">

                {/* Back Button */}
                <Link
                    href="/"
                    className="mb-12 inline-flex items-center gap-2 text-sm text-slate-400 transition-colors hover:text-white"
                >
                    <ArrowLeft className="h-4 w-4" />
                    Back to Home
                </Link>

                <header className="mb-16 text-center relative">
                  <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(74,222,128,0.12)_0%,transparent_60%)]" />
                  <div className="relative">
                    <h1 className="mb-4 text-4xl font-bold tracking-tight text-white md:text-6xl">
                      Guesshh Blog
                    </h1>
                    <p className="text-lg text-slate-400">
                      Insights, tips, and updates for the best social deduction experience.
                    </p>
                  </div>
                </header>


                <div className="grid gap-8 md:grid-cols-3">
                    {posts.map((post) => (
                        <Link
                            key={post.slug}
                            href={`/blog/${post.slug}`}
                            className="group bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl overflow-hidden transition-all hover:bg-white/10 hover:-translate-y-1"
                        >
                            <div className="aspect-video relative overflow-hidden">
                                <div className="absolute inset-0 bg-[#4ade80]/20 opacity-0 group-hover:opacity-100 transition-opacity z-10" />
                                <Image
                                    src={post.image}
                                    alt={post.title}
                                    fill
                                    className="object-cover transition-transform group-hover:scale-105"
                                />
                            </div>
                            <div className="p-6">
                                <p className="mb-2 text-xs font-semibold text-[#4ade80] uppercase tracking-wider">{post.date}</p>
                                <h2 className="mb-3 text-2xl font-bold text-white group-hover:text-[#4ade80] transition-colors">
                                    {post.title}
                                </h2>
                                <p className="text-slate-400 line-clamp-2">
                                    {post.excerpt}
                                </p>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    )
}



