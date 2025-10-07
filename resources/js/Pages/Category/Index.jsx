import HeaderSection from '@/Components/HeaderSection';
import { Input } from '@/Components/ui/input';
import { SidebarTrigger } from '@/Components/ui/sidebar';
import Layout from '@/Layouts/layout';
import { Head } from '@inertiajs/react';
import { TrendingUp, TrendingDown, DollarSign, Search, ChevronDown, Plus, Pen, Trash2, X, Tags } from 'lucide-react';
import { Button } from '@/Components/ui/button';
import { useState } from 'react';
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


const colors = [
  { name: "Red", value: "bg-red-500" },
  { name: "Green", value: "bg-green-500" },
  { name: "Blue", value: "bg-blue-500" },
];
const COLORS = ["#0088FE", "#00C49F", "#FFBB28"];
export default function Index() {
    const [open, setOpen] = useState(false);
    return (
        <Layout
            h   eader={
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
                <section className='mt-10 border rounded-lg p-5 bg-white'>
                    <div className='flex justify-start items-center gap-2 mb-10'>
                        <Tags size={25} color='green'/>
                        <p>Income Categories (1)</p>
                    </div>

                    <Table className="w-full table-fixed">
                        <TableHeader>
                            <TableRow>
                                <TableHead className="w-1/4">Name</TableHead>
                                <TableHead className="w-1/4">Color</TableHead>
                                <TableHead className="w-1/4">Transactions</TableHead>
                                <TableHead className="text-right">Action</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            <TableRow>
                                <TableCell className="font-medium">Salary</TableCell>
                                <TableCell className="flex gap-2">
                                    <div className='w-4 h-4 rounded-full bg-green-300'/>
                                    $gfff
                                </TableCell>
                                <TableCell><span className='bg-gray-200 rounded-lg p-1'>12</span></TableCell>
                                <TableCell className="flex gap-3 justify-end cursor-pointer" >
                                    <Pen size={18} className='hover:text-blue-500' />
                                    <Trash2 size={18} className='hover:text-red-500'/>
                                </TableCell>
                            </TableRow>
                            <TableRow>
                                <TableCell className="font-medium">Salary</TableCell>
                                <TableCell className="flex gap-2">
                                    <div className='w-4 h-4 rounded-full bg-green-300'/>
                                    $gfff
                                </TableCell>
                                <TableCell><span className='bg-gray-200 rounded-lg p-1'>12</span></TableCell>
                                <TableCell className="flex gap-3 justify-end cursor-pointer" >
                                    <Pen size={18} className='hover:text-blue-500' />
                                    <Trash2 size={18} className='hover:text-red-500'/>
                                </TableCell>
                            </TableRow>
                            <TableRow>
                                <TableCell className="font-medium">Salary</TableCell>
                                <TableCell className="flex gap-2">
                                    <div className='w-4 h-4 rounded-full bg-green-300'/>
                                    $gfff
                                </TableCell>
                                <TableCell><span className='bg-gray-200 rounded-lg p-1'>12</span></TableCell>
                                <TableCell className="flex gap-3 justify-end cursor-pointer" >
                                    <Pen size={18} className='hover:text-blue-500' />
                                    <Trash2 size={18} className='hover:text-red-500'/>
                                </TableCell>
                            </TableRow>
                        </TableBody>
                    </Table>
                </section>

                 <section className='mt-10 border rounded-lg p-5 bg-white'>
                    <div className='flex justify-start items-center gap-2 mb-10'>
                        <Tags size={25} color='red'/>
                        <p>Income Categories (1)</p>
                    </div>

                    <Table className="w-full table-fixed">
                        <TableHeader>
                            <TableRow>
                                <TableHead className="w-1/4">Name</TableHead>
                                <TableHead className="w-1/4">Color</TableHead>
                                <TableHead className="w-1/4">Transactions</TableHead>
                                <TableHead className="text-right">Action</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            <TableRow>
                                <TableCell className="font-medium">Salary</TableCell>
                                <TableCell className="flex gap-2">
                                    <div className='w-4 h-4 rounded-full bg-green-300'/>
                                    $gfff
                                </TableCell>
                                <TableCell><span className='bg-gray-200 rounded-lg p-1'>12</span></TableCell>
                                <TableCell className="flex gap-3 justify-end cursor-pointer" >
                                    <Pen size={18} className='hover:text-blue-500' />
                                    <Trash2 size={18} className='hover:text-red-500'/>
                                </TableCell>
                            </TableRow>
                            <TableRow>
                                <TableCell className="font-medium">Salary</TableCell>
                                <TableCell className="flex gap-2">
                                    <div className='w-4 h-4 rounded-full bg-green-300'/>
                                    $gfff
                                </TableCell>
                                <TableCell><span className='bg-gray-200 rounded-lg p-1'>12</span></TableCell>
                                <TableCell className="flex gap-3 justify-end cursor-pointer" >
                                    <Pen size={18} className='hover:text-blue-500' />
                                    <Trash2 size={18} className='hover:text-red-500'/>
                                </TableCell>
                            </TableRow>
                            <TableRow>
                                <TableCell className="font-medium">Salary</TableCell>
                                <TableCell className="flex gap-2">
                                    <div className='w-4 h-4 rounded-full bg-green-300'/>
                                    $gfff
                                </TableCell>
                                <TableCell><span className='bg-gray-200 rounded-lg p-1'>12</span></TableCell>
                                <TableCell className="flex gap-3 justify-end cursor-pointer" >
                                    <Pen size={18} className='hover:text-blue-500' />
                                    <Trash2 size={18} className='hover:text-red-500'/>
                                </TableCell>
                            </TableRow>
                        </TableBody>
                    </Table>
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
                    <form className='space-y-3'>
                        <div>
                            <Label >Name</Label>
                            <Input type="text" placeholder="Enter Category Name..."/>
                        </div>
                        <div className='flex gap-2 justify-between'>
                            <div className='flex-1'>
                                <Label>Type</Label>
                                <Select>
                                    <SelectTrigger>
                                    <SelectValue placeholder="Select Type..." />
                                    </SelectTrigger>
                                    <SelectContent>
                                    <SelectItem value="expenses">Expenses</SelectItem>
                                    <SelectItem value="income">Income</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className='flex-1'>
                                <Label>Color</Label>
                                <Select>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Pick a color" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {colors.map((color) => (
                                        <SelectItem key={color.value} value={color.value} >
                                            <div className="flex items-center gap-2">
                                                <div className={`w-4 h-4 rounded-full ${color.value}`} />
                                                <p>{color.name}</p>
                                            </div>

                                        </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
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
