'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { storage } from '@/lib/storage';
import { Pet, Reminder, ServiceBooking } from '@/types';
import { PawPrint, Heart, Bell, ShoppingBag, Calendar, ArrowRight, Crown } from 'lucide-react';
import { formatDate } from '@/lib/utils';

export default function Home() {
  const [pets, setPets] = useState<Pet[]>([]);
  const [reminders, setReminders] = useState<Reminder[]>([]);
  const [bookings, setBookings] = useState<ServiceBooking[]>([]);
  const [isPremium, setIsPremium] = useState(false);

  useEffect(() => {
    setPets(storage.getPets());
    setReminders(storage.getReminders().filter(r => !r.completed).slice(0, 3));
    setBookings(storage.getBookings().filter(b => b.status === 'pending' || b.status === 'confirmed').slice(0, 3));
    setIsPremium(storage.getUserSettings().plan === 'premium');
  }, []);

  const upcomingReminders = reminders
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .slice(0, 3);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="mt-2 text-gray-600">Welcome back! Here's an overview of your pets and upcoming tasks.</p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Link href="/pets" className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Total Pets</p>
              <p className="text-3xl font-bold text-gray-900">{pets.length}</p>
            </div>
            <PawPrint className="h-10 w-10 text-blue-600" />
          </div>
        </Link>

        <Link href="/health" className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Health Records</p>
              <p className="text-3xl font-bold text-gray-900">{storage.getHealthRecords().length}</p>
            </div>
            <Heart className="h-10 w-10 text-red-500" />
          </div>
        </Link>

        <Link href="/reminders" className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Active Reminders</p>
              <p className="text-3xl font-bold text-gray-900">{reminders.length}</p>
            </div>
            <Bell className="h-10 w-10 text-yellow-500" />
          </div>
        </Link>

        <Link href="/bookings" className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Upcoming Bookings</p>
              <p className="text-3xl font-bold text-gray-900">{bookings.length}</p>
            </div>
            <Calendar className="h-10 w-10 text-green-500" />
          </div>
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Upcoming Reminders */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-gray-900">Upcoming Reminders</h2>
            <Link href="/reminders" className="text-blue-600 hover:text-blue-700 flex items-center text-sm">
              View all
              <ArrowRight className="h-4 w-4 ml-1" />
            </Link>
          </div>

          {upcomingReminders.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <Bell className="h-12 w-12 mx-auto mb-3 text-gray-300" />
              <p>No upcoming reminders</p>
              <Link href="/reminders" className="text-blue-600 hover:text-blue-700 text-sm mt-2 inline-block">
                Create a reminder
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {upcomingReminders.map((reminder) => {
                const pet = pets.find(p => p.id === reminder.petId);
                return (
                  <div key={reminder.id} className="flex items-start p-3 bg-gray-50 rounded-md">
                    <Bell className="h-5 w-5 text-yellow-500 mt-0.5 mr-3 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-gray-900">{reminder.title}</p>
                      <p className="text-sm text-gray-600">{pet?.name} • {formatDate(reminder.date)}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Quick Actions</h2>
          <div className="space-y-3">
            <Link href="/pets" className="flex items-center justify-between p-4 bg-blue-50 rounded-md hover:bg-blue-100 transition-colors">
              <div className="flex items-center">
                <PawPrint className="h-6 w-6 text-blue-600 mr-3" />
                <div>
                  <p className="font-medium text-gray-900">Manage Pets</p>
                  <p className="text-sm text-gray-600">Add or edit pet profiles</p>
                </div>
              </div>
              <ArrowRight className="h-5 w-5 text-blue-600" />
            </Link>

            <Link href="/reminders" className="flex items-center justify-between p-4 bg-yellow-50 rounded-md hover:bg-yellow-100 transition-colors">
              <div className="flex items-center">
                <Bell className="h-6 w-6 text-yellow-600 mr-3" />
                <div>
                  <p className="font-medium text-gray-900">Set Reminder</p>
                  <p className="text-sm text-gray-600">Never miss important tasks</p>
                </div>
              </div>
              <ArrowRight className="h-5 w-5 text-yellow-600" />
            </Link>

            <Link href="/marketplace" className="flex items-center justify-between p-4 bg-green-50 rounded-md hover:bg-green-100 transition-colors">
              <div className="flex items-center">
                <ShoppingBag className="h-6 w-6 text-green-600 mr-3" />
                <div>
                  <p className="font-medium text-gray-900">Book Service</p>
                  <p className="text-sm text-gray-600">Find grooming, vets, and more</p>
                </div>
              </div>
              <ArrowRight className="h-5 w-5 text-green-600" />
            </Link>

            {!isPremium && (
              <Link href="/premium" className="flex items-center justify-between p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-md hover:from-purple-100 hover:to-pink-100 transition-colors border border-purple-200">
                <div className="flex items-center">
                  <Crown className="h-6 w-6 text-purple-600 mr-3" />
                  <div>
                    <p className="font-medium text-gray-900">Upgrade to Premium</p>
                    <p className="text-sm text-gray-600">Unlock advanced features</p>
                  </div>
                </div>
                <ArrowRight className="h-5 w-5 text-purple-600" />
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
