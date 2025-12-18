// Core types for PetGuard application

export type PetSpecies = 'dog' | 'cat' | 'bird' | 'rabbit' | 'other';

export interface Pet {
  id: string;
  name: string;
  species: PetSpecies;
  breed: string;
  dateOfBirth: string;
  photo?: string;
  notes: string;
  isLost?: boolean;
  lostDetails?: LostPetDetails;
}

export interface LostPetDetails {
  lastSeenLocation: string;
  lastSeenDate: string;
  contactInfo: string;
  additionalNotes: string;
}

export interface HealthRecord {
  id: string;
  petId: string;
  type: 'vaccine' | 'medication' | 'vet-visit' | 'other';
  title: string;
  date: string;
  notes: string;
  veterinarian?: string;
}

export interface Reminder {
  id: string;
  petId: string;
  title: string;
  type: 'vaccine' | 'deworming' | 'medication' | 'appointment' | 'other';
  date: string;
  notes: string;
  completed: boolean;
}

export interface ServiceBooking {
  id: string;
  petId: string;
  serviceType: 'grooming' | 'walking' | 'training' | 'vet-consultation' | 'boarding' | 'pet-sitting';
  providerName: string;
  date: string;
  time: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  price: number;
  notes: string;
}

export interface DailyCareItem {
  id: string;
  petId: string;
  date: string;
  water: boolean;
  food: boolean;
  activity: boolean;
  play: boolean;
  hygiene: boolean;
  rest: boolean;
}

export interface EmergencyCard {
  petId: string;
  medications: string;
  allergies: string;
  veterinarian: string;
  veterinarianPhone: string;
  emergencyContact: string;
  emergencyContactPhone: string;
  additionalNotes: string;
}

export interface SharedAccess {
  id: string;
  petId: string;
  inviteLink: string;
  inviteeName: string;
  permissions: 'view' | 'care' | 'manage';
  createdAt: string;
}

export interface Expense {
  id: string;
  petId: string;
  category: 'food' | 'veterinary' | 'grooming' | 'other';
  amount: number;
  description: string;
  date: string;
}

export type UserPlan = 'free' | 'premium';

export interface UserSettings {
  plan: UserPlan;
  premiumExpiresAt?: string;
}
