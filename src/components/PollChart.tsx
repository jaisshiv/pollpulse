import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from "recharts";

interface PollChartProps {
  data: { name: string; value: number }[];
}

const COLORS = [
  "hsl(239, 84%, 67%)",
  "hsl(258, 90%, 66%)",
  "hsl(160, 84%, 39%)",
  "hsl(199, 89%, 48%)",
  "hsl(43, 96%, 56%)",
  "hsl(0, 84%, 60%)",
];

const PollChart = ({ data }: PollChartProps) => {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          innerRadius={60}
          outerRadius={100}
          paddingAngle={4}
          dataKey="value"
          animationDuration={300}
        >
          {data.map((_, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip
          contentStyle={{
            backgroundColor: "hsl(var(--card))",
            border: "1px solid hsl(var(--border))",
            borderRadius: "0.75rem",
            fontSize: "0.875rem",
          }}
        />
        <Legend />
      </PieChart>
    </ResponsiveContainer>
  );
};

export default PollChart;
