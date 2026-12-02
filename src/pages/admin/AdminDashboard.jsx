
import { useNavigate } from "react-router-dom";
import { motion } from "motion/react";

import {
  Users,
  UserCheck,
  ArrowLeftRight,
  Wallet,
  ArrowUpRight,
  ArrowRight,
  Activity,
  ShieldCheck,
  Clock3,
  TrendingUp,
} from "lucide-react";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  BarChart,
  Bar,
} from "recharts";

import StatCard from "../../components/StatCard";
import AnimatedCard from "../../components/AnimatedCard";
import AnimatedButton from "../../components/AnimatedButton";

import "./AdminDashboard.css";

// DEMO DATA — Replace with Supabase data later.
const registrationData = [
  { month: "Jun", users: 35 },
  { month: "Jul", users: 52 },
  { month: "Aug", users: 68 },
  { month: "Sep", users: 84 },
  { month: "Oct", users: 105 },
  { month: "Nov", users: 128 },
];

const transactionData = [
  { day: "Mon", transactions: 120 },
  { day: "Tue", transactions: 180 },
  { day: "Wed", transactions: 145 },
  { day: "Thu", transactions: 220 },
  { day: "Fri", transactions: 195 },
  { day: "Sat", transactions: 260 },
  { day: "Sun", transactions: 175 },
];

const recentUsers = [
  {
    id: 1,
    name: "Ananya Sharma",
    email: "ananya@example.com",
    date: "Today",
    status: "Active",
    initials: "AS",
  },
  {
    id: 2,
    name: "Rahul Kumar",
    email: "rahul@example.com",
    date: "Yesterday",
    status: "Active",
    initials: "RK",
  },
  {
    id: 3,
    name: "Priya Reddy",
    email: "priya@example.com",
    date: "Nov 27",
    status: "Active",
    initials: "PR",
  },
  {
    id: 4,
    name: "Arjun Rao",
    email: "arjun@example.com",
    date: "Nov 26",
    status: "Pending",
    initials: "AR",
  },
];

const activities = [
  {
    id: 1,
    title: "New user registered",
    description: "Ananya Sharma created an account.",
    time: "10 minutes ago",
    icon: Users,
  },
  {
    id: 2,
    title: "Transaction activity",
    description: "Platform transaction volume increased.",
    time: "35 minutes ago",
    icon: ArrowLeftRight,
  },
  {
    id: 3,
    title: "System security",
    description: "Routine security check completed.",
    time: "1 hour ago",
    icon: ShieldCheck,
  },
  {
    id: 4,
    title: "New account activity",
    description: "A user added a financial account.",
    time: "2 hours ago",
    icon: Wallet,
  },
];

function AdminDashboard() {
  const navigate = useNavigate();

  const stats = [
    {
      title: "Total Users",
      value: "1,284",
      change: "+12.8%",
      trend: "up",
      description: "Compared with last month",
      icon: Users,
    },
    {
      title: "Active Users",
      value: "1,096",
      change: "+8.4%",
      trend: "up",
      description: "Currently active accounts",
      icon: UserCheck,
    },
    {
      title: "Total Transactions",
      value: "18,642",
      change: "+16.2%",
      trend: "up",
      description: "Transactions recorded",
      icon: ArrowLeftRight,
    },
    {
      title: "Transaction Volume",
      value: "₹24.8L",
      change: "+10.5%",
      trend: "up",
      description: "Total recorded transaction value",
      icon: Wallet,
    },
  ];

  return (
    <div className="admin-dashboard">

      {/* Welcome Header */}
      <motion.div
        className="admin-dashboard-header"
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div>
          <span className="admin-dashboard-eyebrow">
            ADMINISTRATION / OVERVIEW
          </span>

          <h1>Platform Overview</h1>

          <p>
            Monitor your EXPENSA platform and manage
            your growing user community.
          </p>
        </div>

        <div className="admin-dashboard-header-actions">
          <span className="admin-live-indicator">
            <span />
            Dashboard Overview
          </span>

          <AnimatedButton
            variant="primary"
            size="medium"
            icon={<Users size={17} />}
            onClick={() => navigate("/admin/users")}
          >
            Manage Users
          </AnimatedButton>
        </div>
      </motion.div>

      {/* Statistics */}
      <section className="admin-stats-grid">
        {stats.map((stat, index) => (
          <StatCard
            key={stat.title}
            title={stat.title}
            value={stat.value}
            change={stat.change}
            trend={stat.trend}
            description={stat.description}
            icon={stat.icon}
            delay={index * 0.08}
          />
        ))}
      </section>

      {/* Charts */}
      <section className="admin-charts-grid">

        {/* User Registration Chart */}
        <AnimatedCard className="admin-chart-card" delay={0.1}>
          <div className="admin-section-heading">
            <div>
              <span className="admin-section-eyebrow">
                USER GROWTH
              </span>
              <h2>Registration Overview</h2>
              <p>Monthly user registration trend</p>
            </div>

            <span className="admin-chart-icon">
              <TrendingUp size={19} />
            </span>
          </div>

          <div className="admin-chart-area">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={registrationData}
                margin={{ top: 15, right: 10, left: -20, bottom: 0 }}
              >
                <defs>
                  <linearGradient
                    id="userGrowthGradient"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop
                      offset="0%"
                      stopColor="#238567"
                      stopOpacity={0.3}
                    />
                    <stop
                      offset="95%"
                      stopColor="#238567"
                      stopOpacity={0}
                    />
                  </linearGradient>
                </defs>

                <CartesianGrid
                  stroke="#e9eee8"
                  strokeDasharray="4 4"
                  vertical={false}
                />

                <XAxis
                  dataKey="month"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#89958e", fontSize: 12 }}
                  dy={10}
                />

                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#89958e", fontSize: 11 }}
                />

                <Tooltip
                  contentStyle={{
                    borderRadius: "12px",
                    border: "1px solid #e5ebe5",
                    boxShadow: "0 8px 25px rgba(0,0,0,0.07)",
                  }}
                />

                <Area
                  type="monotone"
                  dataKey="users"
                  name="New users"
                  stroke="#238567"
                  strokeWidth={3}
                  fill="url(#userGrowthGradient)"
                  activeDot={{ r: 6 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </AnimatedCard>

        {/* Transaction Chart */}
        <AnimatedCard className="admin-chart-card" delay={0.2}>
          <div className="admin-section-heading">
            <div>
              <span className="admin-section-eyebrow">
                PLATFORM ACTIVITY
              </span>
              <h2>Transaction Activity</h2>
              <p>Weekly transaction count</p>
            </div>

            <span className="admin-chart-icon">
              <Activity size={19} />
            </span>
          </div>

          <div className="admin-chart-area">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={transactionData}
                margin={{ top: 15, right: 5, left: -20, bottom: 0 }}
              >
                <CartesianGrid
                  stroke="#e9eee8"
                  strokeDasharray="4 4"
                  vertical={false}
                />

                <XAxis
                  dataKey="day"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#89958e", fontSize: 12 }}
                  dy={10}
                />

                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#89958e", fontSize: 11 }}
                />

                <Tooltip
                  cursor={{ fill: "rgba(35,133,103,0.07)" }}
                  contentStyle={{
                    borderRadius: "12px",
                    border: "1px solid #e5ebe5",
                  }}
                />

                <Bar
                  dataKey="transactions"
                  name="Transactions"
                  fill="#238567"
                  radius={[6, 6, 0, 0]}
                  maxBarSize={34}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </AnimatedCard>

      </section>

      {/* Lower Dashboard */}
      <section className="admin-bottom-grid">

        {/* Recent Users */}
        <AnimatedCard className="admin-users-card" delay={0.25}>
          <div className="admin-section-heading">
            <div>
              <span className="admin-section-eyebrow">
                COMMUNITY
              </span>
              <h2>Recently Registered Users</h2>
              <p>Latest accounts on your platform</p>
            </div>

            <button
              type="button"
              className="admin-view-all"
              onClick={() => navigate("/admin/users")}
            >
              View all <ArrowUpRight size={15} />
            </button>
          </div>

          <div className="admin-users-list">
            {recentUsers.map((user, index) => (
              <motion.div
                key={user.id}
                className="admin-user-row"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.07 }}
              >
                <div className="admin-user-avatar">
                  {user.initials}
                </div>

                <div className="admin-user-details">
                  <strong>{user.name}</strong>
                  <span>{user.email}</span>
                </div>

                <div className="admin-user-meta">
                  <span
                    className={`admin-user-status ${
                      user.status === "Active"
                        ? "status-active"
                        : "status-pending"
                    }`}
                  >
                    {user.status}
                  </span>

                  <small>{user.date}</small>
                </div>
              </motion.div>
            ))}
          </div>

          <button
            type="button"
            className="admin-users-footer"
            onClick={() => navigate("/admin/users")}
          >
            Explore user management
            <ArrowRight size={16} />
          </button>
        </AnimatedCard>

        {/* Activity Feed */}
        <AnimatedCard className="admin-activity-card" delay={0.3}>
          <div className="admin-section-heading">
            <div>
              <span className="admin-section-eyebrow">
                SYSTEM MONITOR
              </span>
              <h2>Recent Activity</h2>
              <p>Latest platform events</p>
            </div>

            <span className="admin-chart-icon">
              <Clock3 size={19} />
            </span>
          </div>

          <div className="admin-activity-list">
            {activities.map((activity, index) => {
              const Icon = activity.icon;

              return (
                <motion.div
                  key={activity.id}
                  className="admin-activity-item"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.08 }}
                >
                  <div className="admin-activity-icon">
                    <Icon size={17} />
                  </div>

                  <div className="admin-activity-details">
                    <strong>{activity.title}</strong>
                    <p>{activity.description}</p>
                    <span>{activity.time}</span>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <div className="admin-activity-footer">
            <ShieldCheck size={16} />
            Platform monitoring overview
          </div>
        </AnimatedCard>

      </section>

      {/* Quick Actions */}
      <AnimatedCard className="admin-quick-actions" delay={0.35}>
        <div>
          <span className="admin-section-eyebrow">
            QUICK ACCESS
          </span>
          <h2>Manage your platform</h2>
          <p>Jump directly to important administration tools.</p>
        </div>

        <div className="admin-quick-action-buttons">
          <button
            type="button"
            onClick={() => navigate("/admin/users")}
          >
            <Users size={17} />
            User Management
            <ArrowUpRight size={15} />
          </button>

          <button
            type="button"
            onClick={() => navigate("/admin/reports")}
          >
            <TrendingUp size={17} />
            System Reports
            <ArrowUpRight size={15} />
          </button>

          <button
            type="button"
            onClick={() => navigate("/admin/settings")}
          >
            <ShieldCheck size={17} />
            Admin Settings
            <ArrowUpRight size={15} />
          </button>
        </div>
      </AnimatedCard>

      <p className="admin-dashboard-disclaimer">
        <ShieldCheck size={14} />
        Dashboard figures are sample demonstration data until Supabase integration.
      </p>

    </div>
  );
}

export default AdminDashboard;
