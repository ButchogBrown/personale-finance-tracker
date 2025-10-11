
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Pen, Tags, Trash2 } from "lucide-react";

export default function CategoryTable({ category, handleEdit, handleDelete }) {

return (
    <section  className='mt-10 border rounded-lg p-5 bg-gradient-to-b from-white via-gray-50 to-gray-200 flex gap-5'>
        {Object.entries(category).map(( [type, items] ) => (
        <div key={type}>
            <div className='flex justify-start items-center gap-2 mb-10'>
                <Tags size={25} color={type=='income' ? 'green' : 'red' } />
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
                        <TableCell className="text-md text-black whitespace-nowrap">{item.name}
                            <span className={type=='income'
                                ? 'border border-green-500 text-green-500 rounded-lg p-1 text-xs ml-2'
                                : 'border border-red-500 text-red-500 rounded-lg p-1 text-xs ml-2' }>income</span>
                        </TableCell>
                        <TableCell className="flex gap-3 justify-end cursor-pointer">
                                <Pen size={18} className='hover:text-blue-500' onClick={ ()=> handleEdit(item) } />
                                <Trash2 size={18} className='hover:text-red-500' onClick={ ()=> handleDelete(item.id) } />
                        </TableCell>
                    </TableRow>
                    ))}

                </TableBody>
            </Table>
        </div>
        ))}
    </section>
);
}
