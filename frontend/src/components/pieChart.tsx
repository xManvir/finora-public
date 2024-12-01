import React from "react";
import { PieChart as PieChart, Pie, Cell, Tooltip, Legend } from "recharts";

interface pieChartData {
  category: string;
  amount: number;
}

interface pieChartProps {
  data: pieChartData[];
}

const COLORS = [
  "#ff0000",
  "#0000ff",
  "#3cb371",
  "#ee82ee",
  "#ffa500",
  "#6a5acd",
];

//EXAMPLE USING FOR PIECHART COMPONENT
/*import TransactionPieChart from "../components/pieChart";

const transactionsData = [
  {
    category: "Rent",
    amount: 1200,
  },
  {
    category: "Food",
    amount: 600,
  },
  ];

  <TransactionPieChart data={transactionsData} />*/

const pieChart: React.FC<pieChartProps> = ({ data }) => {
  return (
    <div style={{ textAlign: "center" }}>
      <PieChart width={400} height={400}>
        <Pie
          data={data}
          dataKey="amount"
          nameKey="category"
          cx="50%"
          cy="50%"
          outerRadius={150}
          fill="#8884d8"
          // label
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip />
        <Legend verticalAlign="bottom" height={36} />
      </PieChart>
    </div>
  );
};

export const FinoraPieChart = pieChart;
export {pieChartData, pieChartProps};

