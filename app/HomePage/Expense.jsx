import { Cell, Pie, PieChart, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Group A', value: 15 },
  { name: 'Group B', value: 60 },
  { name: 'Group C', value: 25 },
];

const COLORS = ['#bb7f0d', '#5d87ff', '#49beff'];

export default function Expense() {
  return (
    <div className="w-full flex justify-center items-center">
      <div className="w-full max-w-[400px] h-[200px] sm:h-[350px] md:h-[200px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"            
	     innerRadius={60}
             outerRadius={80}
              paddingAngle={5}
              dataKey="value"
              isAnimationActive={false}
            >
              {data.map((entry, index) => (
                <Cell
                  key={`cell-${entry.name}`}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
