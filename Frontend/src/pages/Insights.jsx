import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts';
 
// --- Data Definitions ---
const salesData = [
  { month: 'Jan', techUsage: 80, projectMetrics: 55 },
  { month: 'Feb', techUsage: 95, projectMetrics: 70 },
  { month: 'Mar', techUsage: 110, projectMetrics: 85 },
  { month: 'Apr', techUsage: 105, projectMetrics: 90 },
  { month: 'May', techUsage: 130, projectMetrics: 100 },
  { month: 'Jun', techUsage: 150, projectMetrics: 120 },
  { month: 'Jul', techUsage: 160, projectMetrics: 130 },
  { month: 'Aug', techUsage: 170, projectMetrics: 140 },
  { month: 'Sep', techUsage: 155, projectMetrics: 125 },
  { month: 'Oct', techUsage: 165, projectMetrics: 135 },
  { month: 'Nov', techUsage: 180, projectMetrics: 150 },
  { month: 'Dec', techUsage: 200, projectMetrics: 170 },
];
 
const MAX_VALUE = 200;
 
// Data for the Donut/Pie Chart based on the image
const techData = [
  { name: 'React', value: 45, color: '#FF0000' }, // Red
  { name: 'Vite', value: 25, color: '#FFFF00' }, // Yellow
  { name: 'Tailwind CSS', value: 20, color: '#008000' }, // Green
  { name: 'Recharts', value: 10, color: '#0000FF' }, // Blue
];
 
// --- Utility Components ---
 
const HomeIcon = (props) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="w-5 h-5"
  >
    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
    <polyline points="9 22 9 12 15 12 15 22"></polyline>
  </svg>
);
 
 
// Custom Tooltip component for the dark theme (used by BarChart)
const CustomBarTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[#2b333c] text-white p-3 rounded-lg shadow-lg border border-gray-600 text-sm">
        <p className="font-bold mb-1">{label}</p>
        {payload.map((p, index) => (
          <p key={index} style={{ color: p.color }}>
            {`${p.name}: ${p.value}`}
          </p>
        ))}
      </div>
    );
  }
  return null;
};
 
// Custom Tooltip for the Pie Chart to show the percentage and value
const CustomPieTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    const total = techData.reduce((sum, item) => sum + item.value, 0);
    const percentage = ((data.value / total) * 100).toFixed(0);
 
    return (
      <div className="bg-[#2b333c] text-white p-3 rounded-lg shadow-lg border border-gray-600 text-sm">
        <p className="font-bold" style={{ color: data.color }}>{`${data.name}`}</p>
        <p>{`Usage: ${data.value}%`}</p>
      </div>
    );
  }
  return null;
};
 
 
// --- Chart Components ---
 
const RechartsBarChart = () => {
  const colorTechUsage = '#2dd4bf'; // Teal-400
  const colorProjectMetrics = '#3b82f6'; // Blue-500
 
  return (
    <div className="bg-[#121820] p-4 sm:p-6 rounded-xl shadow-2xl w-full mx-auto border border-[#2b333c] mb-8">
      <h3 className="text-xl font-semibold mb-6 text-white">Sales Data:</h3>
 
      <div style={{ width: '100%', height: 350 }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={salesData}
            margin={{
              top: 10,
              right: 10,
              left: -20,
              bottom: 0,
            }}
            barGap={4}
            barCategoryGap={'20%'}
          >
            <CartesianGrid
              stroke="#2b333c"
              strokeDasharray="3 3"
              // vertical={false}
            />
            <XAxis
              dataKey="month"
              stroke="#555"
              tickLine={false}
              axisLine={false}
              tick={{ fill: '#9ca3af', fontSize: 12 }}
            />
            <YAxis
              domain={[0, MAX_VALUE]}
              stroke="#555"
              tickLine={false}
              axisLine={false}
              tick={{ fill: '#9ca3af', fontSize: 12 }}
            />
            <Tooltip content={<CustomBarTooltip />} cursor={{ fill: '#ffffff10' }} />
            <Bar
              dataKey="techUsage"
              fill={colorTechUsage}
              name="Tech Usage"
              radius={[4, 4, 0, 0]}
            />
            <Bar
              dataKey="projectMetrics"
              fill={colorProjectMetrics}
              name="Project Metrics"
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
     
      {/* Legend for Bar Chart */}
      <div className="flex justify-center gap-8 mt-8 text-sm text-gray-400">
          <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full" style={{ backgroundColor: colorTechUsage }}></div>
              <span>Tech Usage (Green)</span>
          </div>
          <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full" style={{ backgroundColor: colorProjectMetrics }}></div>
              <span>Project Metrics (Blue)</span>
          </div>
      </div>
    </div>
  );
};
 
 
// New Pie/Donut Chart Component
const RechartsPieChart = () => {
 
  // Custom Label component to display name and percentage outside the chart
  const renderCustomizedLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, index }) => {
    const RADIAN = Math.PI / 180;
    const data = techData[index];
    const total = techData.reduce((sum, item) => sum + item.value, 0);
    const percent = `${(data.value / total * 100).toFixed(0)}%`;
 
    const x = cx + (outerRadius * 1.3) * Math.cos(-midAngle * RADIAN);
    const y = cy + (outerRadius * 1.3) * Math.sin(-midAngle * RADIAN);
   
    // Adjust anchor based on quadrant for better placement
    const textAnchor = x > cx ? 'start' : 'end';
   
    return (
      <text
        x={x}
        y={y}
        fill={data.color}
        textAnchor={textAnchor}
        dominantBaseline="central"
        style={{ fontSize: 13, fontWeight: 'bold' }}
      >
        {`${data.name} (${percent})`}
      </text>
    );
  };
 
  return (
    <div className="bg-[#121820] p-4 sm:p-6 rounded-xl shadow-2xl w-full mx-auto border border-[#2b333c] mt-8">
      <h3 className="text-xl font-semibold mb-6 text-white">Tech Usage:</h3>
 
      <div style={{ width: '100%', height: 400 }}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={techData}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius={65}
              outerRadius={120}
              fill="#8884d8"
              // Pie Chart Label Line Added (as requested in the previous turn)
              labelLine={{ stroke: '#9ca3af', strokeWidth: 1 }}
              label={renderCustomizedLabel}
              paddingAngle={2}
            >
              {techData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} stroke={entry.color} />
              ))}
            </Pie>
            <Tooltip content={<CustomPieTooltip />} />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
 
 
const Insights = () => {
  return (
    <div className="min-h-screen bg-white text-black dark:bg-black dark:text-white px-4 sm:px-8 pt-24 pb-20 font-sans">
      <header className="max-w-4xl mx-auto text-center py-10">
        {/* Icon & Subtitle */}
        <div className="flex items-center justify-center space-x-2 mb-2 text-teal-400">
          <HomeIcon className="w-5 h-5" />
          <span className="text-sm font-medium">Insights</span>
        </div>
 
        {/* Main Title */}
        <h1 className="text-4xl sm:text-5xl font-extrabold mb-4 tracking-tight">
          Project Metrics & Tech Usage
        </h1>
 
        {/* Description */}
        <p className="text-gray-400 max-w-xl mx-auto text-base sm:text-lg">
          These insights help you understand sales trends and the technologies powering your build.
        </p>
      </header>
 
      <main className="pt-8 max-w-6xl mx-auto">
        {/* Bar Chart for Sales Data */}
        <RechartsBarChart />
 
        {/* Pie Chart for Tech Usage Data */}
        <RechartsPieChart />
      </main>
    </div>
  );
};
 
export default Insights;
 