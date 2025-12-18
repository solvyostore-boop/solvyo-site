'use client';

import { Pet, HealthRecord, Reminder, ServiceBooking, DailyCareItem, EmergencyCard, SharedAccess, Expense, UserSettings } from '@/types';

// Storage utility functions
const isBrowser = typeof window !== 'undefined';

export const storage = {
  // Pets
  getPets: (): Pet[] => {
    if (!isBrowser) return [];
    const data = localStorage.getItem('petguard_pets');
    return data ? JSON.parse(data) : [];
  },
  savePets: (pets: Pet[]) => {
    if (!isBrowser) return;
    localStorage.setItem('petguard_pets', JSON.stringify(pets));
  },

  // Health Records
  getHealthRecords: (): HealthRecord[] => {
    if (!isBrowser) return [];
    const data = localStorage.getItem('petguard_health_records');
    return data ? JSON.parse(data) : [];
  },
  saveHealthRecords: (records: HealthRecord[]) => {
    if (!isBrowser) return;
    localStorage.setItem('petguard_health_records', JSON.stringify(records));
  },

  // Reminders
  getReminders: (): Reminder[] => {
    if (!isBrowser) return [];
    const data = localStorage.getItem('petguard_reminders');
    return data ? JSON.parse(data) : [];
  },
  saveReminders: (reminders: Reminder[]) => {
    if (!isBrowser) return;
    localStorage.setItem('petguard_reminders', JSON.stringify(reminders));
  },

  // Bookings
  getBookings: (): ServiceBooking[] => {
    if (!isBrowser) return [];
    const data = localStorage.getItem('petguard_bookings');
    return data ? JSON.parse(data) : [];
  },
  saveBookings: (bookings: ServiceBooking[]) => {
    if (!isBrowser) return;
    localStorage.setItem('petguard_bookings', JSON.stringify(bookings));
  },

  // Daily Care (Premium)
  getDailyCare: (): DailyCareItem[] => {
    if (!isBrowser) return [];
    const data = localStorage.getItem('petguard_daily_care');
    return data ? JSON.parse(data) : [];
  },
  saveDailyCare: (items: DailyCareItem[]) => {
    if (!isBrowser) return;
    localStorage.setItem('petguard_daily_care', JSON.stringify(items));
  },

  // Emergency Cards (Premium)
  getEmergencyCards: (): EmergencyCard[] => {
    if (!isBrowser) return [];
    const data = localStorage.getItem('petguard_emergency_cards');
    return data ? JSON.parse(data) : [];
  },
  saveEmergencyCards: (cards: EmergencyCard[]) => {
    if (!isBrowser) return;
    localStorage.setItem('petguard_emergency_cards', JSON.stringify(cards));
  },

  // Shared Access (Premium)
  getSharedAccess: (): SharedAccess[] => {
    if (!isBrowser) return [];
    const data = localStorage.getItem('petguard_shared_access');
    return data ? JSON.parse(data) : [];
  },
  saveSharedAccess: (access: SharedAccess[]) => {
    if (!isBrowser) return;
    localStorage.setItem('petguard_shared_access', JSON.stringify(access));
  },

  // Expenses (Premium)
  getExpenses: (): Expense[] => {
    if (!isBrowser) return [];
    const data = localStorage.getItem('petguard_expenses');
    return data ? JSON.parse(data) : [];
  },
  saveExpenses: (expenses: Expense[]) => {
    if (!isBrowser) return;
    localStorage.setItem('petguard_expenses', JSON.stringify(expenses));
  },

  // User Settings
  getUserSettings: (): UserSettings => {
    if (!isBrowser) return { plan: 'free' };
    const data = localStorage.getItem('petguard_user_settings');
    return data ? JSON.parse(data) : { plan: 'free' };
  },
  saveUserSettings: (settings: UserSettings) => {
    if (!isBrowser) return;
    localStorage.setItem('petguard_user_settings', JSON.stringify(settings));
  },
};
