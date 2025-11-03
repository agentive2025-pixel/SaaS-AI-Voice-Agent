
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts';
import { UsersIcon, MessageCircleIcon, ClockIcon } from './Icons';

const weeklyData = [
  { name: 'Mon', interactions: 400, users: 240 },
  { name: 'Tue', interactions: 300, users: 139 },
  { name: 'Wed', interactions: 200, users: 980 },
  { name: 'Thu', interactions: 278, users: 390 },
  { name: 'Fri', interactions: 189, users: 480 },
  { name: 'Sat', interactions: 239, users: 380 },
  { name: 'Sun', interactions: 349, users: 430 },
];

const monthlyData = [
  { name: 'Jan', resolutionTime: 120 },
  { name: 'Feb', resolutionTime: 110 },
  { name: 'Mar', resolutionTime: 130 },
  { name: 'Apr', resolutionTime: 90 },
  { name: 'May', resolutionTime: 85 },
  { name: 'Jun', resolutionTime: 95 },
];

const StatCard: React.FC<{ icon: React.ReactNode; title: string; value: string; change: string; isUp: boolean }> = ({ icon, title, value, change, isUp }) => (
  <div className="bg-gray-800/50 p-6 rounded-lg border border-gray-700">
    <div className="flex items-center gap-4">
      <div className="bg-gray-700 p-3 rounded-full">{icon}</div>
      <div>
        <p className="text-gray-400 text-sm">{title}</p>
        <p className="text-2xl font-bold text-white">{value}</p>
      </div>
    </div>
    <div className="mt-4 text-sm flex items-center">
      <span className={`font-semibold ${isUp ? 'text-green-400' : 'text-red-400'}`}>{change}</span>
      <span className="text-gray-500 ltr:ml-1 rtl:mr-1">vs last month</span>
    </div>
  </div>
);

export const Dashboard: React.FC = () => {
  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-white">Analytics Dashboard</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard icon={<UsersIcon className="w-6 h-6 text-indigo-400" />} title="Active Users" value="1,204" change="+12.5%" isUp={true} />
        <StatCard icon={<MessageCircleIcon className="w-6 h-6 text-indigo-400" />} title="Total Interactions" value="28,453" change="+8.2%" isUp={true} />
        <StatCard icon={<ClockIcon className="w-6 h-6 text-indigo-400" />} title="Avg. Resolution Time" value="2.4min" change="-3.1%" isUp={false} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-gray-800/50 p-6 rounded-lg border border-gray-700 h-80">
          <h3 className="text-lg font-semibold text-white mb-4">Weekly Interactions</h3>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={weeklyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#4A5568" />
              <XAxis dataKey="name" stroke="#A0AEC0" />
              <YAxis stroke="#A0AEC0" />
              <Tooltip contentStyle={{ backgroundColor: '#1A202C', border: '1px solid #4A5568' }} />
              <Legend />
              <Bar dataKey="interactions" fill="#6366F1" />
              <Bar dataKey="users" fill="#818CF8" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-gray-800/50 p-6 rounded-lg border border-gray-700 h-80">
          <h3 className="text-lg font-semibold text-white mb-4">Monthly Resolution Time (min)</h3>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#4A5568" />
              <XAxis dataKey="name" stroke="#A0AEC0" />
              <YAxis stroke="#A0AEC0" />
              <Tooltip contentStyle={{ backgroundColor: '#1A202C', border: '1px solid #4A5568' }} />
              <Legend />
              <Line type="monotone" dataKey="resolutionTime" stroke="#6366F1" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
