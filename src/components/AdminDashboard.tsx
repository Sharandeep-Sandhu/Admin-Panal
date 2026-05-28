import { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { 
  Settings, 
  FileEdit, 
  BarChart3, 
  Cable, 
  Eye, 
  FileText, 
  CheckSquare,
  LogOut,
  Zap,
  Users,
  Radio,
  TrendingUp,
  AlertTriangle,
  Activity
} from 'lucide-react';
import { logout, getCurrentUser } from '../lib/auth';
// import { motion } from 'motion/react';
import { motion, AnimatePresence } from "framer-motion";


type AdminView = 'dashboard' | 'manage' | 'dataEntry' | 'polesDashboard' | 'connectPoles' | 'viewPoles' | 'reports' | 'approval';

interface AdminDashboardProps {
  onLogout: () => void;
  onNavigate: (view: AdminView) => void;
}

export function AdminDashboard({ onLogout, onNavigate }: AdminDashboardProps) {
  const user = getCurrentUser();

  const handleLogout = () => {
    logout();
    onLogout();
  };

  const menuItems = [
    { 
      id: 'manage' as AdminView, 
      icon: Settings, 
      title: 'Manage', 
      description: 'User, pole types, regions, zones, circles, and divisions management',
      color: 'from-blue-500 to-cyan-500',
      iconBg: 'bg-blue-50',
      iconColor: 'text-blue-600'
    },
    { 
      id: 'dataEntry' as AdminView, 
      icon: FileEdit, 
      title: 'Data Entry', 
      description: 'Add new poles manually or via CSV upload',
      color: 'from-green-500 to-emerald-500',
      iconBg: 'bg-green-50',
      iconColor: 'text-green-600'
    },
    { 
      id: 'polesDashboard' as AdminView, 
      icon: BarChart3, 
      title: 'Poles Dashboard', 
      description: 'View analytics and statistics about poles',
      color: 'from-purple-500 to-pink-500',
      iconBg: 'bg-purple-50',
      iconColor: 'text-purple-600'
    },
    { 
      id: 'connectPoles' as AdminView, 
      icon: Cable, 
      title: 'Connect Poles', 
      description: 'Create and manage pole connections',
      color: 'from-orange-500 to-red-500',
      iconBg: 'bg-orange-50',
      iconColor: 'text-orange-600'
    },
    { 
      id: 'viewPoles' as AdminView, 
      icon: Eye, 
      title: 'View Poles', 
      description: 'View all poles and their details',
      color: 'from-indigo-500 to-blue-500',
      iconBg: 'bg-indigo-50',
      iconColor: 'text-indigo-600'
    },
    { 
      id: 'reports' as AdminView, 
      icon: FileText, 
      title: 'Reports', 
      description: 'Generate and view various reports',
      color: 'from-teal-500 to-cyan-500',
      iconBg: 'bg-teal-50',
      iconColor: 'text-teal-600'
    },
    { 
      id: 'approval' as AdminView, 
      icon: CheckSquare, 
      title: 'Approval', 
      description: 'Approve pending pole entries and changes',
      color: 'from-amber-500 to-yellow-500',
      iconBg: 'bg-amber-50',
      iconColor: 'text-amber-600'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <motion.div 
                className="bg-gradient-to-br from-blue-500 to-indigo-600 p-2.5 rounded-xl shadow-lg"
                whileHover={{ scale: 1.05, rotate: 5 }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                <Zap className="size-6 text-white" />
              </motion.div>
              <div>
                <h1 className="text-xl bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent">
                  Mahavitaran Pole Management
                </h1>
                <p className="text-sm text-slate-600">Admin Dashboard</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-medium text-slate-900">{user?.name}</p>
                <Badge variant="secondary" className="text-xs">
                  {user?.role}
                </Badge>
              </div>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={handleLogout}
                className="border-slate-200 hover:bg-red-50 hover:border-red-200 hover:text-red-600 transition-colors"
              >
                <LogOut className="size-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <motion.div 
          className="mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl mb-2 bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">
            Welcome back, {user?.name}!
          </h2>
          <p className="text-slate-600">Here's what's happening with your pole network today</p>
        </motion.div>

        {/* Quick Stats */}
        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={itemVariants}>
            <Card className="border-0 shadow-lg bg-gradient-to-br from-blue-500 to-blue-600 text-white hover:shadow-xl transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-blue-100 mb-1">Total Poles</p>
                    <p className="text-3xl">10</p>
                    <div className="flex items-center gap-1 mt-2 text-xs text-blue-100">
                      <TrendingUp className="size-3" />
                      <span>+2 this week</span>
                    </div>
                  </div>
                  <div className="bg-white/20 p-3 rounded-xl">
                    <Radio className="size-8" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Card className="border-0 shadow-lg bg-gradient-to-br from-green-500 to-green-600 text-white hover:shadow-xl transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-green-100 mb-1">Active Users</p>
                    <p className="text-3xl">3</p>
                    <div className="flex items-center gap-1 mt-2 text-xs text-green-100">
                      <Activity className="size-3" />
                      <span>All online</span>
                    </div>
                  </div>
                  <div className="bg-white/20 p-3 rounded-xl">
                    <Users className="size-8" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Card className="border-0 shadow-lg bg-gradient-to-br from-orange-500 to-orange-600 text-white hover:shadow-xl transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-orange-100 mb-1">Needs Maintenance</p>
                    <p className="text-3xl">2</p>
                    <div className="flex items-center gap-1 mt-2 text-xs text-orange-100">
                      <AlertTriangle className="size-3" />
                      <span>Action required</span>
                    </div>
                  </div>
                  <div className="bg-white/20 p-3 rounded-xl">
                    <Settings className="size-8" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Card className="border-0 shadow-lg bg-gradient-to-br from-red-500 to-red-600 text-white hover:shadow-xl transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-red-100 mb-1">Critical Status</p>
                    <p className="text-3xl">1</p>
                    <div className="flex items-center gap-1 mt-2 text-xs text-red-100">
                      <AlertTriangle className="size-3" />
                      <span>Immediate attention</span>
                    </div>
                  </div>
                  <div className="bg-white/20 p-3 rounded-xl">
                    <AlertTriangle className="size-8" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {menuItems.map((item) => (
            <motion.div
              key={item.id}
              variants={itemVariants}
              whileHover={{ y: -10, scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              <Card 
                className={`
                  glass-base cursor-pointer overflow-hidden group
                  hover:shadow-2xl transition-all duration-500
                  border-none
                `}
                onClick={() => onNavigate(item.id)}
              >
                {/* Keep your colored top border for personality */}
                <div className={`h-1.5 bg-gradient-to-r ${item.color}`} />
                
                <CardHeader className="pb-4 relative">
                  {/* Subtle shine layer */}
                  <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                  
                  <div className="flex items-start justify-between relative z-10">
                    <div className="flex items-center gap-3">
                      <div className={`${item.iconBg} p-3 rounded-xl group-hover:scale-110 transition-transform duration-400`}>
                        <item.icon className={`size-6 ${item.iconColor}`} />
                      </div>
                      <div>
                        <CardTitle className="text-slate-900 dark:text-white">{item.title}</CardTitle>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent>
                  <CardDescription className="text-slate-700 dark:text-slate-300 text-sm leading-relaxed">
                    {item.description}
                  </CardDescription>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </main>
    </div>
  );
}