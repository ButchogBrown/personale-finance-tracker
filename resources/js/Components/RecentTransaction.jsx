export function RecentTransaction( { recenTransaction } ) {
    return (
        <ul className='space-y-2'>
            {recenTransaction.map((item) => (
            <li className='w-full bg-gray-50 flex justify-between p-3 rounded-lg items-center border'>
                <div>
                    <p className='text-black'>{item.description}</p>
                    <span className='text-sm text-gray-500'>{item.category.name} &bull; {new
                        Date(item.created_at).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric'
                        })}</span>
                </div>
                {item.category.type == 'income' ? <p className='text-green-500 font-semibold'>+${Number(item.amount).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p> : <p
                    className='text-red-500 font-semibold'>-${Number(item.amount).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>}

            </li>
            ))}

        </ul>
    );

}
