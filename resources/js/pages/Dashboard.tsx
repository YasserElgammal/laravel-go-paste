import { Head, Link } from '@inertiajs/react';

import PasteList from '../components/PasteList';
import AppLayout from '../layouts/AppLayout';
import type { Paginator, Paste } from '../types';

export default function Dashboard({ pastes }: { pastes: Paginator<Paste> }) {
    return (
        <AppLayout>
            <Head title="Dashboard" />
            <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
                <div className="mb-8 flex items-end justify-between gap-4">
                    <div><p className="text-sm font-medium text-cyan-600 dark:text-cyan-400">Your workspace</p><h1 className="mt-1 text-3xl font-semibold tracking-tight">My pastes</h1></div>
                    <Link href="/" className="button-primary">New paste</Link>
                </div>
                <PasteList pastes={pastes.data} empty="You haven't created any pastes yet." />
                <Pagination paginator={pastes} />
            </section>
        </AppLayout>
    );
}

export function Pagination({ paginator }: { paginator: Paginator<unknown> }) {
    if (paginator.last_page <= 1) return null;
    return <div className="mt-6 flex items-center justify-between text-sm"><span className="text-zinc-500">Page {paginator.current_page} of {paginator.last_page}</span><div className="flex gap-2">{paginator.prev_page_url && <Link className="button-secondary" href={paginator.prev_page_url}>Previous</Link>}{paginator.next_page_url && <Link className="button-secondary" href={paginator.next_page_url}>Next</Link>}</div></div>;
}
