'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { storage } from '@/lib/storage';
import { Pet } from '@/types';
import { ArrowLeft, Dog, Cat, Bird, Rabbit, PawPrint, Edit, Trash2 } from 'lucide-react';
import { calculateAge } from '@/lib/utils';

export default function PetDetailPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const [pet, setPet] = useState<Pet | null>(null);

  useEffect(() => {
    const pets = storage.getPets();
    const foundPet = pets.find(p => p.id === params.id);
    setPet(foundPet || null);
  }, [params.id]);

  const deletePet = () => {
    if (confirm('Are you sure you want to delete this pet?')) {
      const pets = storage.getPets();
      const updated = pets.filter(p => p.id !== params.id);
      storage.savePets(updated);
      router.push('/pets');
    }
  };

  if (!pet) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center">
          <p className="text-gray-600">Pet not found</p>
          <Link href="/pets" className="text-blue-600 hover:text-blue-700 mt-4 inline-block">
            Back to Pets
          </Link>
        </div>
      </div>
    );
  }

  const getSpeciesIcon = (species: string) => {
    switch (species) {
      case 'dog': return <Dog className="h-12 w-12" />;
      case 'cat': return <Cat className="h-12 w-12" />;
      case 'bird': return <Bird className="h-12 w-12" />;
      case 'rabbit': return <Rabbit className="h-12 w-12" />;
      default: return <PawPrint className="h-12 w-12" />;
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link href="/pets" className="inline-flex items-center text-blue-600 hover:text-blue-700 mb-6">
        <ArrowLeft className="h-4 w-4 mr-1" />
        Back to Pets
      </Link>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className={`h-64 ${pet.photo ? 'bg-cover bg-center' : 'bg-gradient-to-br from-blue-400 to-blue-600'} flex items-center justify-center`}
          style={pet.photo ? { backgroundImage: `url(${pet.photo})` } : {}}
        >
          {!pet.photo && (
            <div className="text-white">
              {getSpeciesIcon(pet.species)}
            </div>
          )}
        </div>

        <div className="p-8">
          <div className="flex items-start justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{pet.name}</h1>
              <p className="text-xl text-gray-600 capitalize">{pet.species} • {pet.breed}</p>
              <p className="text-gray-500 mt-1">{calculateAge(pet.dateOfBirth)}</p>
            </div>
            <div className="flex space-x-2">
              <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg">
                <Edit className="h-5 w-5" />
              </button>
              <button onClick={deletePet} className="p-2 text-red-600 hover:bg-red-50 rounded-lg">
                <Trash2 className="h-5 w-5" />
              </button>
            </div>
          </div>

          {pet.isLost && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-700 font-semibold">⚠️ This pet is marked as lost</p>
              <Link href="/premium/lost-pet" className="text-red-600 hover:text-red-700 text-sm mt-1 inline-block">
                Manage lost pet details →
              </Link>
            </div>
          )}

          {pet.notes && (
            <div className="mb-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-2">Notes</h2>
              <p className="text-gray-600">{pet.notes}</p>
            </div>
          )}

          <div className="border-t pt-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Link
                href="/health"
                className="p-4 border border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors text-center"
              >
                <p className="font-medium text-gray-900">View Health Records</p>
              </Link>
              <Link
                href="/reminders"
                className="p-4 border border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors text-center"
              >
                <p className="font-medium text-gray-900">Set Reminder</p>
              </Link>
              <Link
                href="/marketplace"
                className="p-4 border border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors text-center"
              >
                <p className="font-medium text-gray-900">Book Service</p>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
