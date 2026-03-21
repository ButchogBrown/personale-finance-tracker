import { SidebarTrigger } from '@/Components/ui/sidebar';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import Layout from '@/Layouts/layout';
import { Head } from '@inertiajs/react';

export default function HeaderSection({ title, children }) {
    return (
            <div className='top-0 left-0 box-border  bg-gray-50'>
                <section className="flex items-center gap-4 border-b p-5 justify-between ">
                    <div className='flex items-center'>
                        <SidebarTrigger>
                            Dashboard
                        </SidebarTrigger>
                        <h3 className="font-semibold text-md">{title}</h3>
                    </div>
                    {children}
                </section>
            </div>
    );
}
