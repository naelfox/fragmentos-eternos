export default function PostsPage() {
    const posts = [
        { id: 1, titulo: "Roma Antiga" },
        { id: 2, titulo: "Alexandre o Grande" },
    ];


    return (
        <div>
            <h1>Posts</h1>
            {posts.map((post) => (
                <div key={post.id}>
                    <h2>{post.titulo}</h2>
                </div>
            ))}
        </div>
    )
} 