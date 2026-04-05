import React, { useState, useMemo } from 'react';
import { useAppContext } from '../context/AppContext';
import { Search, Plus, Trash2, Download } from 'lucide-react';

const Transactions = () => {
  const { transactions, role, addTransaction, deleteTransaction } = useAppContext();
  
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [sortBy, setSortBy] = useState('date');
  const [showAddForm, setShowAddForm] = useState(false);

  const [formData, setFormData] = useState({ date: '', amount: '', category: '', type: 'expense' });

  const filteredAndSorted = useMemo(() => {
    return transactions
      .filter(t => filterType === 'all' || t.type === filterType)
      .filter(t => t.category.toLowerCase().includes(searchTerm.toLowerCase()))
      .sort((a, b) => {
        if (sortBy === 'date') return new Date(b.date) - new Date(a.date);
        if (sortBy === 'amount') return b.amount - a.amount;
        return 0;
      });
  }, [transactions, searchTerm, filterType, sortBy]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.amount || !formData.date || !formData.category) return;
    addTransaction({ ...formData, amount: parseFloat(formData.amount) });
    setFormData({ date: '', amount: '', category: '', type: 'expense' });
    setShowAddForm(false);
  };

  const downloadCSV = () => {
    const headers = ['Date', 'Category', 'Type', 'Amount'];
    const csvContent = [
      headers.join(','),
      ...filteredAndSorted.map(item => `${item.date},"${item.category}",${item.type},${item.amount}`)
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `transactions_export_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100">Transactions</h2>
        <div className="flex items-center gap-3">
          <button
            onClick={downloadCSV}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-extrabold text-white shadow-lg shadow-cyan-500/30 transition-all transform hover:-translate-y-1 hover:scale-105 active:scale-95 bg-gradient-to-r from-cyan-500 to-blue-600 hover:shadow-cyan-500/50"
          >
            <Download size={20} strokeWidth={2.5} /> EXPORT CSV
          </button>
          {role === 'admin' && (
            <button
              onClick={() => setShowAddForm(!showAddForm)}
              className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 shadow-sm transition"
            >
              <Plus size={18} /> Add Transaction
            </button>
          )}
        </div>
      </div>

      {showAddForm && role === 'admin' && (
        <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 flex flex-wrap gap-4 transition-colors">
          <input type="date" required value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} className="border dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100 rounded px-3 py-2 flex-1 min-w-[150px]" />
          <input type="number" step="0.01" required placeholder="Amount" value={formData.amount} onChange={e => setFormData({...formData, amount: e.target.value})} className="border dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100 rounded px-3 py-2 flex-1 min-w-[120px]" />
          <input type="text" required placeholder="Category" value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} className="border dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100 rounded px-3 py-2 flex-1 min-w-[150px]" />
          <select value={formData.type} onChange={e => setFormData({...formData, type: e.target.value})} className="border dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100 rounded px-3 py-2 flex-1 min-w-[120px]">
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>
          <button type="submit" className="bg-emerald-600 text-white px-6 py-2 rounded-md hover:bg-emerald-700">Save</button>
        </form>
      )}

      <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 flex flex-col sm:flex-row gap-4 transition-colors">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
          <input
            type="text"
            placeholder="Search by category..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
        <select value={filterType} onChange={e => setFilterType(e.target.value)} className="border dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100 rounded-md px-3 py-2 focus:outline-none">
          <option value="all">All Types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
        <select value={sortBy} onChange={e => setSortBy(e.target.value)} className="border dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100 rounded-md px-3 py-2 focus:outline-none">
          <option value="date">Sort by Date</option>
          <option value="amount">Sort by Amount</option>
        </select>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden transition-colors">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 dark:bg-gray-700/50 border-b border-gray-200 dark:border-gray-700 text-sm tracking-wider text-gray-500 dark:text-gray-400 uppercase">
                <th className="p-4 font-medium">Date</th>
                <th className="p-4 font-medium">Category</th>
                <th className="p-4 font-medium">Type</th>
                <th className="p-4 font-medium">Amount</th>
                {role === 'admin' && <th className="p-4 font-medium text-right">Actions</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
              {filteredAndSorted.length > 0 ? (
                filteredAndSorted.map(item => (
                  <tr key={item.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                    <td className="p-4 text-gray-600 dark:text-gray-300">{item.date}</td>
                    <td className="p-4 font-medium text-gray-900 dark:text-gray-100">{item.category}</td>
                    <td className="p-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${item.type === 'income' ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400' : 'bg-rose-100 dark:bg-rose-900/30 text-rose-700 dark:text-rose-400'}`}>
                        {item.type}
                      </span>
                    </td>
                    <td className={`p-4 font-bold ${item.type === 'income' ? 'text-emerald-600 dark:text-emerald-400' : 'text-gray-900 dark:text-gray-200'}`}>
                      {item.type === 'income' ? '+' : '-'}${item.amount.toLocaleString()}
                    </td>
                    {role === 'admin' && (
                      <td className="p-4 text-right">
                        <button onClick={() => deleteTransaction(item.id)} className="p-2 text-gray-400 hover:text-rose-600 dark:hover:text-rose-400 transition">
                          <Trash2 size={18} />
                        </button>
                      </td>
                    )}
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={role === 'admin' ? 5 : 4} className="p-8 text-center text-gray-500 dark:text-gray-400">
                    No transactions found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Transactions;
