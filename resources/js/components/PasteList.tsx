import { Link } from '@inertiajs/react';

import type { Paste } from '../types';

export default function PasteList({ pastes, empty }: { pastes: Paste[]; empty: string }) {
    if (pastes.length === 0) {
        return <div className="rounded-2xl border border-dashed border-zinc-300 py-16 text-center text-zinc-500 dark:border-zinc-700">{empty}</div>;
    }

    return (
        <div className="divide-y divide-zinc-200 overflow-hidden rounded-2xl border border-zinc-200 bg-white dark:divide-zinc-800 dark:border-zinc-800 dark:bg-zinc-900">
            {pastes.map((paste) => (
                <Link key={paste.id} href={`/p/${paste.slug}`} className="flex items-center justify-between gap-5 p-4 transition hover:bg-zinc-50 dark:hover:bg-zinc-800/60">
                    <div className="min-w-0">
                        <div className="truncate font-medium">{paste.title || 'Untitled paste'}</div>
                        <div className="mt-1 flex flex-wrap gap-2 text-xs text-zinc-500">
                            <span>{paste.language?.name ?? 'Plain text'}</span><span>·</span>
                            <span>{new Date(paste.created_at).toLocaleString()}</span>
                            {paste.user && <><span>·</span><span>{paste.user.name}</span></>}
                        </div>
                    </div>
                    <div className="flex shrink-0 items-center gap-3 text-xs text-zinc-500">
                        <span>{paste.views_count} views</span>
                        <span className="badge">{paste.visibility}</span>
                    </div>
                </Link>
            ))}
        </div>
    );
}
