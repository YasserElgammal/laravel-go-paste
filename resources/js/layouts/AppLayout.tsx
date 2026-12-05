import { Form, Link, usePage } from '@inertiajs/react';
import { type PropsWithChildren, useEffect, useState } from 'react';

import type { SharedProps } from '../types';

export default function AppLayout({ children }: PropsWithChildren) {
    const page = usePage<SharedProps>();
    const user = page.props.auth.user;
    const toast = typeof page.flash.toast === 'string' ? page.flash.toast : null;
    const [dark, setDark] = useState(false);
    const [showToast, setShowToast] = useState(Boolean(toast));

    useEffect(() => {
        const preferred = localStorage.getItem('theme') === 'dark' ||
            (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches);
        setDark(preferred);
        document.documentElement.classList.toggle('dark', preferred);
    }, []);

    useEffect(() => {
        setShowToast(Boolean(toast));
        if (!toast) return;
        const timeout = window.setTimeout(() => setShowToast(false), 3500);
        return () => window.clearTimeout(timeout);
    }, [toast]);

    function toggleTheme() {
        const next = !dark;
        setDark(next);
        localStorage.setItem('theme', next ? 'dark' : 'light');
        document.documentElement.classList.toggle('dark', next);
    }

    return (
        <div className="min-h-screen bg-zinc-50 text-zinc-950 transition-colors dark:bg-zinc-950 dark:text-zinc-100">
            <header className="sticky top-0 z-30 border-b border-zinc-200/80 bg-white/90 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/90">
                <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
                    <div className="flex items-center gap-8">
                        <Link href="/" className="flex items-center gap-2 text-lg font-semibold tracking-tight">
                            <span className="grid size-8 place-items-center rounded-lg bg-cyan-500 font-mono text-sm font-black text-zinc-950">G</span>
                            GoPaste
                        </Link>
                        <nav className="hidden items-center gap-5 text-sm text-zinc-600 sm:flex dark:text-zinc-400">
                            <Link href="/explore" className="hover:text-cyan-600 dark:hover:text-cyan-400">Explore</Link>
                            {user && <Link href="/dashboard" className="hover:text-cyan-600 dark:hover:text-cyan-400">Dashboard</Link>}
                        </nav>
                    </div>
                    <div className="flex items-center gap-2">
                        <button type="button" onClick={toggleTheme} className="button-secondary" aria-label="Toggle color theme">
                            {dark ? 'Light' : 'Dark'}
                        </button>
                        {user ? (
                            <Form action="/logout" method="post">
                                {({ processing }) => <button className="button-secondary" disabled={processing}>Log out</button>}
                            </Form>
                        ) : (
                            <>
                                <Link href="/login" className="button-secondary hidden sm:inline-flex">Log in</Link>
                                <Link href="/register" className="button-primary">Sign up</Link>
                            </>
                        )}
                    </div>
                </div>
            </header>
            <main>{children}</main>
            <footer className="border-t border-zinc-200 py-8 text-center text-sm text-zinc-500 dark:border-zinc-800">
                Open-source, developer-first paste sharing. Never execute untrusted code.
            </footer>
            {showToast && toast && (
                <div className="fixed right-4 bottom-4 z-50 rounded-xl border border-cyan-500/30 bg-zinc-900 px-4 py-3 text-sm text-white shadow-xl">
                    {toast}
                </div>
            )}
        </div>
    );
}
