import { Form, Head, Link } from '@inertiajs/react';

import AppLayout from '../../layouts/AppLayout';

export default function Register() {
    return (
        <AppLayout>
            <Head title="Create account" />
            <div className="mx-auto max-w-md px-4 py-20">
                <h1 className="text-3xl font-semibold tracking-tight">Create your account</h1>
                <p className="mt-2 text-zinc-500">Save private pastes and manage everything from one dashboard.</p>
                <Form action="/register" method="post" className="mt-8 space-y-5">
                    {({ errors, processing }) => <>
                        <Field label="Name" name="name" error={errors.name} autoComplete="name" />
                        <Field label="Email" name="email" type="email" error={errors.email} autoComplete="email" />
                        <Field label="Password" name="password" type="password" error={errors.password} autoComplete="new-password" />
                        <Field label="Confirm password" name="password_confirmation" type="password" autoComplete="new-password" />
                        <button className="button-primary w-full justify-center" disabled={processing}>{processing ? 'Creating…' : 'Create account'}</button>
                    </>}
                </Form>
                <p className="mt-6 text-center text-sm text-zinc-500">Already have an account? <Link href="/login" className="text-cyan-600 hover:underline dark:text-cyan-400">Log in</Link></p>
            </div>
        </AppLayout>
    );
}

function Field({ label, name, error, ...props }: React.InputHTMLAttributes<HTMLInputElement> & { label: string; name: string; error?: string }) {
    return <label className="block text-sm font-medium">{label}<input name={name} required className="input mt-2 w-full" {...props} />{error && <span className="mt-1 block text-xs text-red-600">{error}</span>}</label>;
}
