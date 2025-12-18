'use client';

import { useEffect, useState } from 'react';
import { storage } from '@/lib/storage';
import { Pet, Expense } from '@/types';
import { ArrowLeft, PoundSterling, Plus, Trash2, TrendingUp } from 'lucide-react';
import Link from 'next/link';
import { generateId, formatCurrency } from '@/lib/utils';

export default function ExpensesPage() {
  const [pets, setPets] = useState<Pet[]>([]);
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    petId: '',
    category: 'food' as Expense['category'],
    amount: '',
    description: '',
    date: new Date().toISOString().split('T')[0],
  });
  const [isPremium, setIsPremium] = useState(true);

  useEffect(() => {
    setPets(storage.getPets());
    setExpenses(storage.getExpenses());
    setIsPremium(storage.getUserSettings().plan === 'premium');
  }, []);

  const addExpense = (e: React.FormEvent) => {
    e.preventDefault();
    
    const newExpense: Expense = {
      id: generateId(),
      petId: formData.petId,
      category: formData.category,
      amount: parseFloat(formData.amount),
      description: formData.description,
      date: formData.date,
    };

    const updated = [...expenses, newExpense];
    storage.saveExpenses(updated);
    setExpenses(updated);
    setShowForm(false);
    setFormData({ petId: '', category: 'food', amount: '', description: '', date: new Date().toISOString().split('T')[0] });
  };

  const deleteExpense = (id: string) => {
    const updated = expenses.filter(e => e.id !== id);
    storage.saveExpenses(updated);
    setExpenses(updated);
  };

  const calculateTotals = () => {
    const now = new Date();
    const thisMonth = expenses.filter(e => {
      const expDate = new Date(e.date);
      return expDate.getMonth() === now.getMonth() && expDate.getFullYear() === now.getFullYear();
    });
    
    const thisYear = expenses.filter(e => {
      const expDate = new Date(e.date);
      return expDate.getFullYear() === now.getFullYear();
    });

    return {
      monthly: thisMonth.reduce((sum, e) => sum + e.amount, 0),
      yearly: thisYear.reduce((sum, e) => sum + e.amount, 0),
      total: expenses.reduce((sum, e) => sum + e.amount, 0),
    };
  };

  const totals = calculateTotals();

  if (!isPremium) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Premium Feature</h2>
          <p className="text-gray-600 mb-6">Expenses Tracker is only available to Premium members.</p>
          <Link href="/premium" className="inline-block px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
            Upgrade to Premium
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link href="/premium" className="inline-flex items-center text-blue-600 hover:text-blue-700 mb-6">
        <ArrowLeft className="h-4 w-4 mr-1" />
        Back to Premium
      </Link>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center">
            <PoundSterling className="h-8 w-8 text-purple-600 mr-3" />
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Pet Expenses</h1>
              <p className="text-gray-600">Track and analyse pet costs</p>
            </div>
          </div>
          <button
            onClick={() => setShowForm(!showForm)}
            className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            <Plus className="h-5 w-5 mr-2" />
            Add Expense
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-blue-50 p-4 rounded-lg">
            <p className="text-sm text-blue-600 mb-1">This Month</p>
            <p className="text-2xl font-bold text-gray-900">{formatCurrency(totals.monthly)}</p>
          </div>
          <div className="bg-purple-50 p-4 rounded-lg">
            <p className="text-sm text-purple-600 mb-1">This Year</p>
            <p className="text-2xl font-bold text-gray-900">{formatCurrency(totals.yearly)}</p>
          </div>
          <div className="bg-green-50 p-4 rounded-lg">
            <p className="text-sm text-green-600 mb-1">All Time</p>
            <p className="text-2xl font-bold text-gray-900">{formatCurrency(totals.total)}</p>
          </div>
        </div>

        {showForm && (
          <div className="mb-6 p-4 bg-gray-50 rounded-lg">
            <h3 className="font-semibold text-gray-900 mb-4">Add New Expense</h3>
            <form onSubmit={addExpense} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Pet</label>
                  <select
                    required
                    value={formData.petId}
                    onChange={(e) => setFormData({ ...formData, petId: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Select a pet</option>
                    {pets.map((pet) => (
                      <option key={pet.id} value={pet.id}>{pet.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value as Expense['category'] })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="food">Food</option>
                    <option value="veterinary">Veterinary</option>
                    <option value="grooming">Grooming</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Amount (£)</label>
                  <input
                    type="number"
                    required
                    min="0"
                    step="0.01"
                    value={formData.amount}
                    onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    placeholder="0.00"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Date</label>
                  <input
                    type="date"
                    required
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <input
                  type="text"
                  required
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  placeholder="What was this for?"
                />
              </div>

              <div className="flex justify-end space-x-3">
                <button type="button" onClick={() => setShowForm(false)} className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">Cancel</button>
                <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">Add Expense</button>
              </div>
            </form>
          </div>
        )}

        {expenses.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            <PoundSterling className="h-12 w-12 mx-auto mb-3 text-gray-300" />
            <p>No expenses recorded yet</p>
            <p className="text-sm">Start tracking your pet costs</p>
          </div>
        ) : (
          <div className="space-y-3">
            {expenses.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).map((expense) => {
              const pet = pets.find(p => p.id === expense.petId);
              return (
                <div key={expense.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <h3 className="font-semibold text-gray-900">{expense.description}</h3>
                      <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs font-medium rounded capitalize">{expense.category}</span>
                    </div>
                    <p className="text-sm text-gray-600">{pet?.name} • {new Date(expense.date).toLocaleDateString('en-GB')}</p>
                  </div>
                  <div className="flex items-center space-x-4">
                    <span className="text-lg font-bold text-gray-900">{formatCurrency(expense.amount)}</span>
                    <button onClick={() => deleteExpense(expense.id)} className="text-red-600 hover:text-red-700 p-2">
                      <Trash2 className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
