'use client';

import { useEffect, useState } from 'react';
import { storage } from '@/lib/storage';
import { Reminder, Pet } from '@/types';
import { Plus, Bell, CheckCircle, Trash2 } from 'lucide-react';
import { formatDate, generateId } from '@/lib/utils';

export default function RemindersPage() {
  const [reminders, setReminders] = useState<Reminder[]>([]);
  const [pets, setPets] = useState<Pet[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    petId: '',
    type: 'vaccine' as Reminder['type'],
    title: '',
    date: '',
    notes: '',
  });

  useEffect(() => {
    setPets(storage.getPets());
    setReminders(storage.getReminders());
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newReminder: Reminder = {
      id: generateId(),
      ...formData,
      completed: false,
    };
    const updated = [...reminders, newReminder];
    storage.saveReminders(updated);
    setReminders(updated);
    setShowForm(false);
    setFormData({ petId: '', type: 'vaccine', title: '', date: '', notes: '' });
  };

  const toggleComplete = (id: string) => {
    const updated = reminders.map(r => r.id === id ? { ...r, completed: !r.completed } : r);
    storage.saveReminders(updated);
    setReminders(updated);
  };

  const deleteReminder = (id: string) => {
    const updated = reminders.filter(r => r.id !== id);
    storage.saveReminders(updated);
    setReminders(updated);
  };

  const activeReminders = reminders.filter(r => !r.completed);
  const completedReminders = reminders.filter(r => r.completed);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Reminders</h1>
          <p className="mt-2 text-gray-600">Never miss important pet care tasks</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus className="h-5 w-5 mr-2" />
          Add Reminder
        </button>
      </div>

      {showForm && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">New Reminder</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Pet *</label>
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
                <label className="block text-sm font-medium text-gray-700 mb-2">Type *</label>
                <select
                  required
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value as Reminder['type'] })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                >
                  <option value="vaccine">Vaccine</option>
                  <option value="deworming">Deworming</option>
                  <option value="medication">Medication</option>
                  <option value="appointment">Appointment</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Title *</label>
              <input
                type="text"
                required
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                placeholder="e.g., Annual vaccination"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Date *</label>
              <input
                type="date"
                required
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
              <textarea
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                rows={3}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                placeholder="Additional notes"
              />
            </div>
            <div className="flex justify-end space-x-4">
              <button type="button" onClick={() => setShowForm(false)} className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">Cancel</button>
              <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">Save Reminder</button>
            </div>
          </form>
        </div>
      )}

      {activeReminders.length === 0 && completedReminders.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-lg shadow-sm border border-gray-200">
          <Bell className="h-16 w-16 mx-auto mb-4 text-gray-300" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No reminders yet</h3>
          <p className="text-gray-600">Create reminders to stay on top of pet care</p>
        </div>
      ) : (
        <div className="space-y-8">
          {activeReminders.length > 0 && (
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Active Reminders</h2>
              <div className="space-y-3">
                {activeReminders.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()).map((reminder) => {
                  const pet = pets.find(p => p.id === reminder.petId);
                  return (
                    <div key={reminder.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 flex items-center justify-between">
                      <div className="flex items-center flex-1">
                        <button
                          onClick={() => toggleComplete(reminder.id)}
                          className="mr-4 text-gray-400 hover:text-green-600"
                        >
                          <div className="h-6 w-6 rounded-full border-2 border-gray-300" />
                        </button>
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-900">{reminder.title}</h3>
                          <p className="text-sm text-gray-600">{pet?.name} • {formatDate(reminder.date)}</p>
                          {reminder.notes && <p className="text-sm text-gray-500 mt-1">{reminder.notes}</p>}
                        </div>
                      </div>
                      <button onClick={() => deleteReminder(reminder.id)} className="text-red-600 hover:text-red-700 p-2">
                        <Trash2 className="h-5 w-5" />
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
          {completedReminders.length > 0 && (
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Completed</h2>
              <div className="space-y-3">
                {completedReminders.map((reminder) => {
                  const pet = pets.find(p => p.id === reminder.petId);
                  return (
                    <div key={reminder.id} className="bg-gray-50 rounded-lg border border-gray-200 p-4 flex items-center justify-between opacity-60">
                      <div className="flex items-center flex-1">
                        <button
                          onClick={() => toggleComplete(reminder.id)}
                          className="mr-4 text-green-600"
                        >
                          <CheckCircle className="h-6 w-6" />
                        </button>
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-900 line-through">{reminder.title}</h3>
                          <p className="text-sm text-gray-600">{pet?.name} • {formatDate(reminder.date)}</p>
                        </div>
                      </div>
                      <button onClick={() => deleteReminder(reminder.id)} className="text-red-600 hover:text-red-700 p-2">
                        <Trash2 className="h-5 w-5" />
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
