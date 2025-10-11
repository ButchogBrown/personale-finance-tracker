import ApplicationLogo from '@/Components/ApplicationLogo';
import { Link } from '@inertiajs/react';
import { DollarSign } from 'lucide-react';

export default function GuestLayout({ children }) {
    return (
        <div className="flex min-h-screen flex-col items-center bg-gray-100 pt-6 sm:justify-center sm:pt-0">
            <div className='flex flex-col items-center'>
                <div className='bg-gray-800 p-3 rounded-full w-fit'>
                    <Link href="/">
                        <DollarSign color='white' size={50} />
                        {/* <ApplicationLogo className="h-20 w-20 fill-current text-gray-500" /> */}
                    </Link>
                </div>
                <h1 className='text-gray-800 text-3xl  mt-5'>Personal Finance Tracker</h1>
                <p className='text-gray-800 mt-1'>Manage your finances with ease.</p>
            </div>

            <div className="mt-6 w-full overflow-hidden bg-white px-6 py-4 shadow-md sm:max-w-md sm:rounded-lg">
                {children}
            </div>
        </div>
    );
}
