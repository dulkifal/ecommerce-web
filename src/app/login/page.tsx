'use client';

import { useFormStatus } from 'react-dom';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { signIn } from 'next-auth/react';

export default function LoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const result = await signIn("credentials", {
            email,
            password,
            redirect: false,
        });

        if (result?.ok) {
            router.push("/admin");
            router.refresh();
        } else {
            alert("Invalid Login (Use admin@visionai.com / admin123)");
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100 dark:bg-zinc-900">
            <Card className="p-8 w-full max-w-md">
                <h1 className="text-2xl font-bold mb-6 text-center">Admin Login</h1>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="text-sm font-medium">Email</label>
                        <Input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="admin@visionai.com" required />
                    </div>
                    <div>
                        <label className="text-sm font-medium">Password</label>
                        <Input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="admin123" required />
                    </div>
                    <Button type="submit" className="w-full">Sign In</Button>
                </form>
                <p className="text-xs text-center mt-4 text-muted-foreground">
                    Demo: admin@visionai.com / admin123
                </p>
            </Card>
        </div>
    );
}
