import { Form, Head, Link } from '@inertiajs/react';

import AppLayout from '../../layouts/AppLayout';

export default function Login() {
    return (
        <AppLayout>
            <Head title="Log in" />
            <div className="mx-auto max-w-md px-4 py-20">
                <h1 className="text-3xl font-semibold tracking-tight">Welcome back</h1>
                <p className="mt-2 text-zinc-500">Sign in to manage your private and unlisted pastes.</p>
                <Form action="/login" method="post" className="mt-8 space-y-5">
                    {({ errors, processing }) => <>
                        <Field label="Email" name="email" type="email" error={errors.email} autoComplete="email" />
                        <Field label="Password" name="password" type="password" error={errors.password} autoComplete="current-password" />
                        <label className="flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-400"><input type="checkbox" name="remember" value="true" /> Remember me</label>
                        <button className="button-primary w-full justify-center" disabled={processing}>{processing ? 'Signing in…' : 'Log in'}</button>
                    </>}
                </Form>
                <p className="mt-6 text-center text-sm text-zinc-500">New here? <Link href="/register" className="text-cyan-600 hover:underline dark:text-cyan-400">Create an account</Link></p>
            </div>
        </AppLayout>
    );
}

function Field({ label, name, error, ...props }: React.InputHTMLAttributes<HTMLInputElement> & { label: string; name: string; error?: string }) {
    return <label className="block text-sm font-medium">{label}<input name={name} required className="input mt-2 w-full" {...props} />{error && <span className="mt-1 block text-xs text-red-600">{error}</span>}</label>;
}
