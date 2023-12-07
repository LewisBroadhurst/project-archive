import {
  CartesianGrid,
  Line,
  LineChart,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  Bar,
  BarChart,
  ComposedChart,
  ResponsiveContainer,
} from "recharts";

export default function CalculationChart() {
  const data = [
    // Current flow value + improved flow value
    { name: "M1", "Typical Monthly P&L / USD": 100, "SI Enhanced P&L": 150 },
    { name: "M2", "Typical Monthly P&L / USD": 200, "SI Enhanced P&L": 250 },
    { name: "M3", "Typical Monthly P&L / USD": 300, "SI Enhanced P&L": 350 },
    { name: "M4", "Typical Monthly P&L / USD": 400, "SI Enhanced P&L": 450 },
    { name: "M5", "Typical Monthly P&L / USD": 500, "SI Enhanced P&L": 550 },
    { name: "M6", "Typical Monthly P&L / USD": 600, "SI Enhanced P&L": 650 },
  ];

  return (
    <section className="flex flex-col gap-2 items-center">
      <ComposedChart
        width={350}
        height={350}
        data={data}
        className="bg-white rounded-sm flex flex-row items-center justify-center p-2 text-slate-500"
        margin={{
          top: 25,
          right: 30,
          left: -10,
          bottom: 15,
        }}
      >
        <CartesianGrid
          strokeDasharray="3 3"
          stroke="#ccc"
          className="opacity-20"
        />

        <Line
          yAxisId="left"
          type="monotone"
          strokeDasharray="3 3"
          dataKey="Typical Monthly P&L / USD"
          stroke="#8884d8"
          dot={{ r: 2 }}
          activeDot={{ r: 4 }}
        />

        <Bar
          yAxisId="left"
          dataKey="Typical Monthly P&L / USD"
          fill="#8884d8"
          stackId="a"
        />
        <Bar
          yAxisId="left"
          dataKey="SI Enhanced P&L"
          fill="#EA580C"
          stackId="a"
        />

        <XAxis dataKey="name" fontSize={10} />
        <YAxis yAxisId="left" orientation="left" fontSize={10} />
        <YAxis yAxisId="right" orientation="right" fontSize={10} />

        <Legend iconSize={10} wrapperStyle={{ fontSize: 14 }} />
        <Tooltip wrapperStyle={{ fontSize: 10 }} />
      </ComposedChart>
    </section>
  );
}
