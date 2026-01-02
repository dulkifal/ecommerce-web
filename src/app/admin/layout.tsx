import Link from 'next/link';
import { Package, Plus, LogOut, LayoutDashboard } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { auth, signOut } from '@/auth';
import { redirect } from 'next/navigation';

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
    const session = await auth();

    if (!session || (session.user as any).role !== 'admin') {
        redirect('/login');
    }

    return (
        <div className="flex min-h-screen bg-gray-100 dark:bg-zinc-900">
            {/* Sidebar */}
            <aside className="w-64 bg-white dark:bg-black border-r px-4 py-8 flex flex-col">
                <div className="flex items-center gap-2 text-xl font-bold text-primary mb-8 px-2">
                    <LayoutDashboard />
                    <span>Admin</span>
                </div>

                <nav className="space-y-2 flex-1">
                    <Link href="/admin">
                        <Button variant="ghost" className="w-full justify-start">
                            <Package className="mr-2 h-4 w-4" /> Products
                        </Button>
                    </Link>
                    <Link href="/admin/orders">
                        <Button variant="ghost" className="w-full justify-start">
                            <Package className="mr-2 h-4 w-4" /> Orders
                        </Button>
                    </Link>
                </nav>

                <form action={async () => {
                    'use server';
                    await signOut({ redirectTo: '/login' });
                }}>
                    <Button variant="outline" className="w-full">
                        <LogOut className="mr-2 h-4 w-4" /> Sign Out
                    </Button>
                </form>
            </aside>

            {/* Main Content */}
            <main className="flex-1 p-8">
                {children}
            </main>
        </div>
    );
}
