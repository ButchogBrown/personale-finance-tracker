import HeaderSection from '@/Components/HeaderSection';
import { Input } from '@/Components/ui/input';
import { SidebarTrigger } from '@/Components/ui/sidebar';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import Layout from '@/Layouts/layout';
import { Head, useForm, usePage, Link, router } from '@inertiajs/react';
import { Inertia } from '@inertiajs/inertia';
import { TrendingUp, TrendingDown, DollarSign, Search, ChevronDown, Plus, Pen, Trash2, X, CircleCheckBig, Calendar, Receipt } from 'lucide-react';
import { Label } from "@/components/ui/label"
import { PieChart, Pie, Tooltip, Legend, Cell } from "recharts";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Button } from '@/Components/ui/button';
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { useEffect, useState } from 'react';
import Modal from '@/Components/Modal';
import Dropdown from '@/Components/Dropdown';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue, } from "@/components/ui/select"
import { Textarea } from '@/Components/ui/textarea';
import { dateMatchModifiers } from 'react-day-picker';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { set } from 'date-fns';
import ResetPassword from '../Auth/ResetPassword';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Pagination from '@/Components/Pagination';
import axios from 'axios';
import { TransactionTable } from '@/Components/TransactionTable';

export default function NoTransaction({category: initialCategory, transaction: initialTransaction, filters: initialFilters }) {

    const [open, setOpen] = useState(false);
    const [transaction, setTransaction] = useState(initialTransaction);
    const [category, setCategory] = useState(initialCategory);
    const { editTransaction, flash, errors } = usePage().props;
    const [filter, setFilter] = useState(() => initialFilters || {});
    const notify = (message) => toast(message);
    const {data, setData, post, put, processing , delete: destroy, reset} = useForm({
        id: '',
        category_id: '',
        created_at: '',
        amount: '',
        description: ''
    });

    const handleDelete = (id) => {
        if(confirm('Are you sure you want to delete this transaction?')) {
            destroy(route('transaction.destroy', id));
        }
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        if (data.id) {
            reset();
            put(route('transaction.update', data.id));
        }else {
            post(route('transaction.store'));
        }

        setOpen(false);
    }

    const handleEdit = (item) => {
        setData('id', item.id)
        setData('category_id', String(item.category_id))
        setData('created_at', item.created_at.slice(0, 10))
        setData('amount', item.amount)
        setData('description', item.description);
        setOpen(true);
    }

    useEffect(() => {
        if(flash.message) {
            toast.success(flash.message);
        }
    }, [flash]);

    useEffect(() => {
        setTransaction(initialTransaction)
    }, [initialTransaction]);

    const handleChange = async (value) => {
        setFilter( prev => ({
                ...prev, category_id: value
        }) );
    };
    const handleFilter = (target) => {
        setFilter(prev => ({
            ...prev, [target.name]: target.value
        }));
    }
    const handleFilterChange = (name, value) => {
        const newFilter = {...filter, [name]: value}
        setFilter(newFilter);

        router.visit(route('transactions.categoryFilter'), {data: {filter: newFilter}}, {
            preserveState: true,
            replace: true
        })
    }
    useEffect(() => {
        const clearFilter = document.getElementById('clear-btn');

        if (Object.keys(filter).length > 0) {
            clearFilter.classList.remove('hidden');
        } else {
            clearFilter.classList.add('hidden');
        }
    }, [filter]);
    const resetCategoryFilter = () => {

        router.visit(route('transaction.index'), {
            preserveState: false,
            replace: true
        });
    }
    return (
    <Layout
        header={
        <h2 className='text-lg font-semibold leading-tight text-gray-800'>
            Transaction
        </h2>
        }
        >

        <Head title='Transaction' />
        <HeaderSection title="Transaction">
            <div className='relative'>
                <Button className="w-40" onClick={()=> setOpen(true)}>
                    Add Transaction</Button>
                <Plus color='white' className='absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5' />
            </div>
        </HeaderSection>

        <div className='w-full'>
            <div className='m-5 '>
                <ToastContainer position='top-right' autoClose={3000} theme='colored' />
                <div className='bg-white border rounded-lg p-5 mt-5 '>
                    <h5>All Transaction (8)</h5>
                    <ul className='mt-5 '>
                        <li className='flex justify-between gap-5'>
                            <div className='flex-[4] relative'>
                                <Input type="text" placeholder="Search transaction..."
                                    className="bg-gray-100 pl-10 pr-4 py-2 border rounded-lg w-full" />
                                <Search className='absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400' />
                            </div>
                            <div className='flex-[1] flex justify-center items-center gap-4'>
                                <Select onValueChange={(value)=>handleFilterChange('category_id', value)} value={String(filter.category_id)} >
                                    <SelectTrigger>
                                        <SelectValue placeholder="All Categories" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value='0'>All Categories</SelectItem>
                                        {category.map((category) => (
                                        <SelectItem value={String(category.id)}>{category.name}</SelectItem>
                                        ))}

                                    </SelectContent>
                                </Select>
                            </div>
                        </li>
                        <li className='mt-5 flex justify-between gap-5 items-center'>
                            <div className='flex-1'>
                                <Label className="flex items-center gap-2">
                                    <Calendar size={15} />
                                    Start Date
                                </Label>
                                <Input type="date" className="bg-gray-100 mt-1" onChange={(e) => handleFilterChange('start_date', e.target.value)} name="start_date" value={filter.start_date || null}/>
                            </div>
                            <div className='flex-1'>
                                <Label className="flex items-center gap-2">
                                    <Calendar size={15} />
                                    End Date
                                </Label>
                                <Input type="date" className="bg-gray-100 mt-1" onChange={(e) => handleFilterChange('end_date', e.target.value)} name="end_date" value={filter.end_date || null}/>
                            </div>
                            <div className='hidden' id='clear-btn'>
                                <Button className='mt-5' onClick={resetCategoryFilter}>
                                    <X />
                                    Clear Filters
                                </Button>
                            </div>

                        </li>
                        <li className='flex justify-center  w-full mt-50' style={{ height: '400px' }}>
                            <div className='flex flex-col justify-center items-center text-center space-y-3'>
                                <div className='bg-gray-200 p-7 rounded-full'>
                                    <Receipt size={50} color='gray' />
                                </div>
                                <h5 className=''>No Transaction Found</h5>
                                <p className=' text-gray-500'>Try adjusting your filters or search query</p>
                            </div>

                        </li>
                    </ul>


                </div>

                <div className='flex justify-center mt-2'>
                    <Pagination links={transaction.links} className="" />
                </div>

                <Modal show={open} onClose={()=> {
                    setOpen(false);
                    reset();
                    }}
                    >
                    <div className='p-6'>
                        <div className="flex justify-between items-center">
                            <h2 className="text-lg font-bold mb-4">Add Transaction</h2>
                            <X onClick={()=> setOpen(false)}
                                size={18}
                                color='gray'
                                className='cursor-pointer hover:text-gray-700'
                                />
                        </div>
                        <div>
                            <form onSubmit={handleSubmit}>
                                <ul className='space-y-5'>
                                    <li className='flex justify-between gap-2'>
                                        <div className='flex-1'>
                                            <Label>Category</Label>
                                            <Select value={data.category_id} onValueChange={(value)=> setData('category_id',
                                                value)}>
                                                <SelectTrigger>
                                                    <SelectValue placeholder="Select Category..." />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    {category.map((category) => (
                                                    <SelectItem value={String(category.id)}>{category.name}</SelectItem>
                                                    ))}

                                                </SelectContent>
                                            </Select>
                                            {errors.category_id && (<p className="text-red-500 text-sm">{errors.category_id}
                                            </p>)}
                                        </div>

                                    </li>
                                    <li className='flex justify-between gap-2'>
                                        <div className='flex-1'>
                                            <Label>Date</Label>
                                            <Input type="date" value={data.created_at} onChange={(e)=>
                                            setData('created_at', e.target.value)} />
                                            {errors.created_at && (<p className="text-red-500 text-sm">{errors.created_at}
                                            </p>)}
                                        </div>
                                        <div className='flex-1'>
                                            <Label>Amount</Label>
                                            <Input type="number" value={data.amount} onChange={(e)=> setData('amount',
                                            e.target.value)} />
                                            {errors.amount && (<p className="text-red-500 text-sm">{errors.amount}</p>)}
                                        </div>
                                    </li>
                                    <li>
                                        <Label>Description</Label>
                                        <Textarea placeholder='Write the description...' value={data.description}
                                            onChange={(e)=> setData('description', e.target.value)}/>
                                                {errors.description && (<p className="text-red-500 text-sm">{errors.description}</p>)}
                                            </li>
                                            <li className='items-end'>
                                                <Input type="submit" value="Add Trasaction" className="bg-gray-600 text-white hover:bg-gray-800" />
                                            </li>
                                        </ul>
                                    </form>
                                </div>
                            </div>
                        </Modal>
                    </div>
                </div>

            </Layout>
        );
    }
