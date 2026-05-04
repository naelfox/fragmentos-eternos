import fs from 'fs'
import path from 'path'
import { notFound } from 'next/navigation'
import { compileMDX } from 'next-mdx-remote/rsc'

type PostFrontmatter = {
    title: string
}

async function getPost(slug: string) {
    const filePath = path.join(process.cwd(), 'content/post', `${slug}.mdx`)

    try {
        await fs.promises.access(filePath)
    } catch {
        return null
    }

    const source = await fs.promises.readFile(filePath, 'utf-8')
    return compileMDX<PostFrontmatter>({ source, options: { parseFrontmatter: true } })
}

export default async function Post({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params
    const post = await getPost(slug)

    if (!post) return notFound()

    return (
        <div>
            <h1>{post.frontmatter.title}</h1>
            {post.content}
        </div>
    )
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params
    const post = await getPost(slug)

    return { title: post?.frontmatter.title ?? 'Post não encontrado' }
}
