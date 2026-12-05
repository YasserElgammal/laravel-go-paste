export interface User {
    id: number;
    name: string;
    email: string;
}

export interface Language {
    id: number;
    name: string;
    slug: string;
}

export interface Paste {
    id: number;
    user_id: number | null;
    language_id: number;
    slug: string;
    title: string | null;
    content: string;
    visibility: 'public' | 'unlisted' | 'private';
    views_count: number;
    expires_at: string | null;
    created_at: string;
    updated_at: string;
    user?: User | null;
    language?: Language | null;
}

export interface Paginator<T> {
    data: T[];
    current_page: number;
    last_page: number;
    from: number | null;
    to: number | null;
    total: number;
    prev_page_url: string | null;
    next_page_url: string | null;
}

export interface SharedProps {
    name: string;
    auth: { user: User | null };
    status?: string;
    [key: string]: unknown;
}
