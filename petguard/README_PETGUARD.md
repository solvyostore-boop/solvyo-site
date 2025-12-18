# PetGuard - Complete Pet Management Application

A comprehensive pet management application designed to help pet owners organise, care for, and protect their pets in everyday life and emergencies.

## Features

### Free Plan
- **Pet Profiles** - Manage unlimited pets with species-specific icons (dog, cat, bird, rabbit, other)
- **Health Records** - Track vaccinations, medications, and veterinary visits
- **Reminders** - Never miss important pet care tasks
- **Service Marketplace** - Book grooming, walking, training, vet consultations, boarding, and pet sitting
- **My Bookings** - Manage and track all your service bookings

### Premium Plan (£5.99/month or £59.99/year)
- **Daily Care Checklist** - Track daily routines (water, food, activity, play, hygiene, rest)
- **Pet Emergency Card** - Create shareable emergency cards with QR codes
- **Shared Care** - Invite family members or carers with customisable permissions
- **Expenses Tracker** - Monitor pet costs with monthly and yearly totals
- **Lost Pet Mode** - Generate printable posters if your pet goes missing

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **Icons**: Lucide React
- **QR Codes**: qrcode.react
- **Storage**: localStorage (client-side)

## Getting Started

### Prerequisites
- Node.js 18+ and npm

### Installation

1. Navigate to the petguard directory:
```bash
cd petguard
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Building for Production

```bash
npm run build
npm start
```

## Project Structure

```
petguard/
├── app/                    # Next.js App Router pages
│   ├── pets/              # Pet management
│   ├── health/            # Health records
│   ├── reminders/         # Reminders system
│   ├── marketplace/       # Service marketplace
│   ├── bookings/          # Booking management
│   └── premium/           # Premium features
│       ├── daily-care/    # Daily care checklist
│       ├── emergency-card/# Emergency cards with QR
│       ├── shared-care/   # Invite system
│       ├── expenses/      # Expense tracker
│       └── lost-pet/      # Lost pet posters
├── components/            # Reusable React components
├── lib/                   # Utility functions and storage
│   ├── storage.ts         # localStorage wrapper
│   └── utils.ts           # Helper functions
└── types/                 # TypeScript type definitions
    └── index.ts           # All application types
```

## Key Features

### Species-Specific Icons
Each pet type has a unique icon:
- 🐕 Dog
- 🐈 Cat
- 🐦 Bird
- 🐰 Rabbit
- 🐾 Other

### Emergency Features
- **Emergency Cards**: Create cards with medications, allergies, vet info, and emergency contacts
- **QR Code Generation**: Share emergency cards via QR codes
- **Lost Pet Mode**: Generate professional printable posters

### Data Persistence
All data is stored locally in the browser using localStorage. Data persists across sessions.

## Design Principles

- **Professional & Trustworthy**: Clean, modern UI that inspires confidence
- **User-Friendly**: Intuitive navigation and clear empty states
- **British English**: Uses en-GB locale throughout
- **Responsive**: Mobile-first design with adaptive navigation
- **Accessible**: Clear labels, good contrast, and semantic HTML

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Contributing

This is a demonstration project. For production use, consider:
- Adding a backend API
- Implementing user authentication
- Using a database instead of localStorage
- Adding email notifications for reminders
- Implementing real payment processing for Premium

## License

This project is created as a demonstration application.

## Support

For questions or issues, please refer to the documentation or contact support.

---

Built with ❤️ for pet owners everywhere
