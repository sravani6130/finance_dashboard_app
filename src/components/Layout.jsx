import React, { useState } from 'react';
import Navbar from './Navbar';
import Dashboard from './Dashboard';
import Transactions from './Transactions';
import Insights from './Insights';

const Layout = () => {
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col transition-colors duration-200">
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="flex-1 w-full max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
        {activeTab === 'dashboard' && <Dashboard />}
        {activeTab === 'transactions' && <Transactions />}
        {activeTab === 'insights' && <Insights />}
      </main>
    </div>
  );
};

export default Layout;
