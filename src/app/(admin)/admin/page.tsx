'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  LayoutDashboard, Package, FolderTree, Building2, Image, 
  Files, Users, Settings, FileText, MapPin, MessageSquare,
  BarChart3, Bell, Search, Sun, Moon, Menu, X,
  TrendingUp, Eye, Download, ShoppingBag, Star,
  Activity, Clock, AlertCircle, CheckCircle, ChevronRight
} from 'lucide-react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

const chartData = [
  { month: 'Jan', visitors: 1200, downloads: 400, products: 150 },
  { month: 'Feb', visitors: 1900, downloads: 600, products: 200 },
  { month: 'Mar', visitors: 2300, downloads: 800, products: 250 },
  { month: 'Apr', visitors: 2800, downloads: 1000, products: 350 },
  { month: 'May', visitors: 3400, downloads: 1200, products: 400 },
  { month: 'Jun', visitors: 4200, downloads: 1500, products: 450 },
];

const sidebarItems = [
  { label: 'Dashboard', icon: LayoutDashboard, active: true, count: null },
  { label: 'Products', icon: Package, active: false, count: 156 },
  { label: 'Categories', icon: FolderTree, active: false, count: 10 },
  { label: 'Brands', icon: Building2, active: false, count: 8 },
  { label: 'Banners', icon: Image, active: false, count: 15 },
  { label: 'Media Library', icon: Files, active: false, count: null },
  { label: 'Blog', icon: FileText, active: false, count: 12 },
  { label: 'Pages', icon: Files, active: false, count: 6 },
  { label: 'Representatives', icon: MapPin, active: false, count: 24 },
  { label: 'Forms', icon: MessageSquare, active: false, count: 5 },
  { label: 'Users', icon: Users, active: false, count: 8 },
  { label: 'Settings', icon: Settings, active: false, count: null },
];

const statsCards = [
  { label: 'Total Products', value: '156', change: '+12%', icon: Package, color: 'bg-brand-500' },
  { label: 'Monthly Visitors', value: '4,280', change: '+23%', icon: Eye, color: 'bg-luxury-700' },
  { label: 'Downloads', value: '1,542', change: '+18%', icon: Download, color: 'bg-luxury-900' },
  { label: 'Active Users', value: '8', change: '0%', icon: Users, color: 'bg-brand-600' },
];

export default function AdminDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className="min-h-screen bg-luxury-50 flex">
      {/* Sidebar */}
      <aside className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-white border-r border-luxury-100 transform transition-transform duration-300 lg:transform-none ${
        sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
      }`}>
        <div className="p-6 border-b border-luxury-100">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-luxury-900 flex items-center justify-center">
              <span className="text-white font-display text-lg font-light">H</span>
            </div>
            <div>
              <span className="font-display text-lg font-light tracking-wider text-luxury-900">HÜFEL</span>
              <p className="text-[10px] text-luxury-400 tracking-wider uppercase">Admin Panel</p>
            </div>
          </div>
        </div>

        <nav className="p-4 space-y-1 overflow-y-auto max-h-[calc(100vh-100px)]">
          {sidebarItems.map(item => (
            <button
              key={item.label}
              className={`w-full flex items-center justify-between px-4 py-3 text-sm transition-all duration-200 ${
                item.active 
                  ? 'bg-luxury-900 text-white' 
                  : 'text-luxury-500 hover:bg-luxury-50 hover:text-luxury-900'
              }`}
            >
              <div className="flex items-center gap-3">
                <item.icon className="w-4 h-4" />
                <span>{item.label}</span>
              </div>
              {item.count !== null && (
                <span className={`text-xs px-2 py-0.5 ${
                  item.active ? 'bg-white/20 text-white' : 'bg-luxury-100 text-luxury-500'
                }`}>
                  {item.count}
                </span>
              )}
            </button>
          ))}
        </nav>
      </aside>

      {/* Overlay for mobile sidebar */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/30 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Main Content */}
      <div className="flex-1 min-w-0">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-xl border-b border-luxury-100">
          <div className="px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button onClick={() => setSidebarOpen(true)} className="lg:hidden text-luxury-600">
                <Menu className="w-5 h-5" />
              </button>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-luxury-300" />
                <input
                  type="text"
                  placeholder="Search in admin..."
                  className="w-64 pl-10 pr-4 py-2 text-sm border border-luxury-200 outline-none focus:border-luxury-900 transition-colors bg-luxury-50"
                />
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setDarkMode(!darkMode)}
                className="p-2 text-luxury-500 hover:text-luxury-900 transition-colors"
              >
                {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>
              <button className="relative p-2 text-luxury-500 hover:text-luxury-900 transition-colors">
                <Bell className="w-4 h-4" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
              </button>
              <div className="flex items-center gap-3 pl-3 border-l border-luxury-200">
                <div className="w-8 h-8 bg-luxury-900 flex items-center justify-center">
                  <span className="text-white text-xs font-medium">SA</span>
                </div>
                <div className="hidden sm:block">
                  <p className="text-sm font-medium text-luxury-900">Super Admin</p>
                  <p className="text-xs text-luxury-400">admin@hufel.com</p>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="p-6 space-y-8">
          {/* Welcome */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-2xl font-display font-light text-luxury-900">Welcome back, Alexander</h1>
            <p className="text-sm text-luxury-400 mt-1">Here&apos;s what&apos;s happening with your store today.</p>
          </motion.div>

          {/* Stats Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {statsCards.map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white border border-luxury-100 p-6"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-10 h-10 ${stat.color} flex items-center justify-center`}>
                    <stat.icon className="w-5 h-5 text-white" />
                  </div>
                  <span className={`text-xs font-medium ${
                    stat.change.startsWith('+') ? 'text-green-600' : 'text-luxury-400'
                  }`}>
                    {stat.change}
                  </span>
                </div>
                <p className="text-2xl font-light text-luxury-900">{stat.value}</p>
                <p className="text-xs text-luxury-400 mt-1">{stat.label}</p>
              </motion.div>
            ))}
          </div>

          {/* Charts Row */}
          <div className="grid lg:grid-cols-2 gap-6">
            {/* Visitors Chart */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-white border border-luxury-100 p-6"
            >
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-sm font-medium text-luxury-900">Website Visitors</h3>
                  <p className="text-xs text-luxury-400">Monthly unique visitors</p>
                </div>
                <TrendingUp className="w-4 h-4 text-green-500" />
              </div>
              <ResponsiveContainer width="100%" height={240}>
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="visitorGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#ab8460" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#ab8460" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="month" stroke="#999" fontSize={12} />
                  <YAxis stroke="#999" fontSize={12} />
                  <Tooltip />
                  <Area type="monotone" dataKey="visitors" stroke="#ab8460" fill="url(#visitorGrad)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </motion.div>

            {/* Products & Downloads Chart */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="bg-white border border-luxury-100 p-6"
            >
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-sm font-medium text-luxury-900">Products & Downloads</h3>
                  <p className="text-xs text-luxury-400">Monthly growth</p>
                </div>
                <BarChart3 className="w-4 h-4 text-brand-500" />
              </div>
              <ResponsiveContainer width="100%" height={240}>
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="month" stroke="#999" fontSize={12} />
                  <YAxis stroke="#999" fontSize={12} />
                  <Tooltip />
                  <Bar dataKey="products" fill="#1a1a1a" radius={[2, 2, 0, 0]} />
                  <Bar dataKey="downloads" fill="#ab8460" radius={[2, 2, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </motion.div>
          </div>

          {/* Recent Activity & Quick Actions */}
          <div className="grid lg:grid-cols-2 gap-6">
            {/* Recent Activity */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="bg-white border border-luxury-100 p-6"
            >
              <h3 className="text-sm font-medium text-luxury-900 mb-6">Recent Activity</h3>
              <div className="space-y-4">
                {[
                  { action: 'Product added', detail: 'Symphony Handle Brushed Brass', time: '2 min ago', icon: Package, color: 'text-green-600 bg-green-50' },
                  { action: 'New registration', detail: 'Tehran Representative Office', time: '15 min ago', icon: Users, color: 'text-blue-600 bg-blue-50' },
                  { action: 'Banner updated', detail: 'Hero Banner - Summer Collection', time: '1 hour ago', icon: Image, color: 'text-purple-600 bg-purple-50' },
                  { action: 'Form submission', detail: 'Contact form from Architect', time: '3 hours ago', icon: MessageSquare, color: 'text-brand-600 bg-brand-50' },
                  { action: 'Download requested', detail: 'Catalog PDF - 150 pages', time: '5 hours ago', icon: Download, color: 'text-luxury-600 bg-luxury-50' },
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <div className={`w-8 h-8 ${item.color} flex items-center justify-center shrink-0`}>
                      <item.icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm text-luxury-900">{item.action}</p>
                      <p className="text-xs text-luxury-400 truncate">{item.detail}</p>
                    </div>
                    <span className="text-xs text-luxury-400 whitespace-nowrap ml-auto">{item.time}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Quick Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="bg-white border border-luxury-100 p-6"
            >
              <h3 className="text-sm font-medium text-luxury-900 mb-6">Quick Actions</h3>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: 'Add Product', icon: Package, desc: 'Create new product listing' },
                  { label: 'Upload Media', icon: Image, desc: 'Add images & videos' },
                  { label: 'New Banner', icon: Image, desc: 'Create promotional banner' },
                  { label: 'Add User', icon: Users, desc: 'Invite team member' },
                  { label: 'Blog Post', icon: FileText, desc: 'Write new article' },
                  { label: 'View Reports', icon: BarChart3, desc: 'Analytics dashboard' },
                ].map((action, idx) => (
                  <button
                    key={action.label}
                    className="flex flex-col items-center justify-center p-4 bg-luxury-50 hover:bg-luxury-100 transition-colors border border-luxury-100 text-center"
                  >
                    <action.icon className="w-5 h-5 text-luxury-600 mb-2" />
                    <span className="text-xs font-medium text-luxury-900">{action.label}</span>
                    <span className="text-[10px] text-luxury-400 mt-0.5">{action.desc}</span>
                  </button>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Quick Stats Table */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="bg-white border border-luxury-100 p-6"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-sm font-medium text-luxury-900">Recent Products</h3>
              <button className="text-xs text-brand-600 hover:underline">View All</button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-luxury-100">
                    <th className="text-left py-3 px-4 text-xs text-luxury-400 font-medium tracking-wider uppercase">Product</th>
                    <th className="text-left py-3 px-4 text-xs text-luxury-400 font-medium tracking-wider uppercase">SKU</th>
                    <th className="text-left py-3 px-4 text-xs text-luxury-400 font-medium tracking-wider uppercase">Category</th>
                    <th className="text-left py-3 px-4 text-xs text-luxury-400 font-medium tracking-wider uppercase">Stock</th>
                    <th className="text-left py-3 px-4 text-xs text-luxury-400 font-medium tracking-wider uppercase">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { name: 'Symphony Handle Brushed Brass', sku: 'HF-HL-001', cat: 'Handles', stock: 250, status: 'Active' },
                    { name: 'Essence Pull Matte Black', sku: 'HF-HL-002', cat: 'Handles', stock: 500, status: 'Active' },
                    { name: 'Heritage Knob Polished Chrome', sku: 'HF-HL-003', cat: 'Handles', stock: 350, status: 'Active' },
                    { name: 'Precision Hinge Soft-Close', sku: 'HF-HG-001', cat: 'Hinges', stock: 120, status: 'Active' },
                    { name: 'Quantum Drawer Runner', sku: 'HF-DR-001', cat: 'Drawers', stock: 0, status: 'Out of Stock' },
                  ].map((item, idx) => (
                    <tr key={idx} className="border-b border-luxury-50 hover:bg-luxury-50 transition-colors">
                      <td className="py-3 px-4 text-luxury-900">{item.name}</td>
                      <td className="py-3 px-4 text-luxury-400">{item.sku}</td>
                      <td className="py-3 px-4 text-luxury-500">{item.cat}</td>
                      <td className="py-3 px-4">
                        <span className={item.stock > 0 ? 'text-green-600' : 'text-red-500'}>{item.stock}</span>
                      </td>
                      <td className="py-3 px-4">
                        <span className={`text-xs px-2 py-0.5 ${
                          item.status === 'Active' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'
                        }`}>
                          {item.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
