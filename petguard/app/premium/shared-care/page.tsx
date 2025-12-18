'use client';

import { useEffect, useState } from 'react';
import { storage } from '@/lib/storage';
import { Pet, SharedAccess } from '@/types';
import { ArrowLeft, Users, Plus, Copy, Check, Trash2 } from 'lucide-react';
import Link from 'next/link';
import { generateId } from '@/lib/utils';

export default function SharedCarePage() {
  const [pets, setPets] = useState<Pet[]>([]);
  const [sharedAccess, setSharedAccess] = useState<SharedAccess[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    petId: '',
    inviteeName: '',
    permissions: 'view' as SharedAccess['permissions'],
  });
  const [isPremium, setIsPremium] = useState(true);

  useEffect(() => {
    setPets(storage.getPets());
    setSharedAccess(storage.getSharedAccess());
    setIsPremium(storage.getUserSettings().plan === 'premium');
  }, []);

  const createInvite = (e: React.FormEvent) => {
    e.preventDefault();
    
    const inviteLink = `${typeof window !== 'undefined' ? window.location.origin : ''}/shared/${generateId()}`;
    const newAccess: SharedAccess = {
      id: generateId(),
      ...formData,
      inviteLink,
      createdAt: new Date().toISOString(),
    };

    const updated = [...sharedAccess, newAccess];
    storage.saveSharedAccess(updated);
    setSharedAccess(updated);
    setShowForm(false);
    setFormData({ petId: '', inviteeName: '', permissions: 'view' });
  };

  const copyLink = (link: string, id: string) => {
    navigator.clipboard.writeText(link);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  const deleteAccess = (id: string) => {
    const updated = sharedAccess.filter(a => a.id !== id);
    storage.saveSharedAccess(updated);
    setSharedAccess(updated);
  };

  if (!isPremium) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Premium Feature</h2>
          <p className="text-gray-600 mb-6">Shared Care is only available to Premium members.</p>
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
            <Users className="h-8 w-8 text-green-600 mr-3" />
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Shared Care</h1>
              <p className="text-gray-600">Invite others to help care for your pets</p>
            </div>
          </div>
          <button
            onClick={() => setShowForm(!showForm)}
            className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            <Plus className="h-5 w-5 mr-2" />
            Create Invite
          </button>
        </div>

        {showForm && (
          <div className="mb-6 p-4 bg-gray-50 rounded-lg">
            <h3 className="font-semibold text-gray-900 mb-4">Create New Invite</h3>
            <form onSubmit={createInvite} className="space-y-4">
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
                <label className="block text-sm font-medium text-gray-700 mb-2">Invitee Name</label>
                <input
                  type="text"
                  required
                  value={formData.inviteeName}
                  onChange={(e) => setFormData({ ...formData, inviteeName: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  placeholder="Person's name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Permission Level</label>
                <select
                  value={formData.permissions}
                  onChange={(e) => setFormData({ ...formData, permissions: e.target.value as SharedAccess['permissions'] })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                >
                  <option value="view">View - Can view pet information</option>
                  <option value="care">Care - Can update daily care</option>
                  <option value="manage">Manage - Full access to manage pet</option>
                </select>
              </div>

              <div className="flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  Create Invite
                </button>
              </div>
            </form>
          </div>
        )}

        {sharedAccess.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            <Users className="h-12 w-12 mx-auto mb-3 text-gray-300" />
            <p>No shared access yet</p>
            <p className="text-sm">Create an invite to share pet care with others</p>
          </div>
        ) : (
          <div className="space-y-4">
            {sharedAccess.map((access) => {
              const pet = pets.find(p => p.id === access.petId);
              return (
                <div key={access.id} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="font-semibold text-gray-900">{access.inviteeName}</h3>
                      <p className="text-sm text-gray-600">{pet?.name}</p>
                      <span className="inline-block mt-1 px-2 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded capitalize">
                        {access.permissions}
                      </span>
                    </div>
                    <button
                      onClick={() => deleteAccess(access.id)}
                      className="text-red-600 hover:text-red-700 p-2"
                    >
                      <Trash2 className="h-5 w-5" />
                    </button>
                  </div>

                  <div className="flex items-center space-x-2">
                    <input
                      type="text"
                      readOnly
                      value={access.inviteLink}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg bg-gray-50 text-sm"
                    />
                    <button
                      onClick={() => copyLink(access.inviteLink, access.id)}
                      className="p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                    >
                      {copied === access.id ? <Check className="h-5 w-5" /> : <Copy className="h-5 w-5" />}
                    </button>
                  </div>
                  <p className="text-xs text-gray-500 mt-2">
                    Created: {new Date(access.createdAt).toLocaleDateString('en-GB')}
                  </p>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
