'use client';

import { useEffect, useState } from 'react';
import { storage } from '@/lib/storage';
import { Pet, DailyCareItem } from '@/types';
import { ArrowLeft, Calendar } from 'lucide-react';
import Link from 'next/link';
import { generateId } from '@/lib/utils';

export default function DailyCarePage() {
  const [pets, setPets] = useState<Pet[]>([]);
  const [selectedPet, setSelectedPet] = useState<string>('');
  const [todaysCare, setTodaysCare] = useState<DailyCareItem | null>(null);
  const [isPremium, setIsPremium] = useState(true);

  useEffect(() => {
    setPets(storage.getPets());
    setIsPremium(storage.getUserSettings().plan === 'premium');
  }, []);

  useEffect(() => {
    if (selectedPet) {
      const today = new Date().toISOString().split('T')[0];
      const careItems = storage.getDailyCare();
      const existing = careItems.find(c => c.petId === selectedPet && c.date === today);
      
      if (existing) {
        setTodaysCare(existing);
      } else {
        setTodaysCare({
          id: generateId(),
          petId: selectedPet,
          date: today,
          water: false,
          food: false,
          activity: false,
          play: false,
          hygiene: false,
          rest: false,
        });
      }
    }
  }, [selectedPet]);

  const updateCare = (field: keyof Omit<DailyCareItem, 'id' | 'petId' | 'date'>) => {
    if (!todaysCare) return;
    
    const updated = { ...todaysCare, [field]: !todaysCare[field] };
    const allCare = storage.getDailyCare();
    const otherCare = allCare.filter(c => !(c.petId === updated.petId && c.date === updated.date));
    storage.saveDailyCare([...otherCare, updated]);
    setTodaysCare(updated);
  };

  if (!isPremium) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Premium Feature</h2>
          <p className="text-gray-600 mb-6">Daily Care tracking is only available to Premium members.</p>
          <Link href="/premium" className="inline-block px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
            Upgrade to Premium
          </Link>
        </div>
      </div>
    );
  }

  const careItems = [
    { key: 'water' as const, label: 'Water', emoji: '💧' },
    { key: 'food' as const, label: 'Food', emoji: '🍖' },
    { key: 'activity' as const, label: 'Activity', emoji: '🏃' },
    { key: 'play' as const, label: 'Play', emoji: '🎾' },
    { key: 'hygiene' as const, label: 'Hygiene', emoji: '🧼' },
    { key: 'rest' as const, label: 'Rest', emoji: '😴' },
  ];

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link href="/premium" className="inline-flex items-center text-blue-600 hover:text-blue-700 mb-6">
        <ArrowLeft className="h-4 w-4 mr-1" />
        Back to Premium
      </Link>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Daily Care</h1>
        <p className="text-gray-600 mb-6">Track your pet's daily routine</p>

        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">Select Pet</label>
          <select
            value={selectedPet}
            onChange={(e) => setSelectedPet(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Choose a pet</option>
            {pets.map((pet) => (
              <option key={pet.id} value={pet.id}>{pet.name}</option>
            ))}
          </select>
        </div>

        {todaysCare && (
          <div>
            <div className="flex items-center text-gray-600 mb-6">
              <Calendar className="h-5 w-5 mr-2" />
              Today: {new Date().toLocaleDateString('en-GB', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
            </div>

            <div className="space-y-3">
              {careItems.map((item) => (
                <button
                  key={item.key}
                  onClick={() => updateCare(item.key)}
                  className={`w-full flex items-center justify-between p-4 rounded-lg border-2 transition-all ${
                    todaysCare[item.key]
                      ? 'border-green-500 bg-green-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center">
                    <span className="text-3xl mr-4">{item.emoji}</span>
                    <span className={`text-lg font-medium ${todaysCare[item.key] ? 'text-green-700' : 'text-gray-700'}`}>
                      {item.label}
                    </span>
                  </div>
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                    todaysCare[item.key] ? 'border-green-500 bg-green-500' : 'border-gray-300'
                  }`}>
                    {todaysCare[item.key] && (
                      <svg className="w-4 h-4 text-white" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                        <path d="M5 13l4 4L19 7"></path>
                      </svg>
                    )}
                  </div>
                </button>
              ))}
            </div>

            <div className="mt-6 p-4 bg-blue-50 rounded-lg">
              <p className="text-sm text-blue-700">
                {Object.values(todaysCare).filter(v => v === true).length - 2} of {careItems.length} tasks completed today
              </p>
            </div>
          </div>
        )}

        {!selectedPet && (
          <div className="text-center py-8 text-gray-500">
            <Calendar className="h-12 w-12 mx-auto mb-3 text-gray-300" />
            <p>Select a pet to track their daily care</p>
          </div>
        )}
      </div>
    </div>
  );
}
