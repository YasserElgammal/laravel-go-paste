import { Form, Head, Link } from '@inertiajs/react';
import hljs from 'highlight.js/lib/common';
import { useMemo, useState } from 'react';

import AppLayout from '../../layouts/AppLayout';
import type { Paste } from '../../types';

export default function Show({ paste, canEdit }: { paste: Paste; canEdit: boolean }) {
    const [wrap, setWrap] = useState(false);
    const [copied, setCopied] = useState(false);
    const lines = useMemo(() => {
        const language = paste.language?.slug ?? 'plaintext';
        return paste.content.split('\n').map((line) => {
            if (language === 'plaintext') return escapeHTML(line || ' ');
            try {
                return hljs.highlight(line || ' ', { language }).value;
            } catch {
                return hljs.highlightAuto(line || ' ').value;
            }
        });
    }, [paste.content, paste.language?.slug]);

    async function copy() {
        await navigator.clipboard.writeText(paste.content);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 1600);
    }

    return (
        <AppLayout>
            <Head title={paste.title || 'Untitled paste'} />
            <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
                <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                        <div className="mb-2 flex flex-wrap items-center gap-2 text-xs text-zinc-500">
                            <span className="badge">{paste.visibility}</span>
                            <span>{paste.language?.name ?? 'Plain text'}</span><span>·</span>
                            <span>{paste.views_count} views</span><span>·</span>
                            <span>{new Date(paste.created_at).toLocaleString()}</span>
                        </div>
                        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">{paste.title || 'Untitled paste'}</h1>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        <button type="button" className="button-secondary" onClick={() => setWrap(!wrap)}>{wrap ? 'No wrap' : 'Wrap'}</button>
                        <button type="button" className="button-secondary" onClick={copy}>{copied ? 'Copied!' : 'Copy'}</button>
                        <a href={`/p/${paste.slug}/raw`} className="button-secondary">Raw</a>
                        <a href={`/p/${paste.slug}/download`} className="button-secondary">Download</a>
                        {canEdit && <Link href={`/p/${paste.slug}/edit`} className="button-primary">Edit</Link>}
                    </div>
                </div>
                <div className="overflow-auto rounded-2xl border border-zinc-800 bg-[#0d1117] py-4 text-sm text-zinc-200 shadow-xl">
                    <pre className={wrap ? 'whitespace-pre-wrap break-words' : 'min-w-max whitespace-pre'}>
                        <code className="block font-mono leading-6">
                            {lines.map((line, index) => (
                                <span key={index} className="code-line block px-4 before:mr-5 before:inline-block before:w-8 before:select-none before:text-right before:text-zinc-600 before:content-[counter(line)]" dangerouslySetInnerHTML={{ __html: line }} />
                            ))}
                        </code>
                    </pre>
                </div>
                {canEdit && (
                    <div className="mt-6 flex justify-end">
                        <Form action={`/p/${paste.slug}`} method="delete">
                            {({ processing }) => <button disabled={processing} className="text-sm text-red-600 hover:underline dark:text-red-400">Delete this paste</button>}
                        </Form>
                    </div>
                )}
            </section>
        </AppLayout>
    );
}

function escapeHTML(value: string) {
    return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#039;');
}
