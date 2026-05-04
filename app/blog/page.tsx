import { getPosts } from '@/lib/posts'
import Link from 'next/link'
import PageContainer from '@/components/PageContainer'

export default async function BlogPage() {
    const posts = await getPosts()

    return (
        <PageContainer className="gap-8">
            <header className="flex items-center justify-between">
                <h1 className="text-3xl font-semibold leading-tight text-black dark:text-zinc-50">Blog</h1>
                <Link
                    href="/"
                    className="rounded-full border border-solid border-black/8 px-4 py-2 text-sm transition-colors hover:bg-black/4 dark:border-white/[.145] dark:hover:bg-[#1a1a1a]"
                >
                    Voltar
                </Link>
            </header>

            <section className="rounded-3xl border border-black/10 bg-white p-8 shadow-sm dark:border-white/10 dark:bg-zinc-950">
                <div className="flex flex-col gap-4">
                    {posts.map((post) => (
                        <Link
                            key={post.slug}
                            href={`/blog/${post.slug}`}
                            className="rounded-xl border border-zinc-200 px-4 py-3 text-zinc-800 transition-colors hover:bg-zinc-50 dark:border-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-900"
                        >
                            {post.title}
                        </Link>
                    ))}
                </div>
            </section>
        </PageContainer>
    )
}


export async function generateMetadata({ params }: { params: { slug: string } }) {
  return {
    title: `Posts`
  }
}