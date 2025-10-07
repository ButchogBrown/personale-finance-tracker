import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Pen, Trash2 } from "lucide-react";

export function TransactionTable({transaction}) {
    return (
        <div>
            <Table className="mt-5">

                <TableHeader>
                    <TableRow>
                        <TableHead className="">Date</TableHead>
                        <TableHead>Category</TableHead>
                        <TableHead>Desctiption</TableHead>
                        <TableHead className="">Amount</TableHead>
                        <TableHead className="">Action</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {transaction.data?.map((item, index) => (
                    <TableRow key={item.id}>
                        <TableCell className="font-medium">{new Date(item.created_at).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric'
                            })}</TableCell>
                        <TableCell>{item.category.name}</TableCell>
                        <TableCell>{item.description}</TableCell>
                        <TableCell className="">${item.amount}</TableCell>
                        <TableCell className="flex items-center justify-start gap-2">

                            <Pen size={20} className="cursor-pointer hover:text-blue-500" onClick={()=>
                                handleEdit(item)} />


                                <Trash2 size={20} color="red" className="cursor-pointer hover:text-red-600" onClick={()=>
                                    handleDelete(item.id)}/>
                        </TableCell>
                    </TableRow>
                    ))}

                </TableBody>
            </Table>

        </div>
    );
}
