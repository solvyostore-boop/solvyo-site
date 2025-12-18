import { PetSpecies } from '@/types';

export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

export function formatDate(date: string): string {
  return new Date(date).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-GB', {
    style: 'currency',
    currency: 'GBP'
  }).format(amount);
}

export function calculateAge(dateOfBirth: string): string {
  const birth = new Date(dateOfBirth);
  const now = new Date();
  const years = now.getFullYear() - birth.getFullYear();
  const months = now.getMonth() - birth.getMonth();
  
  if (years === 0) {
    return `${months + (months === 1 ? ' month' : ' months')} old`;
  }
  
  if (months < 0 || (months === 0 && now.getDate() < birth.getDate())) {
    return `${years - 1} ${years - 1 === 1 ? 'year' : 'years'} old`;
  }
  
  return `${years} ${years === 1 ? 'year' : 'years'} old`;
}

export function getSpeciesEmoji(species: PetSpecies): string {
  const emojis: Record<PetSpecies, string> = {
    dog: '🐕',
    cat: '🐈',
    bird: '🐦',
    rabbit: '🐰',
    other: '🐾'
  };
  return emojis[species];
}

export function getServiceName(serviceType: string): string {
  const names: Record<string, string> = {
    grooming: 'Grooming',
    walking: 'Walking',
    training: 'Training',
    'vet-consultation': 'Vet Consultation',
    boarding: 'Boarding',
    'pet-sitting': 'Pet Sitting'
  };
  return names[serviceType] || serviceType;
}

export function isPremiumFeature(feature: string): boolean {
  const premiumFeatures = [
    'daily-care',
    'emergency-card',
    'shared-care',
    'expenses',
    'lost-pet-poster'
  ];
  return premiumFeatures.includes(feature);
}
