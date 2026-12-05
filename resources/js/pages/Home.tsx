import { Head } from '@inertiajs/react';

import PasteForm from '../components/PasteForm';
import AppLayout from '../layouts/AppLayout';
import type { Language } from '../types';

export default function Home({ languages }: { languages: Language[] }) {
    return (
        <AppLayout>
            <Head title="Create and share code" />
            <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14">
                <div className="mb-8 max-w-2xl">
                    <div className="mb-3 inline-flex rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-xs font-medium text-cyan-700 dark:text-cyan-300">Fast. Private. Open source.</div>
                    <h1 className="text-3xl font-semibold tracking-tight sm:text-5xl">Share code without the ceremony.</h1>
                    <p className="mt-4 text-base leading-7 text-zinc-600 sm:text-lg dark:text-zinc-400">Paste text, choose who can see it, and get a secure shareable URL. No account required.</p>
                </div>
                <PasteForm languages={languages} />
            </section>
        </AppLayout>
    );
}
