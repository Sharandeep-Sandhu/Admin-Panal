import { useState, useEffect } from 'react';
import { LoginPage } from '@/components/LoginPage';
import { ForgotPasswordPage } from '@/components/ForgotPasswordPage';
import { AdminDashboard } from '@/components/AdminDashboard';
import { ManageModule } from '@/components/ManageModule';
import { DataEntryModule } from '@/components/DataEntryModule';
import { PolesDashboardModule } from '@/components/PolesDashboardModule';
import { ConnectPolesModule } from '@/components/ConnectPolesModule';
import { ViewPolesModule } from '@/components/ViewPolesModule';
import { ReportsModule } from '@/components/ReportsModule';
import { ApprovalModule } from '@/components/ApprovalModule';
// import { isAuthenticated } from '../lib/auth';
import { isAuthenticated } from './lib/auth';
import { Toaster } from '@/components/ui/sonner';
import '@/styles/globals.css';

type AppView = 'login' | 'forgotPassword' | 'dashboard' | 'manage' | 'dataEntry' | 'polesDashboard' | 'connectPoles' | 'viewPoles' | 'reports' | 'approval';

export default function App() {
  const [currentView, setCurrentView] = useState<AppView>('login');

  useEffect(() => {
    if (isAuthenticated()) {
      setCurrentView('dashboard');
    }
  }, []);

  const handleLoginSuccess = () => {
    setCurrentView('dashboard');
  };

  const handleLogout = () => {
    setCurrentView('login');
  };

  const handleNavigate = (view: AppView) => {
    setCurrentView(view);
  };

  const handleBackToDashboard = () => {
    setCurrentView('dashboard');
  };

  return (
    <>
    
      {currentView === 'login' && (
        <LoginPage 
          onLoginSuccess={handleLoginSuccess}
          onForgotPassword={() => setCurrentView('forgotPassword')}
        />
      )}
      {currentView === 'forgotPassword' && (
        <ForgotPasswordPage onBackToLogin={() => setCurrentView('login')} />
      )}
      {currentView === 'dashboard' && (
        <AdminDashboard 
          onLogout={handleLogout}
          onNavigate={handleNavigate}
        />
      )}
      {currentView === 'manage' && (
        <ManageModule onBackToDashboard={handleBackToDashboard} />
      )}
      {currentView === 'dataEntry' && (
        <DataEntryModule onBackToDashboard={handleBackToDashboard} />
      )}
      {currentView === 'polesDashboard' && (
        <PolesDashboardModule onBackToDashboard={handleBackToDashboard} />
      )}
      {currentView === 'connectPoles' && (
        <ConnectPolesModule onBackToDashboard={handleBackToDashboard} />
      )}
      {currentView === 'viewPoles' && (
        <ViewPolesModule onBackToDashboard={handleBackToDashboard} />
      )}
      {currentView === 'reports' && (
        <ReportsModule onBackToDashboard={handleBackToDashboard} />
      )}
      {currentView === 'approval' && (
        <ApprovalModule onBackToDashboard={handleBackToDashboard} />
      )}
      <Toaster />
    </>
  );
}