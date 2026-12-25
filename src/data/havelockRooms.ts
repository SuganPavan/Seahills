import { cld, cldList } from './cloudinary';

export interface HavelockRoom {
  slug: string;
  name: string;
  size: string;
  roomCount: string;
  guests: string;
  subtitle: string;
  description: string;
  fullDescription: string;
  heroImage: string;
  youtubeUrl?: string;
  gallery: string[];
  highlights: string[];
  amenities: string[];
}

export const havelockBookingUrl = 'https://letsbook.me/booking/seahillsresorthavelock';

function readRoomGallery(folderName: string): string[] {
  return cldList(`/images/Havelock/${folderName}`, /\.(jpe?g|png|webp|avif)$/i).map((e) => e.url);
}

const bambooGallery = readRoomGallery('Bamboo Saa Rooms');
const bougainvilleaGallery = readRoomGallery('La Bougainvillea with Bathtub Rooms');

export const havelockRooms: HavelockRoom[] = [
  {
    slug: 'bamboo-saa-rooms',
    name: 'Bamboo Saa Rooms',
    youtubeUrl: 'https://www.youtube.com/watch?v=y8fW10FzBEM',
    size: '410 sq. ft.',
    roomCount: '25 Rooms',
    guests: 'Forest or Pool View (Subject to Availability)',
    subtitle: 'Private Balcony · Cane-Inspired Interiors',
    description:
      'Spanning 410 sq. ft., our 25 Bamboo Saa Rooms at Sea Hills Resort in Havelock Island (Swaraj Dweep) feature cane-inspired interiors, a private balcony with forest or pool views (subject to availability), air conditioning, and Wi-Fi.',
    fullDescription:
      'Bamboo Saa Rooms at Sea Hills Resort in Shyam Nagar, Havelock Island (Swaraj Dweep) offer 25 spacious 410 sq. ft. accommodations crafted with cane-inspired interiors and a private balcony. Views overlook the surrounding forest or the resort swimming pool, depending on room allocation and availability. Each room includes air conditioning, ceiling fan, Wi-Fi, seating area, work desk, tea/coffee kettle, RO water, blackout curtains, and daily housekeeping, with an extra mattress available at an additional charge.',
    heroImage:
      bambooGallery[0] ||
      'https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto:good,w_900,c_limit/v1795775257/sea-hills-andaman/images/rooms-collection/hl-bamboo-saa-1.jpg',
    gallery: bambooGallery,
    highlights: [
      '410 sq. ft. Room',
      'Private Balcony',
      'Cane-Inspired Interiors',
      'Forest or Pool View*',
      'Extra Mattress (Additional Charge)',
    ],
    amenities: [
      'Air Conditioning',
      'Ceiling Fan',
      'Seating Area',
      'Wi-Fi',
      'Telephone',
      'Intercom',
      'Work Desk',
      'Charging Points',
      'Closet',
      'Hangers',
      'Clothes Rack',
      'Bathroom',
      'Toiletries',
      'Cotton Towels',
      'Hair Dryer on Request',
      'Iron / Ironing Board on Request',
      'Tea / Coffee Kettle',
      'RO Water',
      'Daily Housekeeping',
      'In-Room Safe',
      'Smoke Alarm',
      'Private Balcony',
      'Blackout Curtains',
      'Extra Mattress at Additional Charge',
    ],
  },
  {
    slug: 'la-bougainvillea-bathtub',
    name: 'La Bougainvillea Rooms with Bathtub',
    size: '410 sq. ft.',
    roomCount: '15 Rooms',
    guests: 'Private Bathtub · Forest or Pool View (Subject to Availability)',
    subtitle: 'Private Balcony · Mini Bar (Chargeable)',
    description:
      'Spanning 410 sq. ft., our 15 La Bougainvillea Rooms with Bathtub at Sea Hills Resort in Havelock Island (Swaraj Dweep) pair a private in-room bathtub and spacious private balcony with forest or pool views (subject to availability), noiseless duct AC, Wi-Fi, and a chargeable mini bar.',
    fullDescription:
      'La Bougainvillea Rooms with Bathtub are our 15 premium 410 sq. ft. accommodations at Sea Hills Resort in Shyam Nagar, Havelock Island (Swaraj Dweep). Designed around a private in-room bathtub and a spacious private balcony overlooking the forest or swimming pool (subject to room allocation and availability), each room includes noiseless duct air conditioning, ceiling fan, Wi-Fi, seating area, work desk, tea/coffee kettle, RO water, chargeable mini bar, blackout curtains, and daily housekeeping. An extra mattress is available at an additional charge.',
    heroImage:
      bougainvilleaGallery[0] ||
      'https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto:good,w_900,c_limit/v1795775270/sea-hills-andaman/images/rooms-collection/hl-bougainvillea-1.jpg',
    youtubeUrl: 'https://www.youtube.com/watch?v=h855mdAFbqQ',
    gallery: bougainvilleaGallery,
    highlights: [
      '410 sq. ft. Room',
      'Private Bathtub in Room',
      'Spacious Private Balcony',
      'Mini Bar (Chargeable)',
      'Forest or Pool View*',
    ],
    amenities: [
      'Noiseless Duct Air Conditioning',
      'Ceiling Fan',
      'Seating Area',
      'Wi-Fi',
      'Telephone',
      'Intercom',
      'Work Desk',
      'Charging Points',
      'Closet',
      'Hangers',
      'Clothes Rack',
      'Private Bathtub',
      'Bathroom',
      'Iron / Ironing Board on Request',
      'Tea / Coffee Kettle',
      'RO Water',
      'Mini Bar (Chargeable)',
      'Daily Housekeeping',
      'Smoke Alarm',
      'Private Balcony',
      'Blackout Curtains',
      'Extra Mattress at Additional Charge',
    ],
  },
];
