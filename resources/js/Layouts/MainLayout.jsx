import { Link } from '@inertiajs/react';

export default function MainLayout({ children }) {
    return (
        <div className="min-h-screen bg-gray-100">
            <nav className="bg-white shadow-sm">
                <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
                    <Link href="/" className="text-xl font-bold text-gray-800">
                        tarea2joe
                    </Link>
                    <div className="flex gap-4">
                        <Link
                            href="/posts"
                            className="text-gray-600 hover:text-gray-900 transition"
                        >
                            Posts
                        </Link>
                        <Link
                            href="/posts/create"
                            className="bg-blue-600 text-white px-4 py-1.5 rounded hover:bg-blue-700 transition"
                        >
                            Nuevo Post
                        </Link>
                    </div>
                </div>
            </nav>

            <main className="max-w-5xl mx-auto px-4 py-8">
                {children}
            </main>
        </div>
    );
}
