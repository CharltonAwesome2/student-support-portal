import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  Area,
  AreaChart,
} from 'recharts';

const COLORS = ['#1a237e', '#ff9800', '#2196f3', '#4caf50', '#f44336', '#8b5cf6'];

// Status Distribution Pie Chart
export const StatusPieChart = ({ data }) => {
  const chartData = [
    { name: 'Pending', value: data.pending || 0 },
    { name: 'Training Completed', value: data.trainingCompleted || 0 },
    { name: 'Appointed', value: data.appointed || 0 },
    { name: 'Rejected', value: data.rejected || 0 },
  ].filter(item => item.value > 0);

  return (
    <ResponsiveContainer width="100%" height={300}>
      <PieChart>
        <Pie
          data={chartData}
          cx="50%"
          cy="50%"
          labelLine={true}
          label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
          outerRadius={100}
          fill="#8884d8"
          dataKey="value"
        >
          {chartData.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip />
        <Legend />
      </PieChart>
    </ResponsiveContainer>
  );
};

// Department Bar Chart
export const DepartmentBarChart = ({ data }) => {
  const chartData = data
    .filter(dept => dept.total > 0)
    .map(dept => ({
      name: dept.name.length > 15 ? dept.name.substring(0, 12) + '...' : dept.name,
      fullName: dept.name,
      Total: dept.total,
      Appointed: dept.appointed,
      Pending: dept.pending,
    }));

  if (chartData.length === 0) {
    return <p style={{ textAlign: 'center', color: '#999', padding: '2rem' }}>No department data available</p>;
  }

  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={chartData}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip 
          formatter={(value, name, props) => {
            return [`${value} applications`, name];
          }}
          labelFormatter={(label) => {
            const item = chartData.find(d => d.name === label);
            return item ? item.fullName : label;
          }}
        />
        <Legend />
        <Bar dataKey="Total" fill="#1a237e" />
        <Bar dataKey="Appointed" fill="#4caf50" />
        <Bar dataKey="Pending" fill="#ff9800" />
      </BarChart>
    </ResponsiveContainer>
  );
};

// Role Bar Chart
export const RoleBarChart = ({ data }) => {
  const chartData = Object.entries(data)
    .map(([role, stats]) => ({
      name: role.length > 15 ? role.substring(0, 12) + '...' : role,
      fullName: role,
      Total: stats.total,
      Appointed: stats.appointed,
      'In Training': stats.inTraining,
    }))
    .filter(item => item.Total > 0);

  if (chartData.length === 0) {
    return <p style={{ textAlign: 'center', color: '#999', padding: '2rem' }}>No role data available</p>;
  }

  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={chartData} layout="vertical">
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis type="number" />
        <YAxis dataKey="name" type="category" width={100} />
        <Tooltip 
          formatter={(value, name) => [`${value}`, name]}
          labelFormatter={(label) => {
            const item = chartData.find(d => d.name === label);
            return item ? item.fullName : label;
          }}
        />
        <Legend />
        <Bar dataKey="Total" fill="#1a237e" />
        <Bar dataKey="Appointed" fill="#4caf50" />
        <Bar dataKey="In Training" fill="#ff9800" />
      </BarChart>
    </ResponsiveContainer>
  );
};

// Trend Line Chart (Monthly)
export const TrendLineChart = ({ data }) => {
  const chartData = data.map(item => ({
    ...item,
    month: item.month || 'Unknown',
  }));

  if (chartData.length === 0) {
    return <p style={{ textAlign: 'center', color: '#999', padding: '2rem' }}>No trend data available</p>;
  }

  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={chartData}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="month" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Line type="monotone" dataKey="applications" stroke="#1a237e" strokeWidth={2} />
        <Line type="monotone" dataKey="appointments" stroke="#4caf50" strokeWidth={2} />
      </LineChart>
    </ResponsiveContainer>
  );
};

// Area Chart for Overview
export const OverviewAreaChart = ({ data }) => {
  const chartData = data.map(item => ({
    ...item,
    month: item.month || 'Unknown',
  }));

  if (chartData.length === 0) {
    return <p style={{ textAlign: 'center', color: '#999', padding: '2rem' }}>No data available</p>;
  }

  return (
    <ResponsiveContainer width="100%" height={300}>
      <AreaChart data={chartData}>
        <defs>
          <linearGradient id="colorApps" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#1a237e" stopOpacity={0.8} />
            <stop offset="95%" stopColor="#1a237e" stopOpacity={0.1} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="month" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Area type="monotone" dataKey="applications" stroke="#1a237e" fillOpacity={1} fill="url(#colorApps)" />
      </AreaChart>
    </ResponsiveContainer>
  );
};