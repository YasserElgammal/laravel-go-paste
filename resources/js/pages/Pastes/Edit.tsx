import { Head } from '@inertiajs/react';

import PasteForm from '../../components/PasteForm';
import AppLayout from '../../layouts/AppLayout';
import type { Language, Paste } from '../../types';

export default function Edit({ paste, languages }: { paste: Paste; languages: Language[] }) {
    return (
        <AppLayout>
            <Head title={`Edit ${paste.title || 'paste'}`} />
            <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
                <div className="mb-6">
                    <p className="text-sm font-medium text-cyan-600 dark:text-cyan-400">Editing</p>
                    <h1 className="mt-1 text-3xl font-semibold tracking-tight">{paste.title || 'Untitled paste'}</h1>
                </div>
                <PasteForm paste={paste} languages={languages} />
            </section>
        </AppLayout>
    );
}
