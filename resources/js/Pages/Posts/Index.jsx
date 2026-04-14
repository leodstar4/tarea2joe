import { Head, Link, router } from '@inertiajs/react';
import MainLayout from '../../Layouts/MainLayout';

export default function Index({ posts }) {
    function handleDelete(id) {
        if (confirm('¿Seguro que quieres eliminar este post?')) {
            router.delete(`/posts/${id}`);
        }
    }

    return (
        <MainLayout>
            <Head title="Posts" />
            <div className="flex items-center justify-between mb-6">
                <h1 className="text-2xl font-bold text-gray-800">Posts</h1>
                <Link
                    href="/posts/create"
                    className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
                >
                    + Nuevo Post
                </Link>
            </div>

            {posts.length === 0 ? (
                <div className="bg-white rounded-lg shadow p-10 text-center text-gray-500">
                    No hay posts todavía.{' '}
                    <Link href="/posts/create" className="text-blue-600 underline">
                        Crea el primero
                    </Link>
                </div>
            ) : (
                <div className="space-y-4">
                    {posts.map((post) => (
                        <div
                            key={post.id}
                            className="bg-white rounded-lg shadow p-6 flex items-start justify-between"
                        >
                            <div className="flex-1">
                                <Link
                                    href={`/posts/${post.id}`}
                                    className="text-lg font-semibold text-gray-800 hover:text-blue-600"
                                >
                                    {post.title}
                                </Link>
                                <p className="text-gray-500 mt-1 line-clamp-2">{post.content}</p>
                            </div>
                            <div className="flex gap-2 ml-4 flex-shrink-0">
                                <Link
                                    href={`/posts/${post.id}/edit`}
                                    className="text-sm bg-yellow-100 text-yellow-800 px-3 py-1 rounded hover:bg-yellow-200 transition"
                                >
                                    Editar
                                </Link>
                                <button
                                    onClick={() => handleDelete(post.id)}
                                    className="text-sm bg-red-100 text-red-800 px-3 py-1 rounded hover:bg-red-200 transition"
                                >
                                    Eliminar
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </MainLayout>
    );
}
