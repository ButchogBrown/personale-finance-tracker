import HeaderSection from '@/Components/HeaderSection';
import { Input } from '@/Components/ui/input';
import { SidebarTrigger } from '@/Components/ui/sidebar';
import Layout from '@/Layouts/layout';
import { Head } from '@inertiajs/react';
import { TrendingUp, TrendingDown, DollarSign, Search, ChevronDown, Plus, Pen, Trash2, X, EllipsisVertical } from 'lucide-react';
import { Button } from '@/Components/ui/button';
import { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuPortal,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
// const monthlyData = [
//     { name: 'Jan', income: 4000, expenses: 2500 },
//     { name: 'Feb', income: 4200, expenses: 1000 },
//     { name: 'Mar', income: 3800, expenses: 2200 },
//     { name: 'Apr', income: 4500, expenses: 300 },
//     { name: 'May', income: 4000, expenses: 2500 },
//     { name: 'June', income: 4200, expenses: 500 },
//     { name: 'July', income: 3800, expenses: 2200 },
//     { name: 'August', income: 4500, expenses: 2700 },
//     { name: 'Septembe', income: 4000, expenses: 200 },
//     { name: 'October', income: 4200, expenses: 3000 },
//     { name: 'November', income: 3800, expenses: 2200 },
//     { name: 'December', income: 4500, expenses: 5000 }
// ];
// const yearlyData = [
//     { name: '2000', income: 4000, expenses: 4000 },
//     { name: '2001', income: 4200, expenses: 30 },
//     { name: '2002', income: 3800, expenses: 200 },
//     { name: '2003', income: 4500, expenses: 300 },
//     { name: '2004', income: 4000, expenses: 300 },
//     { name: '2005', income: 4200, expenses: 500 },
//     { name: '2006', income: 3800, expenses: 2200 },
//     { name: '2007', income: 4500, expenses: 200 },
//     { name: '2008', income: 4000, expenses: 200 },
//     { name: '2009', income: 4200, expenses: 3000 },
//     { name: '2010', income: 3800, expenses: 2200 },
//     { name: '2010', income: 4500, expenses: 5000 }
// ];
const COLORS = ["#0088FE", "#00C49F", "#FFBB28"];
export default function Index({transaction, monthlyData, yearlyData, savingReport }) {
    console.log(monthlyData);
    const [open, setOpen] = useState(false);
    const [view, setView] =useState('monthly');
    const data = view === 'monthly' ? monthlyData : yearlyData;

    return (
        <Layout
            header={
                <h2 className='text-lg font-semibold leading-tight text-gray-800'>
                    Reports
                </h2>
            }
        >
            <Head title='Reports' />
            <HeaderSection title="Reports" />

            <div className='m-5 ml-5 '>
                <section>
                    <ul className='flex justify-between gap-5'>
                        <li className='flex-1 border rounded-lg flex h-40 flex-col justify-between bg-gradient-to-b from-white via-gray-50 to-gray-200 p-7'>
                            <h5 className='font-semibold text-gray-600'>Total Income ({transaction.year})</h5>
                            <h2 className='text-2xl text-green-600 font-bold'>${transaction.totalIncome}</h2>
                        </li>
                        <li className='flex-1 border rounded-lg flex h-40 flex-col justify-between bg-gradient-to-b from-white via-gray-50 to-gray-200 p-7'>
                            <h5 className='font-semibold text-gray-600'>Total Expenses ({transaction.year})</h5>
                            <h2 className='text-2xl text-red-600 font-bold'>${transaction.totalExpenses}</h2>
                        </li>
                        <li className='flex-1 border rounded-lg flex h-40 flex-col justify-between bg-gradient-to-b from-white via-gray-50 to-gray-200 p-7'>
                            <h5 className='font-semibold text-gray-600'>Avg Monthly Income</h5>
                            <h2 className='text-2xl text-blue-600 font-bold'>${transaction.avgIncome}</h2>
                        </li>
                        <li className='flex-1 border rounded-lg flex h-40 flex-col justify-between bg-gradient-to-b from-white via-gray-50 to-gray-200 p-7'>
                            <h5 className='font-semibold text-gray-600'>Avg Monthly Expenses</h5>
                            <h2 className='text-2xl text-orange-600 font-bold'>${transaction.avgExpenses}</h2>
                        </li>
                    </ul>
                </section>
                <section className='mt-5 bg-gradient-to-b from-white via-gray-50 to-gray-200 flex justify-center p-8 flex-col rounded-xl border w-full h-[450px]'>
                    <div className='flex justify-between align-center mb-5'>
                        <h5 className='text-gray-700 font-bold'>Expenses Over Time</h5>
                        <DropdownMenu>
                            <DropdownMenuTrigger> <EllipsisVertical color='gray' size={20}/> </DropdownMenuTrigger>
                            <DropdownMenuContent>
                                <DropdownMenuLabel>Time Range</DropdownMenuLabel>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem onClick={() => setView('monthly')}>Monthly</DropdownMenuItem>
                                <DropdownMenuItem onClick={() => setView('yearly')}>Yearly</DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>

                    </div>
                    <p className='text-gray-500'>Viewing: Monthly Data</p>

                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart
                            width={500}
                            height={300}
                            data={data}
                            margin={{
                                top: 5,
                                right: 30,
                                left: 20,
                                bottom: 5,
                            }}
                        >
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="name" />
                            <YAxis />
                            <Tooltip />
                            <Legend />
                            <Line type="monotone" dataKey="income" stroke="green" activeDot={{ r: 8 }} />
                            <Line type="monotone" dataKey="expenses" stroke="red" />
                        </LineChart>
                    </ResponsiveContainer>

                </section>
                <section className='mt-5 bg-gradient-to-b from-white via-gray-50 to-gray-200 flex p-8 flex-col rounded-xl border'>
                    <h5 className='mb-8'>Saving Analysis</h5>
                    <ul className='flex justify-between items-center ml-20 mr-20'>
                        <li className='flex flex-col justify-center text-center'>
                            <p className='text-green-500 text-2xl font-bold'>${savingReport.totalSaving}</p>
                            <span className='text-gray-600 text-sm font-semibold'>Total Savings</span>
                        </li>
                        <li className='flex flex-col justify-center text-center'>
                            <p className='text-blue-500 text-2xl font-bold'>{savingReport.savingPercentage}%</p>
                            <span className='text-gray-600 text-sm font-semibold'>Savings Rate</span>
                        </li>
                        <li className='flex flex-col justify-center text-center'>
                            <p className='text-violet-500 text-2xl font-bold'>${savingReport.avgMonthlySaving}</p>
                            <span className='text-gray-600 text-sm font-semibold'>Avg Monthly Savings</span>
                        </li>
                    </ul>
                </section>
            </div>

        </Layout>
    );
}
