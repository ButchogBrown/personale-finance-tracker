import { PieChart, Pie, Tooltip, Legend, Cell } from "recharts";
export default function DashboardPieChart({ datas }) {
    return (

            <PieChart width={400} height={400}>
                <Pie data={datas.category} dataKey="percentage" nameKey="name" cx="50%" cy="50%" outerRadius={120}
                    label={({ value })=> `${value}%`}
                    >
                    {datas.category.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={`#${Math.floor(Math.random() * 16777215).toString(16)}`} />
                    ))}
                </Pie>
                <Tooltip />
                <Legend />
            </PieChart>

    );
}
