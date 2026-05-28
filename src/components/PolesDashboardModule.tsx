import { useState } from 'react';
import { PageLayout } from './PageLayout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Label } from './ui/label';
import { Button } from './ui/button';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, PieChart, Pie, Cell, ResponsiveContainer, LineChart, Line, AreaChart, Area } from 'recharts';
import { mockPoles, mockPoleTypes, mockRegions, mockZones, mockCircles, mockDivisions } from '../lib/mockData';
import { Radio, AlertTriangle, CheckCircle, RefreshCw, TrendingUp, Zap, Activity, BarChart3, PieChart as PieChartIcon, Filter, X } from 'lucide-react';
// import { motion, AnimatePresence } from 'motion/react';
import { motion, AnimatePresence } from "framer-motion";


interface PolesDashboardModuleProps {
  onBackToDashboard: () => void;
}

export function PolesDashboardModule({ onBackToDashboard }: PolesDashboardModuleProps) {
  const [filters, setFilters] = useState({
    regionId: '',
    zoneId: '',
    circleId: '',
    divisionId: ''
  });
  const [showFilters, setShowFilters] = useState(false);

  const filteredZones = mockZones.filter(z => !filters.regionId || z.regionId === filters.regionId);
  const filteredCircles = mockCircles.filter(c => 
    (!filters.regionId || c.regionId === filters.regionId) &&
    (!filters.zoneId || c.zoneId === filters.zoneId)
  );
  const filteredDivisions = mockDivisions.filter(d => 
    (!filters.regionId || d.regionId === filters.regionId) &&
    (!filters.zoneId || d.zoneId === filters.zoneId) &&
    (!filters.circleId || d.circleId === filters.circleId)
  );

  const filteredPoles = mockPoles.filter(pole => {
    if (filters.regionId && pole.regionId !== filters.regionId) return false;
    if (filters.zoneId && pole.zoneId !== filters.zoneId) return false;
    if (filters.circleId && pole.circleId !== filters.circleId) return false;
    if (filters.divisionId && pole.divisionId !== filters.divisionId) return false;
    return true;
  });

  const clearFilters = () => {
    setFilters({
      regionId: '',
      zoneId: '',
      circleId: '',
      divisionId: ''
    });
  };

  const hasActiveFilters = filters.regionId || filters.zoneId || filters.circleId || filters.divisionId;

  // Calculate statistics
  const totalPoles = filteredPoles.length;
  
  const statusCounts = {
    good: filteredPoles.filter(p => p.status === 'Good').length,
    maintenance: filteredPoles.filter(p => p.status === 'Needs Maintenance').length,
    critical: filteredPoles.filter(p => p.status === 'Critical').length,
    replaced: filteredPoles.filter(p => p.status === 'Replaced').length
  };

  // Data for pole type chart
  const poleTypeData = mockPoleTypes.map(pt => ({
    name: pt.name,
    count: filteredPoles.filter(p => p.poleTypeId === pt.id).length,
    color: pt.color
  })).filter(item => item.count > 0);

  // Data for status pie chart
  const statusData = [
    { name: 'Good', value: statusCounts.good, color: '#10b981' },
    { name: 'Maintenance', value: statusCounts.maintenance, color: '#f59e0b' },
    { name: 'Critical', value: statusCounts.critical, color: '#ef4444' },
    { name: 'Replaced', value: statusCounts.replaced, color: '#6b7280' }
  ].filter(item => item.value > 0);

  // Mock trend data
  const trendData = [
    { month: 'Jan', total: 45, good: 35, maintenance: 7, critical: 3 },
    { month: 'Feb', total: 52, good: 40, maintenance: 9, critical: 3 },
    { month: 'Mar', total: 61, good: 48, maintenance: 10, critical: 3 },
    { month: 'Apr', total: 70, good: 55, maintenance: 11, critical: 4 },
    { month: 'May', total: 78, good: 61, maintenance: 13, critical: 4 },
    { month: 'Jun', total: totalPoles, good: statusCounts.good, maintenance: statusCounts.maintenance, critical: statusCounts.critical }
  ];

  const stats = [
    {
      label: 'Total Poles',
      value: totalPoles,
      icon: Radio,
      gradient: 'from-blue-500 to-indigo-600',
      iconBg: 'bg-blue-50',
      iconColor: 'text-blue-600',
      change: '+12%',
      trend: 'up'
    },
    {
      label: 'Good Condition',
      value: statusCounts.good,
      icon: CheckCircle,
      gradient: 'from-green-500 to-emerald-600',
      iconBg: 'bg-green-50',
      iconColor: 'text-green-600',
      change: '+8%',
      trend: 'up'
    },
    {
      label: 'Needs Maintenance',
      value: statusCounts.maintenance,
      icon: AlertTriangle,
      gradient: 'from-orange-500 to-amber-600',
      iconBg: 'bg-orange-50',
      iconColor: 'text-orange-600',
      change: '+3%',
      trend: 'up'
    },
    {
      label: 'Critical',
      value: statusCounts.critical,
      icon: AlertTriangle,
      gradient: 'from-red-500 to-rose-600',
      iconBg: 'bg-red-50',
      iconColor: 'text-red-600',
      change: '-2%',
      trend: 'down'
    }
  ];

  return (
    <PageLayout
      title="Poles Dashboard"
      description="Analytics and insights about your electric poles"
      onBackToDashboard={onBackToDashboard}
    >
      <div className="space-y-6">
        {/* Filter Bar */}
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <Card className="border-2 border-blue-100 bg-gradient-to-r from-blue-50 to-indigo-50">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-500 text-white rounded-lg">
                    <Filter className="size-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Filters</h3>
                    <p className="text-sm text-gray-600">
                      {hasActiveFilters ? 'Active filters applied' : 'No filters applied'}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {hasActiveFilters && (
                    <Button variant="outline" size="sm" onClick={clearFilters}>
                      <X className="size-4 mr-2" />
                      Clear Filters
                    </Button>
                  )}
                  <Button
                    variant="default"
                    size="sm"
                    onClick={() => setShowFilters(!showFilters)}
                  >
                    {showFilters ? 'Hide' : 'Show'} Filters
                  </Button>
                </div>
              </div>

              <AnimatePresence>
                {showFilters && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-4 pt-4 border-t border-blue-200">
                      <div>
                        <Label>Region</Label>
                        <Select
                          value={filters.regionId || undefined}
                          onValueChange={(value) => setFilters({ 
                            regionId: value, 
                            zoneId: '', 
                            circleId: '', 
                            divisionId: '' 
                          })}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="All Regions" />
                          </SelectTrigger>
                          <SelectContent>
                            {mockRegions.map(r => (
                              <SelectItem key={r.id} value={r.id}>
                                {r.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <Label>Zone</Label>
                        <Select
                          value={filters.zoneId || undefined}
                          onValueChange={(value) => setFilters({ 
                            ...filters, 
                            zoneId: value, 
                            circleId: '', 
                            divisionId: '' 
                          })}
                          disabled={!filters.regionId}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="All Zones" />
                          </SelectTrigger>
                          <SelectContent>
                            {filteredZones.map(z => (
                              <SelectItem key={z.id} value={z.id}>
                                {z.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <Label>Circle</Label>
                        <Select
                          value={filters.circleId || undefined}
                          onValueChange={(value) => setFilters({ 
                            ...filters, 
                            circleId: value, 
                            divisionId: '' 
                          })}
                          disabled={!filters.zoneId}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="All Circles" />
                          </SelectTrigger>
                          <SelectContent>
                            {filteredCircles.map(c => (
                              <SelectItem key={c.id} value={c.id}>
                                {c.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <Label>Division</Label>
                        <Select
                          value={filters.divisionId || undefined}
                          onValueChange={(value) => setFilters({ ...filters, divisionId: value })}
                          disabled={!filters.circleId}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="All Divisions" />
                          </SelectTrigger>
                          <SelectContent>
                            {filteredDivisions.map(d => (
                              <SelectItem key={d.id} value={d.id}>
                                {d.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </CardContent>
          </Card>
        </motion.div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
              >
                <Card className="relative overflow-hidden group hover:shadow-xl transition-all duration-300 border-0">
                  <div className={`absolute inset-0 bg-gradient-to-br ${stat.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
                  <CardContent className="p-6 relative">
                    <div className="flex items-start justify-between mb-4">
                      <div className={`p-3 rounded-xl ${stat.iconBg} ${stat.iconColor} group-hover:bg-white/20 group-hover:text-white transition-all duration-300`}>
                        <Icon className="size-6" />
                      </div>
                      <div className={`text-xs px-2 py-1 rounded-full ${stat.trend === 'up' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'} group-hover:bg-white/20 group-hover:text-white transition-all duration-300`}>
                        {stat.change}
                      </div>
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm text-gray-600 group-hover:text-white/80 transition-colors">
                        {stat.label}
                      </p>
                      <p className="text-3xl font-bold text-gray-900 group-hover:text-white transition-colors">
                        {stat.value}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Pole Types Bar Chart */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            <Card className="hover:shadow-xl transition-shadow duration-300">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-purple-50 text-purple-600 rounded-lg">
                      <BarChart3 className="size-5" />
                    </div>
                    <div>
                      <CardTitle>Poles by Type</CardTitle>
                      <CardDescription>Distribution across pole types</CardDescription>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={poleTypeData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis 
                      dataKey="name" 
                      angle={-45} 
                      textAnchor="end" 
                      height={100}
                      tick={{ fontSize: 12 }}
                    />
                    <YAxis tick={{ fontSize: 12 }} />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'white', 
                        border: '1px solid #e5e7eb',
                        borderRadius: '8px',
                        boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                      }}
                    />
                    <Bar dataKey="count" radius={[8, 8, 0, 0]}>
                      {poleTypeData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </motion.div>

          {/* Status Pie Chart */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
          >
            <Card className="hover:shadow-xl transition-shadow duration-300">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-pink-50 text-pink-600 rounded-lg">
                      <PieChartIcon className="size-5" />
                    </div>
                    <div>
                      <CardTitle>Status Distribution</CardTitle>
                      <CardDescription>Overall pole health status</CardDescription>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={statusData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                      outerRadius={90}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {statusData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'white', 
                        border: '1px solid #e5e7eb',
                        borderRadius: '8px',
                        boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </motion.div>

          {/* Trend Line Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="lg:col-span-2"
          >
            <Card className="hover:shadow-xl transition-shadow duration-300">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-teal-50 text-teal-600 rounded-lg">
                      <TrendingUp className="size-5" />
                    </div>
                    <div>
                      <CardTitle>6-Month Trend Analysis</CardTitle>
                      <CardDescription>Pole installation and status over time</CardDescription>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={trendData}>
                    <defs>
                      <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="colorGood" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="colorMaintenance" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                    <YAxis tick={{ fontSize: 12 }} />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'white', 
                        border: '1px solid #e5e7eb',
                        borderRadius: '8px',
                        boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                      }}
                    />
                    <Legend />
                    <Area type="monotone" dataKey="total" stroke="#3b82f6" fillOpacity={1} fill="url(#colorTotal)" name="Total Poles" />
                    <Area type="monotone" dataKey="good" stroke="#10b981" fillOpacity={1} fill="url(#colorGood)" name="Good" />
                    <Area type="monotone" dataKey="maintenance" stroke="#f59e0b" fillOpacity={1} fill="url(#colorMaintenance)" name="Maintenance" />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Detailed Breakdown */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
        >
          <Card className="hover:shadow-xl transition-shadow duration-300">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg">
                  <Activity className="size-5" />
                </div>
                <div>
                  <CardTitle>Detailed Analysis</CardTitle>
                  <CardDescription>Comprehensive breakdown by type and status</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold mb-4 flex items-center gap-2">
                    <Zap className="size-4 text-purple-600" />
                    Pole Type Breakdown
                  </h3>
                  <div className="space-y-3">
                    {poleTypeData.map(pt => (
                      <motion.div
                        key={pt.name}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        whileHover={{ scale: 1.02 }}
                        className="flex justify-between items-center p-3 bg-gradient-to-r from-gray-50 to-white rounded-lg border border-gray-100 hover:border-gray-200 hover:shadow-md transition-all duration-300"
                      >
                        <div className="flex items-center gap-3">
                          <div 
                            className="size-4 rounded-full shadow-sm"
                            style={{ backgroundColor: pt.color }}
                          />
                          <span className="font-medium text-gray-700">{pt.name}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-gray-900">{pt.count}</span>
                          <span className="text-xs text-gray-500">poles</span>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold mb-4 flex items-center gap-2">
                    <Activity className="size-4 text-blue-600" />
                    Status Summary
                  </h3>
                  <div className="space-y-3">
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      whileHover={{ scale: 1.02 }}
                      className="flex justify-between items-center p-3 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-100 hover:border-green-200 hover:shadow-md transition-all duration-300"
                    >
                      <span className="text-green-800 font-medium flex items-center gap-2">
                        <CheckCircle className="size-4" />
                        Good Condition
                      </span>
                      <span className="text-green-900 font-bold">{statusCounts.good}</span>
                    </motion.div>
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 }}
                      whileHover={{ scale: 1.02 }}
                      className="flex justify-between items-center p-3 bg-gradient-to-r from-orange-50 to-amber-50 rounded-lg border border-orange-100 hover:border-orange-200 hover:shadow-md transition-all duration-300"
                    >
                      <span className="text-orange-800 font-medium flex items-center gap-2">
                        <AlertTriangle className="size-4" />
                        Needs Maintenance
                      </span>
                      <span className="text-orange-900 font-bold">{statusCounts.maintenance}</span>
                    </motion.div>
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2 }}
                      whileHover={{ scale: 1.02 }}
                      className="flex justify-between items-center p-3 bg-gradient-to-r from-red-50 to-rose-50 rounded-lg border border-red-100 hover:border-red-200 hover:shadow-md transition-all duration-300"
                    >
                      <span className="text-red-800 font-medium flex items-center gap-2">
                        <AlertTriangle className="size-4" />
                        Critical
                      </span>
                      <span className="text-red-900 font-bold">{statusCounts.critical}</span>
                    </motion.div>
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 }}
                      whileHover={{ scale: 1.02 }}
                      className="flex justify-between items-center p-3 bg-gradient-to-r from-gray-50 to-slate-50 rounded-lg border border-gray-100 hover:border-gray-200 hover:shadow-md transition-all duration-300"
                    >
                      <span className="text-gray-800 font-medium flex items-center gap-2">
                        <RefreshCw className="size-4" />
                        Replaced
                      </span>
                      <span className="text-gray-900 font-bold">{statusCounts.replaced}</span>
                    </motion.div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </PageLayout>
  );
}
