import { Head, Link } from '@inertiajs/react';
import MainLayout from '../Layouts/MainLayout';

export default function Home() {
    return (
        <MainLayout>
            <Head title="Inicio" />
            <div className="text-center py-20">
                <h1 className="text-4xl font-bold text-gray-800 mb-4">
                    Laravel + React + Inertia.js
                </h1>
                <p className="text-gray-500 mb-8 text-lg">
                    Demo CRUD de Posts con Tailwind CSS
                </p>
                <Link
                    href="/posts"
                    className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition font-medium"
                >
                    Ver Posts
                </Link>
            </div>
        </MainLayout>
    );
}
