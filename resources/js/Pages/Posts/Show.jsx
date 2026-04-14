import { Head, Link, router } from '@inertiajs/react';
import MainLayout from '../../Layouts/MainLayout';

export default function Show({ post }) {
    function handleDelete() {
        if (confirm('¿Seguro que quieres eliminar este post?')) {
            router.delete(`/posts/${post.id}`);
        }
    }

    return (
        <MainLayout>
            <Head title={post.title} />
            <div className="max-w-2xl mx-auto">
                <div className="flex items-center gap-3 mb-6">
                    <Link href="/posts" className="text-gray-500 hover:text-gray-700">
                        ← Posts
                    </Link>
                </div>

                <div className="bg-white rounded-lg shadow p-8">
                    <div className="flex items-start justify-between mb-4">
                        <h1 className="text-3xl font-bold text-gray-800">{post.title}</h1>
                        <div className="flex gap-2 ml-4">
                            <Link
                                href={`/posts/${post.id}/edit`}
                                className="text-sm bg-yellow-100 text-yellow-800 px-3 py-1 rounded hover:bg-yellow-200 transition"
                            >
                                Editar
                            </Link>
                            <button
                                onClick={handleDelete}
                                className="text-sm bg-red-100 text-red-800 px-3 py-1 rounded hover:bg-red-200 transition"
                            >
                                Eliminar
                            </button>
                        </div>
                    </div>

                    <p className="text-gray-500 text-sm mb-6">
                        Creado: {new Date(post.created_at).toLocaleDateString('es-MX')}
                    </p>

                    <div className="text-gray-700 whitespace-pre-wrap leading-relaxed">
                        {post.content}
                    </div>
                </div>
            </div>
        </MainLayout>
    );
}
