import { Tag, TagIcon } from "lucide-react";

export default function EmptyCategory({ className = '' }) {
    return(

        <div className="flex flex-col justify-center items-center text-center space-y-3 h-screen bg-gradient-to-b from-white via-gray-50 to-gray-200">
            <div className="bg-gray-200 p-7 rounded-full">
                <Tag size={50} color="gray" />
            </div>
            <h5>No Categories Yet</h5>
            <p className="text-gray-500">You haven’t created any categories. Start by adding your first one.</p>
        </div>


    );
}
