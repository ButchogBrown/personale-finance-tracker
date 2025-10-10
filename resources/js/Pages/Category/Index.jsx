import HeaderSection from '@/Components/HeaderSection';
import { Input } from '@/Components/ui/input';
import { SidebarTrigger } from '@/Components/ui/sidebar';
import Layout from '@/Layouts/layout';
import { Head, useForm } from '@inertiajs/react';
import { TrendingUp, TrendingDown, DollarSign, Search, ChevronDown, Plus, Pen, Trash2, X, Tags, Cat } from 'lucide-react';
import { Button } from '@/Components/ui/button';
import { useEffect, useState } from 'react';
import NavLink from '@/Components/NavLink';
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import Modal from '@/Components/Modal';
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';


const colors = [
  { name: "Red", value: "bg-red-500" },
  { name: "Green", value: "bg-green-500" },
  { name: "Blue", value: "bg-blue-500" },
];
const COLORS = ["#0088FE", "#00C49F", "#FFBB28"];
export default function Index({ category }) {

    const [open, setOpen] = useState(false);
    const { data, setData, post, processing, errors, clearErrors, reset, put, delete: destroy } = useForm({
        id: '',
        name: '',
        type: '',
    });

    const handleChange = (value, target) => {
        setData(target, value);

        clearErrors(target);
    }

    const handleSubmit = (e) => {
        e.preventDefault();

        if(data.id) {
            put(route('category.update', data.id), {
                onSuccess: () => toast.success('Category successfully edited!')
            })
        }else {
            post(route('category.store'), {
                onSuccess: () => {
                    toast.success('Category successfully created!')

                },
            });
        }
        setOpen(false);
        reset();

    }

    const handleEdit = (category) => {
        setData('name', category.name);
        setData('type', category.type);
        setData('id', category.id);

        setOpen(true);
    }

    const handleDelete = (id) => {
        if(confirm('Are you sure you want to delete this category?')) {
            destroy(route('category.destroy', id), {
                onSuccess: () => toast.success('Successfully deleted a product!')
            });
        }
    }
    useEffect(() => {
        if(!open) {
            reset();
            clearErrors();
        }
    }, [open])
    return (
        <Layout
            header={
                <h2 className='text-lg font-semibold leading-tight text-gray-800'>
                    Categories
                </h2>
            }
        >
            <Head title='Categories' />
            <HeaderSection title="Categories">
                <div className='relative'>
                    <Button className="pl-10"
                        onClick={() => setOpen(true)}
                    >Add Category</Button>
                    <Plus className='absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-white' />
                </div>

            </HeaderSection>

            <div className='m-5 ml-5 h-screen '>
                <ToastContainer position='top-right' autoClose={3000} theme='colored' />
                <section className='mt-10 border rounded-lg p-5 bg-gradient-to-b from-white via-gray-50 to-gray-200 flex gap-5'>
                    {Object.entries(category).map(( [type, items] ) => (
                        <div key={type}>
                            <div className='flex justify-start items-center gap-2 mb-10'>
                                <Tags size={25} color={type == 'income' ? 'green' : 'red'}/>
                                <p className='capitalize'>{type} Categories ({items.length})</p>
                            </div>
                            <Table className="w-full table-fixed">
                                <TableHeader>
                                    <TableRow>
                                        <TableHead className="w-1/4">Name</TableHead>
                                        <TableHead className="text-right">Action</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {items.map(( item ) => (
                                        <TableRow key={items.id}>
                                            <TableCell className="text-md text-black whitespace-nowrap" >{item.name}
                                                <span className={type == 'income' ? 'border border-green-500 text-green-500 rounded-lg p-1 text-xs ml-2' : 'border border-red-500 text-red-500 rounded-lg p-1 text-xs ml-2'}>income</span>
                                            </TableCell>
                                            <TableCell className="flex gap-3 justify-end cursor-pointer" >
                                                <Pen size={18} className='hover:text-blue-500' onClick={ () => handleEdit(item) } />
                                                <Trash2 size={18} className='hover:text-red-500' onClick={ () => handleDelete(item.id) } />
                                            </TableCell>
                                        </TableRow>
                                    ))}

                                </TableBody>
                            </Table>
                        </div>
                    ))}

                </section>


            </div>
            <Modal
                show={open}
            >
                <div className='p-6'>
                    <div className="flex justify-between items-center">
                        <h2 className="text-lg font-bold mb-4">Add Transaction</h2>
                        <X
                            onClick={() => setOpen(false)}
                            size={18}
                            color='gray'
                            className='cursor-pointer hover:text-gray-700'
                        />
                    </div>
                    <form className='space-y-3' onSubmit={handleSubmit}>
                        <div>
                            <Label >Name</Label>
                            <Input type="text" value={data.name} onChange={(e) => handleChange(e.target.value, 'name')} placeholder="Enter Category Name..." />
                            {errors.name && <div className='ml-1 text-sm text-red-500'>{errors.name}</div>}
                        </div>
                        <div className='flex gap-2 justify-between'>
                            <div className='flex-1'>
                                <Label>Type</Label>
                                <Select value={data.type} onValueChange={(value) => handleChange(value, 'type')}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select Type..." />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="expenses">Expenses</SelectItem>
                                        <SelectItem value="income">Income</SelectItem>
                                    </SelectContent>
                                </Select>
                                {errors.type && <div className='ml-1 text-sm text-red-500'>{errors.type}</div>}
                            </div>
                        </div>
                        <div className='flex justify-end items-end'>
                            <Button className="" type="submit">Add Category</Button>
                        </div>
                    </form>
                </div>

            </Modal>


        </Layout>
    );
}
