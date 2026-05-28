import { useState } from 'react';
import { PageLayout } from './PageLayout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Button } from './ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Label } from './ui/label';
import { FileText, Download, Calendar, Filter, TrendingUp, MapPin, AlertCircle, CheckCircle2, FileSpreadsheet, FileType, Sheet } from 'lucide-react';
import { mockPoles, mockPoleTypes, mockRegions, mockZones, mockCircles, mockDivisions } from '../lib/mockData';
// import { toast } from 'sonner@2.0.3';
import { toast } from "sonner";
// import { motion, AnimatePresence } from 'motion/react';
import { motion, AnimatePresence } from "framer-motion";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

interface ReportsModuleProps {
  onBackToDashboard: () => void;
}

type ReportType = 'summary' | 'status' | 'location' | 'maintenance' | 'custom';

export function ReportsModule({ onBackToDashboard }: ReportsModuleProps) {
  const [selectedReport, setSelectedReport] = useState<ReportType>('summary');
  const [filters, setFilters] = useState({
    regionId: '',
    zoneId: '',
    circleId: '',
    divisionId: '',
    startDate: '',
    endDate: ''
  });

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

  const reports = [
    {
      id: 'summary' as ReportType,
      title: 'Summary Report',
      description: 'Overall statistics and summary',
      icon: FileText,
      gradient: 'from-blue-500 to-indigo-600',
      iconBg: 'bg-blue-50',
      iconColor: 'text-blue-600'
    },
    {
      id: 'status' as ReportType,
      title: 'Status Report',
      description: 'Pole conditions and status',
      icon: AlertCircle,
      gradient: 'from-purple-500 to-pink-600',
      iconBg: 'bg-purple-50',
      iconColor: 'text-purple-600'
    },
    {
      id: 'location' as ReportType,
      title: 'Location Report',
      description: 'Geographical distribution',
      icon: MapPin,
      gradient: 'from-green-500 to-emerald-600',
      iconBg: 'bg-green-50',
      iconColor: 'text-green-600'
    },
    {
      id: 'maintenance' as ReportType,
      title: 'Maintenance Report',
      description: 'Poles requiring attention',
      icon: AlertCircle,
      gradient: 'from-orange-500 to-red-600',
      iconBg: 'bg-orange-50',
      iconColor: 'text-orange-600'
    },
    {
      id: 'custom' as ReportType,
      title: 'Custom Report',
      description: 'Generate custom report',
      icon: Filter,
      gradient: 'from-teal-500 to-cyan-600',
      iconBg: 'bg-teal-50',
      iconColor: 'text-teal-600'
    }
  ];

  const handleGenerateReport = () => {
    toast.success(`Generating ${reports.find(r => r.id === selectedReport)?.title}...`);
    setTimeout(() => {
      toast.success('Report generated successfully!');
    }, 1500);
  };

  const handleDownloadReport = (format: 'pdf' | 'excel' | 'csv') => {
    toast.success(`Downloading report as ${format.toUpperCase()}...`);
  };

  // Generate report data based on filters
  const filteredPoles = mockPoles.filter(pole => {
    if (filters.regionId && pole.regionId !== filters.regionId) return false;
    if (filters.zoneId && pole.zoneId !== filters.zoneId) return false;
    if (filters.circleId && pole.circleId !== filters.circleId) return false;
    if (filters.divisionId && pole.divisionId !== filters.divisionId) return false;
    return true;
  });

  const reportData = {
    totalPoles: filteredPoles.length,
    good: filteredPoles.filter(p => p.status === 'Good').length,
    maintenance: filteredPoles.filter(p => p.status === 'Needs Maintenance').length,
    critical: filteredPoles.filter(p => p.status === 'Critical').length,
    replaced: filteredPoles.filter(p => p.status === 'Replaced').length
  };

  // Chart data
  const statusChartData = [
    { name: 'Good', value: reportData.good, color: '#10b981' },
    { name: 'Maintenance', value: reportData.maintenance, color: '#f59e0b' },
    { name: 'Critical', value: reportData.critical, color: '#ef4444' },
    { name: 'Replaced', value: reportData.replaced, color: '#6b7280' }
  ].filter(item => item.value > 0);

  const locationData = mockRegions.map(region => ({
    name: region.name,
    count: filteredPoles.filter(p => p.regionId === region.id).length
  })).filter(item => item.count > 0);

  const downloadOptions = [
    {
      format: 'pdf' as const,
      icon: FileText,
      label: 'PDF Document',
      description: 'Formatted report with charts',
      color: 'text-red-600',
      bg: 'bg-red-50',
      hover: 'hover:bg-red-100'
    },
    {
      format: 'excel' as const,
      icon: FileSpreadsheet,
      label: 'Excel Spreadsheet',
      description: 'Detailed data in Excel format',
      color: 'text-green-600',
      bg: 'bg-green-50',
      hover: 'hover:bg-green-100'
    },
    {
      format: 'csv' as const,
      icon: Sheet,
      label: 'CSV File',
      description: 'Raw data for analysis',
      color: 'text-blue-600',
      bg: 'bg-blue-50',
      hover: 'hover:bg-blue-100'
    }
  ];

  return (
    <PageLayout
      title="Reports"
      description="Generate and download comprehensive reports"
      onBackToDashboard={onBackToDashboard}
    >
      <div className="space-y-6">
        {/* Report Type Selection Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {reports.map((report, index) => {
            const Icon = report.icon;
            const isSelected = selectedReport === report.id;
            return (
              <motion.div
                key={report.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05, duration: 0.3 }}
              >
                <Card
                  className={`cursor-pointer transition-all duration-300 hover:shadow-xl ${
                    isSelected ? 'ring-2 ring-blue-500 shadow-lg' : ''
                  }`}
                  onClick={() => setSelectedReport(report.id)}
                >
                  <CardContent className="p-4">
                    <div className="space-y-3">
                      <div className={`p-3 rounded-xl ${isSelected ? `bg-gradient-to-br ${report.gradient} text-white` : `${report.iconBg} ${report.iconColor}`} transition-all duration-300`}>
                        <Icon className="size-6" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-sm mb-1">{report.title}</h3>
                        <p className="text-xs text-gray-500">{report.description}</p>
                      </div>
                      {isSelected && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="flex items-center gap-1 text-xs text-blue-600"
                        >
                          <CheckCircle2 className="size-3" />
                          <span>Selected</span>
                        </motion.div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Filters Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="lg:col-span-1"
          >
            <Card className="sticky top-4">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg">
                    <Filter className="size-5" />
                  </div>
                  <div>
                    <CardTitle>Report Filters</CardTitle>
                    <CardDescription>Customize your report</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label>Region</Label>
                  <Select
                    value={filters.regionId || undefined}
                    onValueChange={(value) => setFilters({ 
                      ...filters,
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

                <div className="pt-4 border-t">
                  <Button
                    className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700"
                    onClick={handleGenerateReport}
                  >
                    <FileText className="size-4 mr-2" />
                    Generate Report
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Main Report Preview Panel */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="lg:col-span-2 space-y-6"
          >
            {/* Summary Stats */}
            <Card className="bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
              <CardHeader>
                <CardTitle>Report Overview</CardTitle>
                <CardDescription>Quick statistics for selected filters</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition-all"
                  >
                    <p className="text-sm text-gray-600 mb-1">Total Poles</p>
                    <p className="text-3xl font-bold text-gray-900">{reportData.totalPoles}</p>
                  </motion.div>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition-all"
                  >
                    <p className="text-sm text-gray-600 mb-1">Good</p>
                    <p className="text-3xl font-bold text-green-600">{reportData.good}</p>
                  </motion.div>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition-all"
                  >
                    <p className="text-sm text-gray-600 mb-1">Maintenance</p>
                    <p className="text-3xl font-bold text-orange-600">{reportData.maintenance}</p>
                  </motion.div>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition-all"
                  >
                    <p className="text-sm text-gray-600 mb-1">Critical</p>
                    <p className="text-3xl font-bold text-red-600">{reportData.critical}</p>
                  </motion.div>
                </div>
              </CardContent>
            </Card>

            {/* Report Content */}
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedReport}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                <Card>
                  <CardHeader>
                    <CardTitle>{reports.find(r => r.id === selectedReport)?.title}</CardTitle>
                    <CardDescription>
                      {reports.find(r => r.id === selectedReport)?.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* Summary Report */}
                    {selectedReport === 'summary' && (
                      <div className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div>
                            <h4 className="font-semibold mb-4">Status Distribution</h4>
                            <ResponsiveContainer width="100%" height={200}>
                              <PieChart>
                                <Pie
                                  data={statusChartData}
                                  cx="50%"
                                  cy="50%"
                                  outerRadius={70}
                                  fill="#8884d8"
                                  dataKey="value"
                                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                                >
                                  {statusChartData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.color} />
                                  ))}
                                </Pie>
                                <Tooltip />
                              </PieChart>
                            </ResponsiveContainer>
                          </div>
                          <div>
                            <h4 className="font-semibold mb-4">By Location</h4>
                            <ResponsiveContainer width="100%" height={200}>
                              <BarChart data={locationData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                                <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                                <YAxis tick={{ fontSize: 11 }} />
                                <Tooltip />
                                <Bar dataKey="count" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                              </BarChart>
                            </ResponsiveContainer>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Status Report */}
                    {selectedReport === 'status' && (
                      <div className="space-y-3">
                        <motion.div
                          whileHover={{ scale: 1.02 }}
                          className="flex justify-between items-center p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border border-green-100"
                        >
                          <span className="font-medium text-green-800 flex items-center gap-2">
                            <CheckCircle2 className="size-5" />
                            Good Condition
                          </span>
                          <span className="text-2xl font-bold text-green-900">{reportData.good}</span>
                        </motion.div>
                        <motion.div
                          whileHover={{ scale: 1.02 }}
                          className="flex justify-between items-center p-4 bg-gradient-to-r from-orange-50 to-amber-50 rounded-xl border border-orange-100"
                        >
                          <span className="font-medium text-orange-800 flex items-center gap-2">
                            <AlertCircle className="size-5" />
                            Needs Maintenance
                          </span>
                          <span className="text-2xl font-bold text-orange-900">{reportData.maintenance}</span>
                        </motion.div>
                        <motion.div
                          whileHover={{ scale: 1.02 }}
                          className="flex justify-between items-center p-4 bg-gradient-to-r from-red-50 to-rose-50 rounded-xl border border-red-100"
                        >
                          <span className="font-medium text-red-800 flex items-center gap-2">
                            <AlertCircle className="size-5" />
                            Critical
                          </span>
                          <span className="text-2xl font-bold text-red-900">{reportData.critical}</span>
                        </motion.div>
                      </div>
                    )}

                    {/* Maintenance Report */}
                    {selectedReport === 'maintenance' && (
                      <div>
                        <h4 className="font-semibold mb-4 flex items-center gap-2 text-orange-600">
                          <AlertCircle className="size-5" />
                          Poles Requiring Attention
                        </h4>
                        <div className="space-y-2 max-h-96 overflow-y-auto">
                          {filteredPoles
                            .filter(p => p.status === 'Needs Maintenance' || p.status === 'Critical')
                            .map((pole, index) => (
                              <motion.div
                                key={pole.id}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.05 }}
                                whileHover={{ scale: 1.01 }}
                                className="flex justify-between items-center p-3 border rounded-lg hover:shadow-md transition-all"
                              >
                                <div>
                                  <span className="font-medium">{pole.poleId}</span>
                                  <p className="text-sm text-gray-600">{pole.description}</p>
                                </div>
                                <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                                  pole.status === 'Critical' 
                                    ? 'bg-red-100 text-red-800' 
                                    : 'bg-orange-100 text-orange-800'
                                }`}>
                                  {pole.status}
                                </span>
                              </motion.div>
                            ))}
                        </div>
                      </div>
                    )}

                    {/* Location Report */}
                    {selectedReport === 'location' && (
                      <div>
                        <h4 className="font-semibold mb-4 flex items-center gap-2 text-green-600">
                          <MapPin className="size-5" />
                          Geographical Distribution
                        </h4>
                        <div className="space-y-3">
                          {mockRegions.map((region, index) => {
                            const count = filteredPoles.filter(p => p.regionId === region.id).length;
                            if (count === 0) return null;
                            const percentage = (count / reportData.totalPoles) * 100;
                            return (
                              <motion.div
                                key={region.id}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.05 }}
                                whileHover={{ scale: 1.02 }}
                                className="p-4 border rounded-lg hover:shadow-md transition-all"
                              >
                                <div className="flex justify-between items-center mb-2">
                                  <span className="font-medium">{region.name}</span>
                                  <span className="text-lg font-bold">{count}</span>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-2">
                                  <div 
                                    className="bg-gradient-to-r from-green-500 to-emerald-600 h-2 rounded-full transition-all duration-500"
                                    style={{ width: `${percentage}%` }}
                                  />
                                </div>
                                <p className="text-xs text-gray-500 mt-1">{percentage.toFixed(1)}% of total</p>
                              </motion.div>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {/* Custom Report */}
                    {selectedReport === 'custom' && (
                      <div className="text-center py-8">
                        <div className="inline-flex p-4 bg-teal-50 rounded-full mb-4">
                          <Filter className="size-8 text-teal-600" />
                        </div>
                        <h4 className="font-semibold mb-2">Custom Report Builder</h4>
                        <p className="text-gray-600 mb-4">
                          Use the filters on the left to customize your report, then click Generate to create your custom report.
                        </p>
                        <p className="text-sm text-gray-500">
                          Currently showing data for {reportData.totalPoles} poles based on your filter selection.
                        </p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            </AnimatePresence>

            {/* Download Options */}
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                    <Download className="size-5" />
                  </div>
                  <div>
                    <CardTitle>Download Report</CardTitle>
                    <CardDescription>Choose your preferred format</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {downloadOptions.map((option, index) => {
                    const Icon = option.icon;
                    return (
                      <motion.button
                        key={option.format}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleDownloadReport(option.format)}
                        className={`p-4 rounded-xl border-2 ${option.bg} border-gray-200 ${option.hover} transition-all text-left`}
                      >
                        <Icon className={`size-8 ${option.color} mb-3`} />
                        <h4 className="font-semibold mb-1">{option.label}</h4>
                        <p className="text-xs text-gray-600">{option.description}</p>
                      </motion.button>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </PageLayout>
  );
}
