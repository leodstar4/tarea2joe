import { Head, Link, useForm } from '@inertiajs/react';
import MainLayout from '../../Layouts/MainLayout';

export default function Create() {
    const { data, setData, post, processing, errors } = useForm({
        title: '',
        content: '',
    });

    function handleSubmit(e) {
        e.preventDefault();
        post('/posts');
    }

    return (
        <MainLayout>
            <Head title="Nuevo Post" />
            <div className="max-w-2xl mx-auto">
                <div className="flex items-center gap-3 mb-6">
                    <Link href="/posts" className="text-gray-500 hover:text-gray-700">
                        ← Posts
                    </Link>
                    <h1 className="text-2xl font-bold text-gray-800">Nuevo Post</h1>
                </div>

                <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow p-6 space-y-5">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Título
                        </label>
                        <input
                            type="text"
                            value={data.title}
                            onChange={(e) => setData('title', e.target.value)}
                            className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="Título del post"
                        />
                        {errors.title && (
                            <p className="text-red-600 text-sm mt-1">{errors.title}</p>
                        )}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Contenido
                        </label>
                        <textarea
                            rows={6}
                            value={data.content}
                            onChange={(e) => setData('content', e.target.value)}
                            className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="Escribe el contenido aquí..."
                        />
                        {errors.content && (
                            <p className="text-red-600 text-sm mt-1">{errors.content}</p>
                        )}
                    </div>

                    <div className="flex gap-3">
                        <button
                            type="submit"
                            disabled={processing}
                            className="bg-blue-600 text-white px-5 py-2 rounded hover:bg-blue-700 transition disabled:opacity-50"
                        >
                            {processing ? 'Guardando...' : 'Guardar Post'}
                        </button>
                        <Link
                            href="/posts"
                            className="px-5 py-2 rounded border border-gray-300 text-gray-700 hover:bg-gray-50 transition"
                        >
                            Cancelar
                        </Link>
                    </div>
                </form>
            </div>
        </MainLayout>
    );
}
