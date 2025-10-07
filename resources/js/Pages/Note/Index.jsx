import HeaderSection from '@/Components/HeaderSection';
import { SidebarTrigger } from '@/Components/ui/sidebar';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import Layout from '@/Layouts/layout';
import { Head, usePage } from '@inertiajs/react';
import { TrendingUp, TrendingDown, DollarSign } from 'lucide-react';
import { PieChart, Pie, Tooltip, Legend, Cell } from "recharts";

export default function Index() {
    const { datas } = usePage().props;
    const stats = [
        {
            label: 'Total Income',
            amuont: datas.income,
            icon: TrendingUp,
            color: 'text-green-500',
            icon_color: 'green'
        },
        {
            label: 'Total Expenses',
            amuont: datas.expenses,
            icon: TrendingDown,
            color: 'text-red-500',
            icon_color: 'red'
        },
        {
            label: 'Balance',
            amuont: datas.balance,
            icon: DollarSign,
            color: 'text-blue-500',
            icon_color: 'blue'
        },
    ];
    return (
        <Layout
            header={
                <h2 className='text-lg font-semibold leading-tight text-gray-800'>
                    Dashboard
                </h2>
            }
        >
            <Head title='Dashboard' />
            <HeaderSection title="Dashboared" />

            <div className='w-full bg-pink'>
                <section className='ml-10 mr-10 mt-5'>

                    <ul className='flex justify-between gap-4 w-full'>
                        {stats.map((item, index) => (
                            <li key={index} className='border h-40 rounded-lg p-5 flex-1 flex flex-col justify-between'>
                                <div className='flex justify-between items-center'>
                                    <p>{item.label}</p>
                                    <item.icon size={30} strokeWidth={3} color={item.icon_color}/>
                                </div>
                                <h4 className={`${item.color} font-bold text-2xl`}>${ item.amuont }</h4>
                            </li>
                        ))}
                    </ul>

                </section>

                <section className='m-10 flex justify-between gap-5'>
                    <div className='border rounded-lg w-fit p-5'>
                        <h5>Expenses by Category</h5>
                        <PieChart width={400} height={400}>
                            <Pie
                                data={datas.category}
                                dataKey="percentage"
                                nameKey="name"
                                cx="50%"
                                cy="50%"
                                outerRadius={120}
                                label
                            >
                                {datas.category.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={`#${Math.floor(Math.random() * 16777215).toString(16)}`} />
                                ))}
                            </Pie>
                            <Tooltip />
                            <Legend />
                        </PieChart>
                    </div>
                    <div className='border rounded-lg flex-1 p-5'>
                        <h5 className='mb-5'>Recent Transaction</h5>
                        <ul className='space-y-4'>
                            <li className='w-full bg-gray-200 flex justify-between p-3 rounded-lg items-center'>
                                <div>
                                    <p className='font-semibold'>Grocery Store</p>
                                    <span className='text-sm text-gray-600'>Food | 2024-01-1</span>
                                </div>
                                <p className='text-red-500 font-semibold'>$85.5</p>
                            </li>
                            <li className='w-full bg-gray-200 flex justify-between p-3 rounded-lg items-center'>
                                <div>
                                    <p className='font-semibold'>Grocery Store</p>
                                    <span className='text-sm text-gray-600'>Food | 2024-01-1</span>
                                </div>
                                <p className='text-blue-500 font-semibold'>$85.5</p>
                            </li>
                            <li className='w-full bg-gray-200 flex justify-between p-3 rounded-lg items-center'>
                                <div>
                                    <p className='font-semibold'>Grocery Store</p>
                                    <span className='text-sm text-gray-600'>Food | 2024-01-1</span>
                                </div>
                                <p className='text-green-500 font-semibold'>$85.5</p>
                            </li>
                            <li className='w-full bg-gray-200 flex justify-between p-3 rounded-lg items-center'>
                                <div>
                                    <p className='font-semibold'>Grocery Store</p>
                                    <span className='text-sm text-gray-600'>Food | 2024-01-1</span>
                                </div>
                                <p className='text-green-500 font-semibold'>$85.5</p>
                            </li>
                            <li className='w-full bg-gray-200 flex justify-between p-3 rounded-lg items-center'>
                                <div>
                                    <p className='font-semibold'>Grocery Store</p>
                                    <span className='text-sm text-gray-600'>Food | 2024-01-1</span>
                                </div>
                                <p className='text-red-500 font-semibold'>$85.5</p>
                            </li>
                        </ul>
                    </div>
                </section>
            </div>

        </Layout>
    );
}
