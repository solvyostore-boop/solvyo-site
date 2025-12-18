'use client';

import { useEffect, useState } from 'react';
import { storage } from '@/lib/storage';
import { Pet, LostPetDetails } from '@/types';
import { ArrowLeft, AlertTriangle, Printer, Download } from 'lucide-react';
import Link from 'next/link';

export default function LostPetPage() {
  const [pets, setPets] = useState<Pet[]>([]);
  const [selectedPet, setSelectedPet] = useState<string>('');
  const [isPremium, setIsPremium] = useState(true);
  const [lostDetails, setLostDetails] = useState<LostPetDetails>({
    lastSeenLocation: '',
    lastSeenDate: '',
    contactInfo: '',
    additionalNotes: '',
  });

  useEffect(() => {
    setPets(storage.getPets());
    setIsPremium(storage.getUserSettings().plan === 'premium');
  }, []);

  useEffect(() => {
    if (selectedPet) {
      const pet = pets.find(p => p.id === selectedPet);
      if (pet?.isLost && pet.lostDetails) {
        setLostDetails(pet.lostDetails);
      } else {
        setLostDetails({
          lastSeenLocation: '',
          lastSeenDate: new Date().toISOString().split('T')[0],
          contactInfo: '',
          additionalNotes: '',
        });
      }
    }
  }, [selectedPet, pets]);

  const markAsLost = () => {
    if (!selectedPet) return;

    const allPets = storage.getPets();
    const updated = allPets.map(p =>
      p.id === selectedPet
        ? { ...p, isLost: true, lostDetails }
        : p
    );
    storage.savePets(updated);
    setPets(updated);
    alert('Pet marked as lost. You can now generate a poster.');
  };

  const markAsFound = () => {
    if (!selectedPet) return;

    const allPets = storage.getPets();
    const updated = allPets.map(p =>
      p.id === selectedPet
        ? { ...p, isLost: false, lostDetails: undefined }
        : p
    );
    storage.savePets(updated);
    setPets(updated);
    alert('Great news! Pet marked as found.');
  };

  const generatePoster = () => {
    window.print();
  };

  if (!isPremium) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Premium Feature</h2>
          <p className="text-gray-600 mb-6">Lost Pet Mode is only available to Premium members.</p>
          <Link href="/premium" className="inline-block px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
            Upgrade to Premium
          </Link>
        </div>
      </div>
    );
  }

  const selectedPetData = pets.find(p => p.id === selectedPet);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="no-print">
        <Link href="/premium" className="inline-flex items-center text-blue-600 hover:text-blue-700 mb-6">
          <ArrowLeft className="h-4 w-4 mr-1" />
          Back to Premium
        </Link>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6 no-print">
        <div className="flex items-center mb-6">
          <AlertTriangle className="h-8 w-8 text-yellow-600 mr-3" />
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Lost Pet Mode</h1>
            <p className="text-gray-600">Generate posters if your pet goes missing</p>
          </div>
        </div>

        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">Select Pet</label>
          <select
            value={selectedPet}
            onChange={(e) => setSelectedPet(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Choose a pet</option>
            {pets.map((pet) => (
              <option key={pet.id} value={pet.id}>
                {pet.name} {pet.isLost ? '(Lost)' : ''}
              </option>
            ))}
          </select>
        </div>

        {selectedPet && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Last Seen Location *</label>
              <input
                type="text"
                required
                value={lostDetails.lastSeenLocation}
                onChange={(e) => setLostDetails({ ...lostDetails, lastSeenLocation: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                placeholder="e.g., Victoria Park, London"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Last Seen Date *</label>
              <input
                type="date"
                required
                value={lostDetails.lastSeenDate}
                onChange={(e) => setLostDetails({ ...lostDetails, lastSeenDate: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Contact Information *</label>
              <input
                type="text"
                required
                value={lostDetails.contactInfo}
                onChange={(e) => setLostDetails({ ...lostDetails, contactInfo: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                placeholder="Phone number or email"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Additional Notes</label>
              <textarea
                value={lostDetails.additionalNotes}
                onChange={(e) => setLostDetails({ ...lostDetails, additionalNotes: e.target.value })}
                rows={3}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                placeholder="Any distinctive features or behaviours"
              />
            </div>

            <div className="flex space-x-4">
              {!selectedPetData?.isLost ? (
                <button
                  onClick={markAsLost}
                  className="flex-1 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 font-semibold"
                >
                  Mark as Lost
                </button>
              ) : (
                <>
                  <button
                    onClick={markAsFound}
                    className="flex-1 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 font-semibold"
                  >
                    Mark as Found
                  </button>
                  <button
                    onClick={generatePoster}
                    className="flex-1 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold flex items-center justify-center"
                  >
                    <Printer className="h-5 w-5 mr-2" />
                    Generate Poster
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Printable Poster */}
      {selectedPet && selectedPetData?.isLost && (
        <div className="print-only bg-white p-8 text-center">
          <h1 className="text-6xl font-bold text-red-600 mb-8">LOST PET</h1>
          
          <div className="mb-6">
            {selectedPetData.photo ? (
              <img src={selectedPetData.photo} alt={selectedPetData.name} className="w-64 h-64 mx-auto object-cover rounded-lg" />
            ) : (
              <div className="w-64 h-64 mx-auto bg-gray-200 rounded-lg flex items-center justify-center">
                <span className="text-6xl">{selectedPetData.species === 'dog' ? '🐕' : selectedPetData.species === 'cat' ? '🐈' : '🐾'}</span>
              </div>
            )}
          </div>

          <div className="space-y-4 text-left max-w-2xl mx-auto">
            <div className="text-4xl font-bold">{selectedPetData.name}</div>
            <div className="text-2xl capitalize">{selectedPetData.species} • {selectedPetData.breed}</div>
            
            <div className="border-t-2 border-gray-300 pt-4 mt-4">
              <p className="text-xl mb-2"><strong>Last Seen:</strong> {lostDetails.lastSeenLocation}</p>
              <p className="text-xl mb-2"><strong>Date:</strong> {new Date(lostDetails.lastSeenDate).toLocaleDateString('en-GB')}</p>
              <p className="text-xl mb-4"><strong>Contact:</strong> {lostDetails.contactInfo}</p>
              
              {lostDetails.additionalNotes && (
                <p className="text-lg text-gray-700">{lostDetails.additionalNotes}</p>
              )}
            </div>

            <div className="bg-yellow-100 p-6 rounded-lg mt-6">
              <p className="text-2xl font-bold">PLEASE CALL IF YOU HAVE SEEN THIS PET</p>
              <p className="text-3xl font-bold mt-2">{lostDetails.contactInfo}</p>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        @media print {
          .no-print {
            display: none !important;
          }
          .print-only {
            display: block !important;
          }
        }
        @media not print {
          .print-only {
            display: none !important;
          }
        }
      `}</style>
    </div>
  );
}
