import fs from 'fs'
import path from 'path'

const postsDirectory = path.join(process.cwd(), 'content/post')

export async function getPosts() {
    const files = await fs.promises.readdir(postsDirectory)

    return files.map(file => ({
        slug: file.replace('.mdx', '')
    }))
}