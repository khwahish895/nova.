
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, AreaChart, Area } from 'recharts';

const data = [
  { name: 'Mon', chats: 400, users: 240 },
  { name: 'Tue', chats: 300, users: 139 },
  { name: 'Wed', chats: 200, users: 980 },
  { name: 'Thu', chats: 278, users: 390 },
  { name: 'Fri', chats: 189, users: 480 },
  { name: 'Sat', chats: 239, users: 380 },
  { name: 'Sun', chats: 349, users: 430 },
];

const AdminDashboard: React.FC = () => {
  return (
    <div className="flex-1 flex flex-col h-full bg-slate-50 overflow-y-auto no-scrollbar">
      <header className="p-8 pb-0">
        <h1 className="text-3xl font-bold text-slate-800">Admin Command Center</h1>
        <p className="text-slate-500 mt-1">Real-time system health and user engagement analytics.</p>
      </header>

      <div className="p-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Total Conversations', value: '12.4k', growth: '+12%', color: 'indigo' },
          { label: 'Active Users', value: '1,842', growth: '+5%', color: 'sky' },
          { label: 'Bot Accuracy', value: '98.2%', growth: '+0.5%', color: 'green' },
          { label: 'Avg Response Time', value: '0.8s', growth: '-14%', color: 'amber' }
        ].map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
            <p className="text-sm font-semibold text-slate-500">{stat.label}</p>
            <div className="flex items-end justify-between mt-2">
              <h3 className="text-2xl font-bold text-slate-800">{stat.value}</h3>
              <span className={`text-xs font-bold px-2 py-1 rounded-full ${stat.growth.startsWith('+') ? 'bg-green-50 text-green-600' : 'bg-amber-50 text-amber-600'}`}>
                {stat.growth}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="px-8 grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
          <h3 className="text-lg font-bold text-slate-800 mb-6">User Engagement Trends</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorChats" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}} 
                />
                <Area type="monotone" dataKey="chats" stroke="#4f46e5" fillOpacity={1} fill="url(#colorChats)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
          <h3 className="text-lg font-bold text-slate-800 mb-6">Active vs Total Queries</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <Tooltip 
                  cursor={{fill: '#f8fafc'}}
                  contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}} 
                />
                <Bar dataKey="users" fill="#0ea5e9" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="px-8 pb-8">
        <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex items-center justify-between">
            <h3 className="text-lg font-bold text-slate-800">Recent System Logs</h3>
            <button className="text-sm font-bold text-indigo-600 hover:text-indigo-700">View All</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50 text-slate-500 text-xs font-bold uppercase tracking-wider">
                  <th className="px-6 py-4">Event ID</th>
                  <th className="px-6 py-4">User</th>
                  <th className="px-6 py-4">Action</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-right">Time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {[
                  { id: '#LOG-4829', user: 'alex_dev', action: 'API Retrain Success', status: 'Healthy', time: '2m ago' },
                  { id: '#LOG-4828', user: 'sarah_m', action: 'New User Registered', status: 'Info', time: '14m ago' },
                  { id: '#LOG-4827', user: 'system', action: 'Backup Completed', status: 'Success', time: '1h ago' },
                  { id: '#LOG-4826', user: 'mike_k', action: 'Flagged Query Review', status: 'Warning', time: '3h ago' },
                ].map((row, i) => (
                  <tr key={i} className="text-sm text-slate-600 hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-4 font-mono text-xs">{row.id}</td>
                    <td className="px-6 py-4 font-semibold">{row.user}</td>
                    <td className="px-6 py-4">{row.action}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase
                        ${row.status === 'Healthy' || row.status === 'Success' ? 'bg-green-50 text-green-600' : 
                          row.status === 'Warning' ? 'bg-amber-50 text-amber-600' : 'bg-blue-50 text-blue-600'}`}>
                        {row.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right text-slate-400">{row.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
