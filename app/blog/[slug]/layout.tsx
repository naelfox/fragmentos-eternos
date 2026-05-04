import Link from 'next/link'
import type { ReactNode } from 'react'

export default function BlogPostLayout({ children }: { children: ReactNode }) {
    return (
        <div className="flex flex-col flex-1 items-center bg-zinc-50 dark:bg-black">
            <main className="flex w-full max-w-3xl flex-1 flex-col gap-8 px-6 py-14 sm:px-10">
                <div className="flex items-center justify-between">
                    <p className="text-sm uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">Blog</p>
                    <Link
                        href="/blog"
                        className="rounded-full border border-black/10 px-4 py-2 text-sm transition-colors hover:bg-black/5 dark:border-white/20 dark:hover:bg-white/10"
                    >
                        Voltar
                    </Link>
                </div>

                <article className="rounded-3xl border border-black/10 bg-white p-8 shadow-sm dark:border-white/10 dark:bg-zinc-950 sm:p-10">
                    {children}
                </article>
            </main>
        </div>
    )
}
