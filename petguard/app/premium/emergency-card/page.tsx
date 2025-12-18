'use client';

import { useEffect, useState } from 'react';
import { storage } from '@/lib/storage';
import { Pet, EmergencyCard } from '@/types';
import { ArrowLeft, Shield, Share2, Copy, Check } from 'lucide-react';
import Link from 'next/link';
import dynamic from 'next/dynamic';

const QRCode = dynamic(() => import('qrcode.react').then(mod => mod.QRCodeSVG), { ssr: false });

export default function EmergencyCardPage() {
  const [pets, setPets] = useState<Pet[]>([]);
  const [selectedPet, setSelectedPet] = useState<string>('');
  const [card, setCard] = useState<EmergencyCard | null>(null);
  const [copied, setCopied] = useState(false);
  const [isPremium, setIsPremium] = useState(true);

  useEffect(() => {
    setPets(storage.getPets());
    setIsPremium(storage.getUserSettings().plan === 'premium');
  }, []);

  useEffect(() => {
    if (selectedPet) {
      const cards = storage.getEmergencyCards();
      const existing = cards.find(c => c.petId === selectedPet);
      
      if (existing) {
        setCard(existing);
      } else {
        setCard({
          petId: selectedPet,
          medications: '',
          allergies: '',
          veterinarian: '',
          veterinarianPhone: '',
          emergencyContact: '',
          emergencyContactPhone: '',
          additionalNotes: '',
        });
      }
    }
  }, [selectedPet]);

  const saveCard = () => {
    if (!card) return;
    
    const cards = storage.getEmergencyCards();
    const otherCards = cards.filter(c => c.petId !== card.petId);
    storage.saveEmergencyCards([...otherCards, card]);
    alert('Emergency card saved successfully!');
  };

  const shareLink = typeof window !== 'undefined' 
    ? `${window.location.origin}/emergency/${selectedPet}`
    : '';

  const copyLink = () => {
    navigator.clipboard.writeText(shareLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!isPremium) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Premium Feature</h2>
          <p className="text-gray-600 mb-6">Emergency Cards are only available to Premium members.</p>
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
        <div className="flex items-center mb-4">
          <Shield className="h-8 w-8 text-red-600 mr-3" />
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Pet Emergency Card</h1>
            <p className="text-gray-600">Critical information for emergencies</p>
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
              <option key={pet.id} value={pet.id}>{pet.name}</option>
            ))}
          </select>
        </div>

        {card && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Medications</label>
              <textarea
                value={card.medications}
                onChange={(e) => setCard({ ...card, medications: e.target.value })}
                rows={3}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                placeholder="List current medications"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Allergies</label>
              <textarea
                value={card.allergies}
                onChange={(e) => setCard({ ...card, allergies: e.target.value })}
                rows={2}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                placeholder="Known allergies"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Veterinarian Name</label>
                <input
                  type="text"
                  value={card.veterinarian}
                  onChange={(e) => setCard({ ...card, veterinarian: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  placeholder="Vet name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Vet Phone</label>
                <input
                  type="tel"
                  value={card.veterinarianPhone}
                  onChange={(e) => setCard({ ...card, veterinarianPhone: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  placeholder="Phone number"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Emergency Contact</label>
                <input
                  type="text"
                  value={card.emergencyContact}
                  onChange={(e) => setCard({ ...card, emergencyContact: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  placeholder="Contact name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Emergency Phone</label>
                <input
                  type="tel"
                  value={card.emergencyContactPhone}
                  onChange={(e) => setCard({ ...card, emergencyContactPhone: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  placeholder="Phone number"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Additional Notes</label>
              <textarea
                value={card.additionalNotes}
                onChange={(e) => setCard({ ...card, additionalNotes: e.target.value })}
                rows={3}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                placeholder="Any other important information"
              />
            </div>

            <button
              onClick={saveCard}
              className="w-full py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold"
            >
              Save Emergency Card
            </button>

            {selectedPet && (
              <div className="border-t pt-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Share Emergency Card</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <p className="text-sm text-gray-600 mb-3">QR Code</p>
                    <div className="bg-white p-4 rounded-lg border border-gray-200 inline-block">
                      <QRCode value={shareLink} size={200} />
                    </div>
                    <p className="text-xs text-gray-500 mt-2">Scan to access emergency card</p>
                  </div>

                  <div>
                    <p className="text-sm text-gray-600 mb-3">Share Link</p>
                    <div className="flex items-center space-x-2">
                      <input
                        type="text"
                        readOnly
                        value={shareLink}
                        className="flex-1 px-4 py-2 border border-gray-300 rounded-lg bg-gray-50 text-sm"
                      />
                      <button
                        onClick={copyLink}
                        className="p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                      >
                        {copied ? <Check className="h-5 w-5" /> : <Copy className="h-5 w-5" />}
                      </button>
                    </div>
                    <button
                      onClick={() => {/* Share functionality */}}
                      className="mt-3 w-full flex items-center justify-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                    >
                      <Share2 className="h-4 w-4 mr-2" />
                      Share Card
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
