import React from 'react';
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const COLORS = ['#ff0000', '#cc0000', '#990000', '#ffffff', '#e5e7eb', '#9ca3af'];

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div style={{
        background: 'rgba(10, 10, 10, 0.95)',
        border: '1px solid rgba(255, 42, 42, 0.2)',
        padding: '12px 16px',
        borderRadius: '2px',
        color: '#fff',
        boxShadow: '0 8px 30px rgba(0,0,0,0.9), 0 0 15px rgba(255,42,42,0.08)',
        fontFamily: "'Space Grotesk', sans-serif"
      }}>
        <p className="label" style={{ fontWeight: 600, letterSpacing: '1px', margin: 0 }}>
          {`${label || payload[0].name} : `}
          <span style={{ color: '#ff2a2a' }}>{payload[0].value}</span>
        </p>
      </div>
    );
  }
  return null;
};

export const CustomBarChart = ({ data, dataKey = "value", nameKey = "name", color = "#ff0000" }) => {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data} margin={{ top: 20, right: 30, left: 0, bottom: 20 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
        <XAxis 
          dataKey={nameKey} 
          stroke="#888888" 
          tick={{ fill: '#888888', fontSize: 11, fontFamily: "'Space Grotesk', sans-serif" }}
          tickLine={false}
          axisLine={false}
        />
        <YAxis 
          stroke="#888888" 
          tick={{ fill: '#888888', fontSize: 11, fontFamily: "'Space Grotesk', sans-serif" }}
          tickLine={false}
          axisLine={false}
        />
        <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255, 42, 42, 0.05)' }} />
        <Bar dataKey={dataKey} fill={color} radius={[2, 2, 0, 0]} animationDuration={2000}>
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
};

export const CustomPieChart = ({ data }) => {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          innerRadius={60}
          outerRadius={100}
          paddingAngle={5}
          dataKey="value"
          animationDuration={2000}
          stroke="rgba(10,10,10,0.8)"
          strokeWidth={2}
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip content={<CustomTooltip />} />
        <Legend wrapperStyle={{ color: '#888888', fontSize: '12px', fontFamily: "'Space Grotesk', sans-serif", letterSpacing: '1px' }} />
      </PieChart>
    </ResponsiveContainer>
  );
};
