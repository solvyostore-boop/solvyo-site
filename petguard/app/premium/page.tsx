'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { storage } from '@/lib/storage';
import { Crown, Check, Calendar, Shield, Users, PoundSterling, AlertTriangle, ArrowRight } from 'lucide-react';

export default function PremiumPage() {
  const [isPremium, setIsPremium] = useState(false);

  useEffect(() => {
    setIsPremium(storage.getUserSettings().plan === 'premium');
  }, []);

  const togglePremium = () => {
    const newPlan = isPremium ? 'free' : 'premium';
    storage.saveUserSettings({ plan: newPlan });
    setIsPremium(!isPremium);
  };

  const premiumFeatures = [
    {
      title: 'Daily Care',
      description: 'Track daily routines with checklists for water, food, activity, and more',
      icon: Calendar,
      href: '/premium/daily-care',
      bgColor: 'bg-blue-100',
      textColor: 'text-blue-600',
    },
    {
      title: 'Emergency Card',
      description: 'Create shareable emergency cards with QR codes for quick access',
      icon: Shield,
      href: '/premium/emergency-card',
      bgColor: 'bg-red-100',
      textColor: 'text-red-600',
    },
    {
      title: 'Shared Care',
      description: 'Invite family members or carers to help manage your pets',
      icon: Users,
      href: '/premium/shared-care',
      bgColor: 'bg-green-100',
      textColor: 'text-green-600',
    },
    {
      title: 'Expenses Tracker',
      description: 'Monitor and analyse pet-related costs',
      icon: PoundSterling,
      href: '/premium/expenses',
      bgColor: 'bg-purple-100',
      textColor: 'text-purple-600',
    },
    {
      title: 'Lost Pet Mode',
      description: 'Generate printable posters if your pet goes missing',
      icon: AlertTriangle,
      href: '/premium/lost-pet',
      bgColor: 'bg-yellow-100',
      textColor: 'text-yellow-600',
    },
  ];

  if (!isPremium) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full mb-4">
            <Crown className="h-10 w-10 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Upgrade to Premium</h1>
          <p className="text-xl text-gray-600">Unlock advanced features to better protect and care for your pets</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Monthly Plan */}
          <div className="bg-white rounded-lg shadow-lg border-2 border-gray-200 p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Monthly</h3>
            <div className="mb-6">
              <span className="text-5xl font-bold text-gray-900">£5.99</span>
              <span className="text-gray-600">/month</span>
            </div>
            <button
              onClick={togglePremium}
              className="w-full py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold mb-6"
            >
              Start Monthly Plan
            </button>
            <p className="text-sm text-gray-500">Billed monthly, cancel anytime</p>
          </div>

          {/* Annual Plan */}
          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg shadow-lg border-2 border-purple-300 p-8 relative">
            <div className="absolute top-4 right-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
              Best Value
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Annual</h3>
            <div className="mb-2">
              <span className="text-5xl font-bold text-gray-900">£59.99</span>
              <span className="text-gray-600">/year</span>
            </div>
            <p className="text-sm text-purple-600 font-semibold mb-4">Save £11.89 per year</p>
            <button
              onClick={togglePremium}
              className="w-full py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:from-purple-700 hover:to-pink-700 font-semibold mb-6"
            >
              Start Annual Plan
            </button>
            <p className="text-sm text-gray-500">One payment, full year access</p>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Premium Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {premiumFeatures.map((feature) => {
              const Icon = feature.icon;
              return (
                <div key={feature.title} className="flex items-start">
                  <div className={`p-2 rounded-lg ${feature.bgColor} mr-4 flex-shrink-0`}>
                    <Icon className={`h-6 w-6 ${feature.textColor}`} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">{feature.title}</h3>
                    <p className="text-sm text-gray-600">{feature.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-gray-50 rounded-lg p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">What's included in Free?</h2>
          <div className="space-y-2">
            <div className="flex items-center text-gray-700">
              <Check className="h-5 w-5 text-green-600 mr-3" />
              Unlimited pet profiles
            </div>
            <div className="flex items-center text-gray-700">
              <Check className="h-5 w-5 text-green-600 mr-3" />
              Health records management
            </div>
            <div className="flex items-center text-gray-700">
              <Check className="h-5 w-5 text-green-600 mr-3" />
              Reminders system
            </div>
            <div className="flex items-center text-gray-700">
              <Check className="h-5 w-5 text-green-600 mr-3" />
              Service marketplace & bookings
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg p-8 mb-8 text-white">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center mb-2">
              <Crown className="h-8 w-8 mr-2" />
              <h1 className="text-3xl font-bold">Premium Member</h1>
            </div>
            <p className="text-purple-100">You have access to all premium features</p>
          </div>
          <button
            onClick={togglePremium}
            className="px-6 py-2 bg-white text-purple-600 rounded-lg hover:bg-purple-50 font-semibold"
          >
            Manage Subscription
          </button>
        </div>
      </div>

      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Premium Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {premiumFeatures.map((feature) => {
            const Icon = feature.icon;
            return (
              <Link
                key={feature.title}
                href={feature.href}
                className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-all"
              >
                <div className={`inline-flex p-3 rounded-lg ${feature.bgColor} mb-4`}>
                  <Icon className={`h-8 w-8 ${feature.textColor}`} />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600 mb-4">{feature.description}</p>
                <div className="flex items-center text-blue-600 font-medium">
                  Open
                  <ArrowRight className="h-4 w-4 ml-1" />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
