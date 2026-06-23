import type { HousingListing } from '@/types';

export const housingListings: HousingListing[] = [
  {
    id: '1', title: 'Private room near Politecnico', price: 450, deposit: 900,
    location: 'Via Borsellino, Turin', country: 'Italy', city: 'Turin', distance: '0.8km from Politecnico di Torino',
    image: '/images/housing-room.jpg', features: ['Wifi', 'Kitchen', 'Washing Machine'],
    scamRisk: 'low', landlordVerified: true, rating: 4.6, reviewCount: 12,
    university: 'Politecnico di Torino',
  },
  {
    id: '2', title: 'Shared apartment in Padua center', price: 380, deposit: 760,
    location: 'Via Roma, Padua', country: 'Italy', city: 'Padua', distance: '1.2km from University of Padua',
    image: '/images/housing-room.jpg', features: ['Wifi', 'AC', 'Elevator'],
    scamRisk: 'low', landlordVerified: true, rating: 4.4, reviewCount: 8,
    university: 'University of Padua',
  },
  {
    id: '3', title: 'Studio near Sapienza', price: 550, deposit: 1100,
    location: 'Via Tiburtina, Rome', country: 'Italy', city: 'Rome', distance: '0.5km from Sapienza University',
    image: '/images/housing-room.jpg', features: ['Wifi', 'Kitchen', 'Bills Included'],
    scamRisk: 'medium', landlordVerified: false, rating: 4.1, reviewCount: 5,
    university: 'Sapienza University',
  },
  {
    id: '4', title: 'Student residence in Milan', price: 520, deposit: 1040,
    location: 'Corso Buenos Aires, Milan', country: 'Italy', city: 'Milan', distance: '1.5km from University of Milan',
    image: '/images/housing-room.jpg', features: ['Wifi', 'Gym', 'Laundry'],
    scamRisk: 'low', landlordVerified: true, rating: 4.7, reviewCount: 23,
    university: 'University of Milan',
  },
  {
    id: '5', title: 'Luxury Studio Near NYU', price: 1800, deposit: 1800,
    location: 'Greenwich Village, NY', country: 'USA', city: 'New York', distance: '0.3km from NYU',
    image: '/images/housing-room.jpg', features: ['Wifi', 'AC', 'Gym', 'Laundry'],
    scamRisk: 'low', landlordVerified: true, rating: 4.9, reviewCount: 41,
    university: 'New York University',
  },
  {
    id: '6', title: 'Shared Room Near MIT', price: 1200, deposit: 1200,
    location: 'Cambridge, MA', country: 'USA', city: 'Cambridge', distance: '1.1km from MIT',
    image: '/images/housing-room.jpg', features: ['Wifi', 'Kitchen'],
    scamRisk: 'medium', landlordVerified: false, rating: 4.3, reviewCount: 11,
    university: 'MIT',
  },
  {
    id: '7', title: 'Cozy Room in Munich', price: 650, deposit: 1300,
    location: 'Schwabing, Munich', country: 'Germany', city: 'Munich', distance: '1.0km from TU Munich',
    image: '/images/housing-room.jpg', features: ['Wifi', 'Kitchen', 'Washing Machine'],
    scamRisk: 'low', landlordVerified: true, rating: 4.8, reviewCount: 29,
    university: 'TU Munich',
  },
  {
    id: '8', title: 'Apartment near TU Berlin', price: 500, deposit: 1000,
    location: 'Charlottenburg, Berlin', country: 'Germany', city: 'Berlin', distance: '0.8km from TU Berlin',
    image: '/images/housing-room.jpg', features: ['Wifi', 'AC', 'Parking'],
    scamRisk: 'low', landlordVerified: true, rating: 4.5, reviewCount: 14,
    university: 'TU Berlin',
  }
];
