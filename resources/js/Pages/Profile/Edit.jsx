import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';
import DeleteUserForm from './Partials/DeleteUserForm';
import UpdatePasswordForm from './Partials/UpdatePasswordForm';
import UpdateProfileInformationForm from './Partials/UpdateProfileInformationForm';
import Layout from '@/Layouts/layout';
import HeaderSection from '@/Components/HeaderSection';
import { Plus } from 'lucide-react';
import { Button } from '@/Components/ui/button';
import { Inertia } from '@inertiajs/inertia';

export default function Edit({ mustVerifyEmail, status }) {
    return (
        <Layout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">
                    Profile
                </h2>
            }
        >
            <Head title="Profile" />
            <HeaderSection title="Setting">
                <div className='relative'>
                    <button
                        onClick={() => Inertia.post(route('logout'))}
                        className="px-4 py-2 bg-red-600 text-white rounded"
                        >
                            Logout
                    </button>
                </div>
            </HeaderSection>
            <div className="py-5">
                <div className="mx-auto max-w-7xl space-y-6 sm:px-4 lg:px-6 ">
                    <div className="bg-white p-4 shadow sm:rounded-lg sm:p-3 bg-gradient-to-b from-white via-gray-50 to-gray-200">
                        <UpdateProfileInformationForm
                            mustVerifyEmail={mustVerifyEmail}
                            status={status}
                            className="max-w-xl"
                        />
                    </div>

                    <div className="bg-white p-4 shadow sm:rounded-lg sm:p-8 bg-gradient-to-b from-white via-gray-50 to-gray-200">
                        <UpdatePasswordForm className="max-w-xl" />
                    </div>

                    <div className="bg-white p-4 shadow sm:rounded-lg sm:p-8 bg-gradient-to-b from-white via-gray-50 to-gray-200">
                        <DeleteUserForm className="max-w-xl" />
                    </div>
                </div>
            </div>
        </Layout>
    );
}
