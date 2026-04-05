import React from 'react';

const SummaryCard = ({ title, amount, type }) => {
  const isPositive = type === 'income' || (type === 'balance' && amount >= 0);
  const colorClass = type === 'expense' 
    ? 'text-rose-600 dark:text-rose-400' 
    : isPositive 
      ? 'text-emerald-600 dark:text-emerald-400' 
      : 'text-gray-900 dark:text-gray-100';
  
  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 flex flex-col justify-center transition-all hover:shadow-md">
      <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">{title}</h3>
      <p className={`text-3xl font-bold ${colorClass}`}>
        ${Math.abs(amount).toLocaleString()}
      </p>
    </div>
  );
};

export default SummaryCard;
