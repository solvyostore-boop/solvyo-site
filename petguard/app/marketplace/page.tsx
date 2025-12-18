'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { storage } from '@/lib/storage';
import { Pet, ServiceBooking } from '@/types';
import { Scissors, Dog, GraduationCap, Stethoscope, Home, Users } from 'lucide-react';
import { generateId } from '@/lib/utils';

const services = [
  { type: 'grooming', name: 'Grooming', icon: Scissors, bgColor: 'bg-blue-100', textColor: 'text-blue-600', description: 'Professional grooming services' },
  { type: 'walking', name: 'Walking', icon: Dog, bgColor: 'bg-green-100', textColor: 'text-green-600', description: 'Daily walks and exercise' },
  { type: 'training', name: 'Training', icon: GraduationCap, bgColor: 'bg-purple-100', textColor: 'text-purple-600', description: 'Behaviour and obedience training' },
  { type: 'vet-consultation', name: 'Vet Consultation', icon: Stethoscope, bgColor: 'bg-red-100', textColor: 'text-red-600', description: 'Medical consultations' },
  { type: 'boarding', name: 'Boarding', icon: Home, bgColor: 'bg-yellow-100', textColor: 'text-yellow-600', description: 'Safe boarding facilities' },
  { type: 'pet-sitting', name: 'Pet Sitting', icon: Users, bgColor: 'bg-pink-100', textColor: 'text-pink-600', description: 'In-home pet care' },
];

export default function MarketplacePage() {
  const router = useRouter();
  const [selectedService, setSelectedService] = useState<string | null>(null);
  const [pets, setPets] = useState<Pet[]>([]);
  const [formData, setFormData] = useState({
    petId: '',
    providerName: '',
    date: '',
    time: '',
    price: '',
    notes: '',
  });

  useEffect(() => {
    setPets(storage.getPets());
  }, []);

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedService) return;

    const booking: ServiceBooking = {
      id: generateId(),
      petId: formData.petId,
      serviceType: selectedService as ServiceBooking['serviceType'],
      providerName: formData.providerName,
      date: formData.date,
      time: formData.time,
      status: 'pending',
      price: parseFloat(formData.price),
      notes: formData.notes,
    };

    const bookings = storage.getBookings();
    storage.saveBookings([...bookings, booking]);
    router.push('/bookings');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Service Marketplace</h1>
        <p className="mt-2 text-gray-600">Book services for your pets</p>
      </div>

      {!selectedService ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <button
                key={service.type}
                onClick={() => setSelectedService(service.type)}
                className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-lg transition-all text-left"
              >
                <div className={`inline-flex p-3 rounded-lg ${service.bgColor} mb-4`}>
                  <Icon className={`h-8 w-8 ${service.textColor}`} />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{service.name}</h3>
                <p className="text-gray-600">{service.description}</p>
              </button>
            );
          })}
        </div>
      ) : (
        <div className="max-w-2xl mx-auto">
          <button
            onClick={() => setSelectedService(null)}
            className="text-blue-600 hover:text-blue-700 mb-6"
          >
            ← Back to services
          </button>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-2xl font-semibold mb-6">
              Book {services.find(s => s.type === selectedService)?.name}
            </h2>

            <form onSubmit={handleBooking} className="space-y-4">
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
                <label className="block text-sm font-medium text-gray-700 mb-2">Provider Name *</label>
                <input
                  type="text"
                  required
                  value={formData.providerName}
                  onChange={(e) => setFormData({ ...formData, providerName: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  placeholder="Provider or business name"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                  <label className="block text-sm font-medium text-gray-700 mb-2">Time *</label>
                  <input
                    type="time"
                    required
                    value={formData.time}
                    onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Price (£) *</label>
                <input
                  type="number"
                  required
                  min="0"
                  step="0.01"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  placeholder="0.00"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
                <textarea
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  rows={3}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  placeholder="Additional details"
                />
              </div>

              <div className="flex justify-end space-x-4 pt-4">
                <button
                  type="button"
                  onClick={() => setSelectedService(null)}
                  className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  Book Service
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
