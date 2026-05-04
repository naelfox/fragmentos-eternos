import type { ReactNode } from 'react'

export default function PageContainer({ children, className }: { children: ReactNode; className?: string }) {
    return (
        <main className={`mx-auto flex w-full max-w-3xl flex-1 flex-col py-8 ${className ?? ''}`}>
            {children}
        </main>
    )
}
