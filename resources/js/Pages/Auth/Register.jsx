import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import NavLink from '@/Components/NavLink';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import { Button } from '@/Components/ui/button';
import GuestLayout from '@/Layouts/GuestLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { Lock, Mail, UserRound } from 'lucide-react';

export default function Register() {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
    });

    const submit = (e) => {
        e.preventDefault();

        post(route('register'), {
            onFinish: () => reset('password', 'password_confirmation'),
        });
    };

    return (
        <GuestLayout>
            <Head title="Register" />

            <div className='flex flex-col text-center'>
                <h5 className='text-xl font-bold text-gray-800'>Create an Account</h5>
                <p className='text-gray-800 mt-1 mb-10 text-sm'>Sign up to start tracking your finances.</p>
            </div>

            <form onSubmit={submit}>
                <div className='relative'>
                    <InputLabel htmlFor="name" value="Full Name " />

                    <TextInput
                        id="name"
                        name="name"
                        value={data.name}
                        placeholder="Enter your full name "
                        className="mt-1 block w-full px-10"
                        autoComplete="name"
                        isFocused={true}
                        onChange={(e) => setData('name', e.target.value)}
                        required
                    />
                    <UserRound className='absolute bottom-3 left-3 text-gray-400' size={20}/>
                    <InputError message={errors.name} className="mt-2" />
                </div>

                <div className="mt-4 relative">
                    <InputLabel htmlFor="email" value="Email Address" />

                    <TextInput
                        id="email"
                        type="email"
                        name="email"
                        placeholder="Enter your email"
                        value={data.email}
                        className="mt-1 block w-full px-10"
                        autoComplete="username"
                        onChange={(e) => setData('email', e.target.value)}
                        required

                    />
                    <Mail className='absolute bottom-3 left-3 text-gray-400' size={20}/>
                    <InputError message={errors.email} className="mt-2" />
                </div>

                <div className="mt-4 relative">
                    <InputLabel htmlFor="password" value="Password" />

                    <TextInput
                        id="password"
                        type="password"
                        name="password"
                        placeholder="Create a password"
                        value={data.password}
                        className="mt-1 block w-full px-10"
                        autoComplete="new-password"
                        onChange={(e) => setData('password', e.target.value)}
                        required
                    />
                    <Lock className='absolute bottom-3 left-3 text-gray-400' size={20}/>
                    <InputError message={errors.password} className="mt-2" />
                </div>

                <div className="mt-4 relative">
                    <InputLabel
                        htmlFor="password_confirmation"
                        value="Confirm Password"
                    />

                    <TextInput
                        id="password_confirmation"
                        type="password"
                        name="password_confirmation"
                        placeholder="Confirm your password"
                        value={data.password_confirmation}
                        className="mt-1 block w-full px-10"
                        autoComplete="new-password"
                        onChange={(e) =>
                            setData('password_confirmation', e.target.value)
                        }
                        required
                    />
                    <Lock className='absolute bottom-3 left-3 text-gray-400' size={20}/>
                    <InputError
                        message={errors.password_confirmation}
                        className="mt-2"
                    />
                </div>

                <div className="mt-4 flex items-center justify-end">

                    <div className='w-full'>
                        <PrimaryButton className="w-full flex justify-center" disabled={processing}>
                            Register
                        </PrimaryButton>
                    </div>

                </div>

                <div class="flex items-center mt-8">
                    <div class="flex-grow border-t border-gray-300"></div>
                    <span class="mx-4 text-gray-500 text-sm">OR SIGN UP WITH</span>
                    <div class="flex-grow border-t border-gray-300"></div>
                </div>
                <div className='flex justify-between gap-3 mt-5'>
                    <a href={route('redirect.google')} className='p-1 flex-1 flex justify-center items-center gap-3 border hover:bg-gray-100'>
                        <img src="https://www.svgrepo.com/show/475656/google-color.svg" alt="google logo" className='w-5' />
                        Google
                    </a>

                    <a href={route('redirect.github')} className='p-1 flex-1 flex justify-center items-center gap-3 border hover:bg-gray-100'>
                        <img src="https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png" alt="github logo" className='w-5' />
                        Github
                    </a>
                </div>
                    <Link
                        href={route('login')}
                        className="flex justify-center mt-10 rounded-md text-sm text-gray-600 underline hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                    >
                        Already registered? <strong>Log in</strong>
                    </Link>
            </form>
        </GuestLayout>
    );
}
