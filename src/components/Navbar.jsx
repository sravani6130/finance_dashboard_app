import React from 'react';
import { useAppContext } from '../context/AppContext';
import { LayoutDashboard, Receipt, Lightbulb, Wallet, Moon, Sun, ShieldCheck, Eye } from 'lucide-react';

const Navbar = ({ activeTab, setActiveTab }) => {
  const { role, setRole, theme, toggleTheme } = useAppContext();
  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
    { id: 'transactions', label: 'Transactions', icon: <Receipt size={20} /> },
    { id: 'insights', label: 'Insights', icon: <Lightbulb size={20} /> },
  ];

  return (
    <nav className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-4 sm:px-6 py-4 flex flex-wrap justify-between items-center shadow-sm transition-colors duration-200 gap-y-4">
      {/* Brand */}
      <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 font-bold text-xl order-1">
        <Wallet size={24} /> <span className="hidden sm:inline">FinDash</span>
      </div>
      
      {/* Center Navigation Tabs (Scrollable on small screens) */}
      <div className="flex w-full md:w-auto md:flex-1 justify-center gap-2 sm:gap-6 order-3 md:order-2 overflow-x-auto pb-1 md:pb-0">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center justify-center gap-2 px-3 sm:px-4 py-2 rounded-md transition-colors whitespace-nowrap flex-1 md:flex-none ${
              activeTab === tab.id 
                ? 'text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/30 font-medium' 
                : 'text-gray-600 dark:text-gray-300 hover:text-indigo-500 dark:hover:text-indigo-300 hover:bg-gray-50 dark:hover:bg-gray-700'
            }`}
          >
            {tab.icon} <span className="text-sm sm:text-base">{tab.label}</span>
          </button>
        ))}
      </div>
      
      {/* Right side controls */}
      <div className="flex items-center justify-end gap-2 sm:gap-4 order-2 md:order-3 max-w-[50%] shrink-0">
        {/* Theme Toggle Button */}
        <button 
          onClick={toggleTheme}
          className={`flex items-center justify-center gap-2 px-3 sm:px-4 py-2 rounded-full font-bold text-white shadow-lg transition-all duration-300 transform hover:-translate-y-1 hover:scale-105 active:scale-95 animate-bounce-slow shrink-0 ${
            theme === 'light' 
              ? 'bg-gradient-to-r from-indigo-600 to-purple-600 shadow-indigo-500/40 hover:shadow-indigo-500/60' 
              : 'bg-gradient-to-r from-amber-400 to-orange-500 shadow-amber-500/40 hover:shadow-amber-500/60'
          }`}
          style={{ animation: 'bounce 3s infinite' }}
        >
          {theme === 'light' ? (
            <Moon size={18} fill="currentColor" />
          ) : (
            <Sun size={18} fill="currentColor" />
          )}
          <span className="hidden lg:inline">{theme === 'light' ? 'Dark Mode' : 'Light Mode'}</span>
        </button>

        {/* Role Selection Toggle Button */}
        <div className="flex items-center sm:ml-2 sm:border-l sm:pl-4 border-gray-200 dark:border-gray-700 shrink-0">
          <button 
            onClick={() => setRole(role === 'admin' ? 'viewer' : 'admin')}
            className={`flex items-center border-2 rounded-xl px-2 sm:px-4 py-1.5 shadow-md hover:shadow-lg transition-all cursor-pointer group hover:-translate-y-0.5 active:scale-95 ${
              role === 'admin' 
                ? 'bg-rose-50 dark:bg-rose-900/20 border-rose-400 dark:border-rose-500 shadow-rose-200 dark:shadow-none' 
                : 'bg-emerald-50 dark:bg-emerald-900/20 border-emerald-400 dark:border-emerald-500 shadow-emerald-200 dark:shadow-none'
            }`}
            title={`Switch to ${role === 'admin' ? 'Viewer' : 'Admin'} Mode`}
          >
            <span className="sm:mr-2">
              {role === 'admin' 
                ? <ShieldCheck size={18} className="text-rose-600 dark:text-rose-400" /> 
                : <Eye size={18} className="text-emerald-600 dark:text-emerald-400" />
              }
            </span>
            <span className={`hidden md:block bg-transparent font-bold outline-none whitespace-nowrap ${
              role === 'admin' ? 'text-rose-800 dark:text-rose-200' : 'text-emerald-800 dark:text-emerald-200'
            }`}>
              {role === 'admin' ? 'Admin Mode' : 'Viewer Mode'}
            </span>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
