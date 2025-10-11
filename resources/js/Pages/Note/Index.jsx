import DashboardPieChart from '@/Components/DashboarbPieChart';
import EmptyCategory from '@/Components/EmptyCategory';
import HeaderSection from '@/Components/HeaderSection';
import { RecentTransaction } from '@/Components/RecentTransaction';
import { SidebarTrigger } from '@/Components/ui/sidebar';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import Layout from '@/Layouts/layout';
import { Head, usePage } from '@inertiajs/react';
import { TrendingUp, TrendingDown, DollarSign, Tag, Receipt } from 'lucide-react';
import { PieChart, Pie, Tooltip, Legend, Cell } from "recharts";

export default function Index( {recenTransaction} ) {
    const { datas } = usePage().props;
    console.log(recenTransaction)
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

            <div className='w-full '>
                <section className='ml-5 mr-5 mt-5'>

                    <ul className='flex justify-between gap-4 w-full'>
                        {stats.map((item, index) => (
                            <li key={index} className='border h-40 rounded-lg p-5 flex-1 flex flex-col justify-between bg-gradient-to-b from-white via-gray-50 to-gray-200'>
                                <div className='flex justify-between items-center'>
                                    <p>{item.label}</p>
                                    <item.icon size={30} strokeWidth={3} color={item.icon_color}/>
                                </div>
                                <h4 className={`${item.color} font-bold text-2xl`}>${ item.amuont }</h4>
                            </li>
                        ))}
                    </ul>

                </section>

                <section className='m-5 flex justify-between gap-5'>
                    <div className='border rounded-lg w-fit p-5 bg-gradient-to-b from-white via-gray-50 to-gray-200 h-fit'>
                        <h5>Expenses by Category</h5>
                        {datas && datas.category.length > 0 ?
                            <DashboardPieChart datas={datas} /> :
                            <div className="flex flex-col justify-center items-center text-center space-y-3 h-96 ">
                                <div className="bg-gray-200 p-7 rounded-full">
                                    <Tag size={50} color="gray" />
                                </div>
                                <h5>No Spending Data Yet</h5>
                                <p className="text-gray-500">You haven’t added any transactions this month, so there’s nothing to display.</p>
                            </div>
                        }
                    </div>


                    <div className='border rounded-lg flex-1 p-5 bg-gradient-to-b from-white via-gray-50 to-gray-200'>
                        <h5 className='mb-5'>Recent Transaction</h5>
                        {recenTransaction && recenTransaction.length > 0 ?
                            <RecentTransaction recenTransaction={recenTransaction} /> :
                            <div className='flex flex-col justify-center items-center text-center space-y-3 h-80 '>
                                <div className='bg-gray-200 p-7 rounded-full'>
                                    <Receipt size={50} color='gray' />
                                </div>
                                <h5 className=''>No Recent Transactions</h5>
                                <p className=' text-gray-500'>Add your first transaction to see it here.</p>
                            </div>
                        }

                    </div>
                </section>
            </div>

        </Layout>
    );
}
