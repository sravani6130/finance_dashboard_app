import React, { useMemo } from 'react';
import { useAppContext } from '../context/AppContext';
import { TrendingUp, TrendingDown, AlertCircle } from 'lucide-react';

const Insights = () => {
  const { transactions } = useAppContext();

  const insights = useMemo(() => {
    if (!transactions.length) return null;

    const expenses = transactions.filter(t => t.type === 'expense');
    const income = transactions.filter(t => t.type === 'income');

    const categoryTotals = expenses.reduce((acc, curr) => {
      acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
      return acc;
    }, {});
    
    let highestCategory = { name: 'N/A', amount: 0 };
    Object.keys(categoryTotals).forEach(cat => {
      if (categoryTotals[cat] > highestCategory.amount) {
        highestCategory = { name: cat, amount: categoryTotals[cat] };
      }
    });

    const totalInc = income.reduce((sum, t) => sum + t.amount, 0);
    const totalExp = expenses.reduce((sum, t) => sum + t.amount, 0);
    const savingsRate = totalInc > 0 ? ((totalInc - totalExp) / totalInc * 100).toFixed(1) : 0;

    return { highestCategory, totalInc, totalExp, savingsRate };
  }, [transactions]);

  if (!insights) {
    return <div className="text-gray-500 dark:text-gray-400">No data available for insights.</div>;
  }

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100">Financial Insights</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-100 dark:border-gray-700 shadow-sm flex items-start gap-4 transition-colors">
          <div className="p-3 bg-rose-100 dark:bg-rose-900/30 text-rose-600 dark:text-rose-400 rounded-lg">
            <TrendingDown size={24} />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200">Highest Spending Area</h3>
            <p className="text-gray-600 dark:text-gray-400 mt-1">
              Your largest expense category is <span className="font-bold text-gray-900 dark:text-gray-100">{insights.highestCategory.name}</span>, totaling 
              <span className="font-bold text-rose-600 dark:text-rose-400"> ${insights.highestCategory.amount.toLocaleString()}</span>.
            </p>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-100 dark:border-gray-700 shadow-sm flex items-start gap-4 transition-colors">
          <div className="p-3 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 rounded-lg">
            <TrendingUp size={24} />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200">Savings Rate</h3>
            <p className="text-gray-600 dark:text-gray-400 mt-1">
              You are saving <span className="font-bold text-emerald-600 dark:text-emerald-400">{insights.savingsRate}%</span> of your total income.
              {insights.savingsRate > 20 ? ' Great job!' : ' Consider reducing expenses to boost savings.'}
            </p>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm md:col-span-2 flex items-start gap-4 bg-indigo-50/50 dark:bg-indigo-900/10 border border-indigo-100 dark:border-indigo-900/30 transition-colors">
          <div className="p-3 bg-indigo-100 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-400 rounded-lg">
            <AlertCircle size={24} />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200">Cash Flow Observation</h3>
            <p className="text-gray-600 dark:text-gray-400 mt-1">
              Total incoming cash flow is <span className="font-semibold text-gray-900 dark:text-gray-100">${insights.totalInc.toLocaleString()}</span>, while outgoing is <span className="font-semibold text-gray-900 dark:text-gray-100">${insights.totalExp.toLocaleString()}</span>.
              {insights.totalInc > insights.totalExp 
                ? ' You have a positive cash flow this period. Consider investing the surplus.' 
                : ' You are operating at a deficit. Review your recent transactions to cut unnecessary spending.'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Insights;
