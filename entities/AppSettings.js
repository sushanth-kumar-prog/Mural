import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, DollarSign, TrendingUp, RefreshCw, Settings, FileText, BarChart2 } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import StatCard from '@/components/common/StatCard';
import { formatCurrency, getGreeting, formatDate } from '@/utils/formatters';
import { COLORS, EXPENSE_CATEGORY_COLORS, CHART_COLORS, MONTHS } from '@/utils/constants';
import StatusBadge from '@/components/common/StatusBadge';
import EmptyState from '@/components/common/EmptyState';
import { CardSkeleton } from '@/components/common/LoadingSkeleton';
import {
  LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from 'recharts';
import { format, subMonths, startOfMonth, endOfMonth } from 'date-fns';

export default function Dashboard() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [user, setUser] = useState(null);
  const [projects, setProjects] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [team, setTeam] = useState([]);
  const [invoices, setInvoices] = useState([]);

  const loadData = async () => {
    try {
      const [u, p, e, t, inv] = await Promise.all([
        base44.auth.me().catch(() => ({ full_name: 'Admin' })),
        base44.entities.Project.list('-created_date', 50),
        base44.entities.Expense.list('-created_date', 100),
        base44.entities.TeamMember.list(),
        base44.entities.Invoice.list('-created_date', 50),
      ]);
      setUser(u);
      setProjects(p || []);
      setExpenses(e || []);
      setTeam(t || []);
      setInvoices(inv || []);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => { loadData(); }, []);

  const handleRefresh = () => { setRefreshing(true); loadData(); };

  // Compute stats
  const totalRevenue = projects
    .filter(p => p.status === 'Completed')
    .reduce((sum, p) => sum + (p.amount || 0), 0);
  const totalExpenses = expenses.reduce((sum, e) => sum + (e.amount || 0), 0);
  const netProfit = totalRevenue - totalExpenses;
  const activeProjects = projects.filter(p => p.status === 'In Progress').length;

  // Revenue trend - last 6 months
  const revenueTrend = Array.from({ length: 6 }, (_, i) => {
    const d = subMonths(new Date(), 5 - i);
    const monthStr = format(d, 'yyyy-MM');
    const revenue = projects
      .filter(p => p.status === 'Completed' && p.endDate && p.endDate.startsWith(monthStr))
      .reduce((sum, p) => sum + (p.amount || 0), 0);
    return { month: format(d, 'MMM'), revenue };
  });

  // Expense breakdown by category
  const expenseByCategory = Object.entries(
    expenses.reduce((acc, e) => {
      acc[e.category] = (acc[e.category] || 0) + e.amount;
      return acc;
    }, {})
  ).map(([name, value]) => ({ name, value }));

  // Recent 5 projects
  const recentProjects = projects.slice(0, 5);

  const greeting = getGreeting();
  const today = format(new Date(), 'EEEE, dd MMMM yyyy');

  if (loading) {
    return (
      <div className="p-6 space-y-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[0,1,2,3].map(i => <CardSkeleton key={i} />)}
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 lg:p-6 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-primary-text">
            {greeting}, {user?.full_name || 'Admin'} 👋
          </h1>
          <p className="text-sm text-secondary-text mt-1">{today}</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleRefresh}
            className="p-2.5 bg-white border border-border-default rounded-xl hover:bg-surface transition-colors shadow-card"
            disabled={refreshing}
          >
            <RefreshCw size={18} className={`text-secondary-text ${refreshing ? 'animate-spin' : ''}`} />
          </button>
          <button
            onClick={() => navigate('/settings')}
            className="p-2.5 bg-white border border-border-default rounded-xl hover:bg-surface transition-colors shadow-card"
          >
            <Settings size={18} className="text-secondary-text" />
          </button>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4">
        <StatCard label="Total Revenue" value={totalRevenue} icon="💰" gradient="gradient-teal" change={12} changeLabel="From completed projects" />
        <StatCard label="Total Expenses" value={totalExpenses} icon="📊" gradient="gradient-purple" change={5} changeLabel="Materials, tools, transport" />
        <StatCard label="Active Projects" value={activeProjects} icon="🎨" gradient="gradient-pink" isCurrency={false} changeLabel="Currently in progress" />
        <StatCard label="Team Members" value={team.length} icon="👥" gradient="gradient-green" isCurrency={false} changeLabel="Active and available" />
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { label: 'New Project', icon: <Plus size={20} />, color: 'bg-teal', path: '/projects' },
          { label: 'Add Expense', icon: <DollarSign size={20} />, color: 'bg-purple', path: '/finances' },
          { label: 'Invoices', icon: <FileText size={20} />, color: 'bg-pink', path: '/invoices' },
          { label: 'Reports', icon: <BarChart2 size={20} />, color: 'bg-success', path: '/reports' },
        ].map(({ label, icon, color, path }) => (
          <button
            key={label}
            onClick={() => navigate(path)}
            className="flex items-center gap-3 p-4 bg-white rounded-2xl border border-border-default shadow-card hover:shadow-card-md transition-all duration-200 hover:scale-[1.02]"
          >
            <div className={`w-10 h-10 rounded-xl ${color} flex items-center justify-center text-white flex-shrink-0`}>
              {icon}
            </div>
            <span className="text-sm font-semibold text-primary-text">{label}</span>
          </button>
        ))}
      </div>

      {/* Financial Summary */}
      <div className="bg-white rounded-2xl p-5 shadow-card border border-border-default">
        <h2 className="text-base font-bold text-primary-text mb-4">Financial Summary</h2>
        <div className="grid grid-cols-3 gap-4 mb-4">
          <div className="text-center">
            <p className="text-xs text-secondary-text mb-1">Total Revenue</p>
            <p className="text-xl font-bold text-teal">{formatCurrency(totalRevenue)}</p>
          </div>
          <div className="text-center">
            <p className="text-xs text-secondary-text mb-1">Total Expenses</p>
            <p className="text-xl font-bold text-warning">{formatCurrency(totalExpenses)}</p>
          </div>
          <div className="text-center">
            <p className="text-xs text-secondary-text mb-1">Net Profit</p>
            <p className="text-xl font-bold text-success">{formatCurrency(netProfit)}</p>
          </div>
        </div>
        {totalRevenue > 0 && (
          <div>
            <div className="flex justify-between text-xs text-secondary-text mb-1.5">
              <span>Expenses ({Math.round((totalExpenses / totalRevenue) * 100)}%)</span>
              <span>{formatCurrency(totalExpenses)} of {formatCurrency(totalRevenue)}</span>
            </div>
            <div className="h-2.5 bg-surface rounded-full overflow-hidden">
              <div
                className="h-full bg-warning rounded-full transition-all duration-700"
                style={{ width: `${Math.min((totalExpenses / totalRevenue) * 100, 100)}%` }}
              />
            </div>
          </div>
        )}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Revenue Trend Chart */}
        <div className="bg-white rounded-2xl p-5 shadow-card border border-border-default">
          <h2 className="text-base font-bold text-primary-text mb-4">Revenue Trend (Last 6 Months)</h2>
          {revenueTrend.some(d => d.revenue > 0) ? (
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={revenueTrend}>
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#757575' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#757575' }} axisLine={false} tickLine={false} tickFormatter={v => `₹${(v/1000).toFixed(0)}k`} />
                <Tooltip formatter={(v) => [formatCurrency(v), 'Revenue']} contentStyle={{ borderRadius: 12, border: '1px solid #E0E0E0', fontSize: 12 }} />
                <Line type="monotone" dataKey="revenue" stroke="#00D9FF" strokeWidth={2.5} dot={{ fill: '#00D9FF', r: 4 }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-48 flex items-center justify-center text-secondary-text text-sm">
              No revenue data yet. Complete projects to see trends.
            </div>
          )}
        </div>

        {/* Expense Breakdown Chart */}
        <div className="bg-white rounded-2xl p-5 shadow-card border border-border-default">
          <h2 className="text-base font-bold text-primary-text mb-4">Expense Breakdown</h2>
          {expenseByCategory.length > 0 ? (
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie data={expenseByCategory} cx="50%" cy="50%" outerRadius={75} dataKey="value" nameKey="name">
                  {expenseByCategory.map((entry, i) => (
                    <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(v) => formatCurrency(v)} contentStyle={{ borderRadius: 12, border: '1px solid #E0E0E0', fontSize: 12 }} />
                <Legend iconType="circle" wrapperStyle={{ fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-48 flex items-center justify-center text-secondary-text text-sm">
              No expenses logged yet.
            </div>
          )}
        </div>
      </div>

      {/* Recent Projects */}
      <div className="bg-white rounded-2xl p-5 shadow-card border border-border-default">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-bold text-primary-text">Recent Projects</h2>
          <button onClick={() => navigate('/projects')} className="text-sm text-teal font-medium hover:underline">
            View All →
          </button>
        </div>
        {recentProjects.length === 0 ? (
          <EmptyState icon="🎨" title="No projects yet" description="Create your first mural project to get started." />
        ) : (
          <div className="space-y-3">
            {recentProjects.map(project => (
              <div
                key={project.id}
                onClick={() => navigate(`/projects/${project.id}`)}
                className="flex items-center gap-4 p-3 rounded-xl hover:bg-surface transition-colors cursor-pointer border border-border-default"
              >
                <div className="w-10 h-10 rounded-xl bg-teal/10 flex items-center justify-center flex-shrink-0">
                  <span className="text-lg">🎨</span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <p className="font-semibold text-sm text-primary-text truncate">{project.clientName}</p>
                    <StatusBadge status={project.status} />
                  </div>
                  <div className="flex items-center justify-between">
                    <p className="text-xs text-secondary-text truncate">{project.location}</p>
                    <p className="text-sm font-bold text-teal ml-2 flex-shrink-0">{formatCurrency(project.amount)}</p>
                  </div>
                  {project.progress > 0 && (
                    <div className="mt-2 h-1.5 bg-surface rounded-full overflow-hidden">
                      <div className="h-full bg-teal rounded-full" style={{ width: `${project.progress}%` }} />
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}