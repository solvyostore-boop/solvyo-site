'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { storage } from '@/lib/storage';
import { ServiceBooking, Pet } from '@/types';
import { Calendar, Clock, PoundSterling, Trash2 } from 'lucide-react';
import { formatDate, formatCurrency, getServiceName } from '@/lib/utils';

export default function BookingsPage() {
  const [bookings, setBookings] = useState<ServiceBooking[]>([]);
  const [pets, setPets] = useState<Pet[]>([]);

  useEffect(() => {
    setPets(storage.getPets());
    setBookings(storage.getBookings());
  }, []);

  const deleteBooking = (id: string) => {
    const updated = bookings.filter(b => b.id !== id);
    storage.saveBookings(updated);
    setBookings(updated);
  };

  const updateStatus = (id: string, status: ServiceBooking['status']) => {
    const updated = bookings.map(b => b.id === id ? { ...b, status } : b);
    storage.saveBookings(updated);
    setBookings(updated);
  };

  const statusColors = {
    pending: 'bg-yellow-100 text-yellow-700',
    confirmed: 'bg-green-100 text-green-700',
    completed: 'bg-gray-100 text-gray-700',
    cancelled: 'bg-red-100 text-red-700',
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">My Bookings</h1>
          <p className="mt-2 text-gray-600">View and manage your service bookings</p>
        </div>
        <Link
          href="/marketplace"
          className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          Book Service
        </Link>
      </div>

      {bookings.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-lg shadow-sm border border-gray-200">
          <Calendar className="h-16 w-16 mx-auto mb-4 text-gray-300" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No bookings yet</h3>
          <p className="text-gray-600 mb-6">Book a service from the marketplace</p>
          <Link
            href="/marketplace"
            className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Browse Services
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {bookings.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()).map((booking) => {
            const pet = pets.find(p => p.id === booking.petId);
            return (
              <div key={booking.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <h3 className="text-xl font-semibold text-gray-900">{getServiceName(booking.serviceType)}</h3>
                      <span className={`px-3 py-1 text-xs font-medium rounded-full capitalize ${statusColors[booking.status]}`}>
                        {booking.status}
                      </span>
                    </div>
                    <p className="text-gray-600">{pet?.name} • {booking.providerName}</p>
                  </div>
                  <button
                    onClick={() => deleteBooking(booking.id)}
                    className="text-red-600 hover:text-red-700 p-2"
                  >
                    <Trash2 className="h-5 w-5" />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                  <div className="flex items-center text-gray-600">
                    <Calendar className="h-5 w-5 mr-2" />
                    {formatDate(booking.date)}
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Clock className="h-5 w-5 mr-2" />
                    {booking.time}
                  </div>
                  <div className="flex items-center text-gray-600">
                    <PoundSterling className="h-5 w-5 mr-2" />
                    {formatCurrency(booking.price)}
                  </div>
                </div>

                {booking.notes && (
                  <p className="text-sm text-gray-600 mb-4">{booking.notes}</p>
                )}

                {booking.status === 'pending' && (
                  <div className="flex space-x-2">
                    <button
                      onClick={() => updateStatus(booking.id, 'confirmed')}
                      className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 text-sm"
                    >
                      Confirm
                    </button>
                    <button
                      onClick={() => updateStatus(booking.id, 'cancelled')}
                      className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 text-sm"
                    >
                      Cancel
                    </button>
                  </div>
                )}

                {booking.status === 'confirmed' && (
                  <button
                    onClick={() => updateStatus(booking.id, 'completed')}
                    className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 text-sm"
                  >
                    Mark as Completed
                  </button>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
