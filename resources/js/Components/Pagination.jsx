import { Link } from '@inertiajs/react';

export default function Pagination({links}) {
    if (!links) return null;
    return (

        <div className="flex space-x-2">
            {links.map((link, index) => (
                <Link
                    key={index}
                    href={link.url ?? '#'}
                    dangerouslySetInnerHTML={{ __html: link.label }}
                    className={`px-3 py-1 border rounded
                        ${link.active ? 'bg-black text-white' : 'bg-white text-gray-700'}
                        ${!link.url ? 'opacity-50 pointer-events-none' : 'hover:bg-gray-100'}
                        `}
                />
            ))}
        </div>
    );
}
