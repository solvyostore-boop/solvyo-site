'use client';

import { Dog, Cat, Bird, Rabbit, PawPrint } from 'lucide-react';
import { PetSpecies } from '@/types';

interface PetIconProps {
  species: PetSpecies;
  className?: string;
}

export function PetIcon({ species, className = "h-6 w-6" }: PetIconProps) {
  const icons = {
    dog: Dog,
    cat: Cat,
    bird: Bird,
    rabbit: Rabbit,
    other: PawPrint,
  };

  const Icon = icons[species];
  return <Icon className={className} />;
}
