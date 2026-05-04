import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'

const postsDirectory = path.join(process.cwd(), 'content/post')

export async function getPosts() {
    const files = await fs.promises.readdir(postsDirectory)

    return files.map(file => {
        const slug = file.replace('.mdx', '')
        const filePath = path.join(postsDirectory, file)
        const source = fs.readFileSync(filePath, 'utf8')
        const { data } = matter(source)

        return {
            slug,
            title: (data.title as string) ?? slug,
        }
    })
}