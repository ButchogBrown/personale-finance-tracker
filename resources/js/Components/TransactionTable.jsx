import React, { useState } from 'react';
import { Table, TableBody, TableHead, TableHeader, TableRow, TableCell } from "@/components/ui/table";
import { Pen, Trash2 } from "lucide-react";
import { constructNow } from 'date-fns';
import { usePage } from '@inertiajs/react';

export function TransactionTable({ handleEdit, handleDelete }) {
    // const [transaction, setTransaction] = useState(initialTransaction);]
    const { transaction } = usePage().props;
    return (
        <Table className="mt-5">
            <TableHeader>
                <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Action</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {transaction.data?.map((item) => (
                    <TableRow key={item.id}>
                        <TableCell>
                            {new Date(item.created_at).toLocaleDateString("en-US", {
                                year: "numeric",
                                month: "long",
                                day: "numeric",
                            })}
                        </TableCell>
                        <TableCell>{item.category.name}</TableCell>
                        <TableCell>{item.description}</TableCell>
                        <TableCell className={item.category.type == 'income' ? 'text-green-500' : 'text-red-500'}>${Number(item.amount).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</TableCell>
                        <TableCell className="flex items-center gap-2">
                            <Pen
                                size={20}
                                className="cursor-pointer hover:text-blue-500"
                                onClick={() => handleEdit(item)}
                            />
                            <Trash2
                                size={20}
                                color="red"
                                className="cursor-pointer hover:text-red-600"
                                onClick={() => handleDelete(item.id)}
                            />
                        </TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    );
}
