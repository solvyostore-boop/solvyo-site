'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { storage } from '@/lib/storage';
import { Pet } from '@/types';
import { Plus, Dog, Cat, Bird, Rabbit, PawPrint } from 'lucide-react';
import { calculateAge } from '@/lib/utils';

export default function PetsPage() {
  const [pets, setPets] = useState<Pet[]>([]);

  useEffect(() => {
    setPets(storage.getPets());
  }, []);

  const getSpeciesIcon = (species: string) => {
    switch (species) {
      case 'dog': return <Dog className="h-8 w-8" />;
      case 'cat': return <Cat className="h-8 w-8" />;
      case 'bird': return <Bird className="h-8 w-8" />;
      case 'rabbit': return <Rabbit className="h-8 w-8" />;
      default: return <PawPrint className="h-8 w-8" />;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">My Pets</h1>
          <p className="mt-2 text-gray-600">Manage your pet profiles</p>
        </div>
        <Link
          href="/pets/new"
          className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus className="h-5 w-5 mr-2" />
          Add Pet
        </Link>
      </div>

      {pets.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-lg shadow-sm border border-gray-200">
          <PawPrint className="h-16 w-16 mx-auto mb-4 text-gray-300" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No pets yet</h3>
          <p className="text-gray-600 mb-6">Start by adding your first pet to PetGuard</p>
          <Link
            href="/pets/new"
            className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Plus className="h-5 w-5 mr-2" />
            Add Your First Pet
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {pets.map((pet) => (
            <Link
              key={pet.id}
              href={`/pets/${pet.id}`}
              className="bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-all overflow-hidden"
            >
              <div className={`h-32 ${pet.photo ? 'bg-cover bg-center' : 'bg-gradient-to-br from-blue-400 to-blue-600'} flex items-center justify-center`}
                style={pet.photo ? { backgroundImage: `url(${pet.photo})` } : {}}
              >
                {!pet.photo && (
                  <div className="text-white">
                    {getSpeciesIcon(pet.species)}
                  </div>
                )}
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-xl font-semibold text-gray-900">{pet.name}</h3>
                  {pet.isLost && (
                    <span className="px-2 py-1 bg-red-100 text-red-700 text-xs font-medium rounded">
                      Lost
                    </span>
                  )}
                </div>
                <p className="text-gray-600 text-sm mb-1 capitalize">{pet.species} • {pet.breed}</p>
                <p className="text-gray-500 text-sm">{calculateAge(pet.dateOfBirth)}</p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
