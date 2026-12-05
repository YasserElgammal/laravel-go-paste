import { Form } from '@inertiajs/react';

import type { Language, Paste } from '../types';

interface Props {
    languages: Language[];
    paste?: Paste;
}

const expirations = [
    ['5m', '5 minutes'], ['10m', '10 minutes'], ['1h', '1 hour'], ['24h', '24 hours'],
    ['1w', '1 week'], ['1mo', '1 month'], ['never', 'Never'],
];

export default function PasteForm({ languages, paste }: Props) {
    const editing = Boolean(paste);

    return (
        <Form action={editing ? `/p/${paste!.slug}` : '/pastes'} method={editing ? 'put' : 'post'}>
            {({ errors, processing }) => (
                <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
                    <div className="grid gap-3 border-b border-zinc-200 p-4 md:grid-cols-[1fr_auto_auto_auto] dark:border-zinc-800">
                        <label className="sr-only" htmlFor="title">Paste title</label>
                        <input id="title" name="title" defaultValue={paste?.title ?? ''} maxLength={255} placeholder="Untitled paste" className="input" />
                        <select name="language_id" defaultValue={paste?.language_id ?? languages.find((item) => item.slug === 'plaintext')?.id} className="input" aria-label="Language">
                            {languages.map((language) => <option key={language.id} value={language.id}>{language.name}</option>)}
                        </select>
                        <select name="visibility" defaultValue={paste?.visibility ?? 'public'} className="input" aria-label="Visibility">
                            <option value="public">Public</option>
                            <option value="unlisted">Unlisted</option>
                            <option value="private">Private</option>
                        </select>
                        <select name="expires" defaultValue={editing ? 'unchanged' : 'never'} className="input" aria-label="Expiration">
                            {editing && <option value="unchanged">Keep expiration</option>}
                            {expirations.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
                        </select>
                    </div>
                    <label className="sr-only" htmlFor="content">Paste content</label>
                    <textarea id="content" name="content" defaultValue={paste?.content} required maxLength={1_000_000} autoFocus={!editing} spellCheck={false} placeholder="Paste code or text here…" className="min-h-[52vh] w-full resize-y bg-transparent p-5 font-mono text-[14px] leading-6 outline-none placeholder:text-zinc-400" />
                    {Object.keys(errors).length > 0 && (
                        <div className="border-t border-red-200 bg-red-50 px-5 py-3 text-sm text-red-700 dark:border-red-950 dark:bg-red-950/40 dark:text-red-300">
                            {Object.values(errors)[0]}
                        </div>
                    )}
                    <div className="flex flex-col gap-3 border-t border-zinc-200 p-4 sm:flex-row sm:items-center sm:justify-between dark:border-zinc-800">
                        <p className="text-xs text-zinc-500">Up to 1 MB · Ctrl/⌘ + Enter to create</p>
                        <button type="submit" disabled={processing} className="button-primary justify-center">
                            {processing ? 'Saving…' : editing ? 'Save changes' : 'Create paste'}
                        </button>
                    </div>
                </div>
            )}
        </Form>
    );
}
