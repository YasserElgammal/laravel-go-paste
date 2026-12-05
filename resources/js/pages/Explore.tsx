import { Head } from '@inertiajs/react';

import PasteList from '../components/PasteList';
import AppLayout from '../layouts/AppLayout';
import type { Paginator, Paste } from '../types';
import { Pagination } from './Dashboard';

export default function Explore({ pastes }: { pastes: Paginator<Paste> }) {
    return (
        <AppLayout>
            <Head title="Explore public pastes" />
            <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
                <div className="mb-8 max-w-2xl"><p className="text-sm font-medium text-cyan-600 dark:text-cyan-400">Community</p><h1 className="mt-1 text-3xl font-semibold tracking-tight">Explore public pastes</h1><p className="mt-3 text-zinc-500">The latest public, unexpired snippets. Private and unlisted content never appears here.</p></div>
                <PasteList pastes={pastes.data} empty="No public pastes yet. Be the first to share one." />
                <Pagination paginator={pastes} />
            </section>
        </AppLayout>
    );
}
